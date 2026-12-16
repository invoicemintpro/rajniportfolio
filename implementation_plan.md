# Marketplace Integration Endpoints — Implementation Plan

## Background

The user has provided a spec for full marketplace integration (Amazon SP-API + Flipkart Seller API) covering seller auth, verification, product/order/inventory sync, and a unified internal API layer (`/api/marketplaces/*`, `/api/orders/sync`, etc.).

The codebase already has:
- OAuth start/callback flow (`integrations.routes.ts`) — well-structured with mock support
- Amazon + Flipkart provider stubs (`providers/amazon.ts`, `providers/flipkart.ts`) with token exchange & refresh — but **no SP-API calls beyond auth**
- `platform_connections` table with encrypted token storage
- `listings` table for products pushed to platforms
- `MarketplaceProvider` interface in `types.ts`

**What's missing / needs to be built:**
1. **Seller verification** — call `GET /sellers/v1/marketplaceParticipations` (Amazon) and `GET /sellers/v1/profile` (Flipkart) after OAuth to resolve `provider_account_id` + participation status
2. **Marketplace adapter service layer** — an injectable adapter per platform (not called from controllers)
3. **Sync endpoints** — `POST /api/marketplaces/verify`, `POST /api/orders/sync`, `POST /api/products/sync`, `POST /api/inventory/sync`
4. **Orders sync** — `GET /orders/v0/orders` (Amazon), `GET /v3/orders` (Flipkart), stored in a new `marketplace_orders` table
5. **Inventory sync** — FBA Inventory (Amazon), `GET /v1/inventory` + `POST /v1/inventory/update` (Flipkart)
6. **Reports** — Amazon Reports API stubs for sales/settlement (stretch goal, read-only)
7. **Rate limiting + retry** on all outbound marketplace calls
8. **DB migrations** — new tables for orders, inventory snapshots, sync jobs

---

## Architecture

Per the spec rule:
> **Marketplace → Adapter Layer → Service Layer → Repository Layer → Database**
> Never call marketplace APIs directly from controllers.

```
integrations.routes.ts  (controller)
        │
        ▼
marketplace.service.ts  (service — orchestration)
        │
        ├── amazon-adapter.ts     (Adapter — wraps SP-API HTTP calls)
        └── flipkart-adapter.ts   (Adapter — wraps Flipkart API calls)
                │
                ▼
        marketplace.repo.ts  (Repository — DB reads/writes)
                │
                ▼
         PostgreSQL (platform_connections, marketplace_orders, marketplace_inventory)
```

---

## Proposed Changes

### 1. Database Schema (`server/database/schema.sql`)

#### [MODIFY] [schema.sql](file:///e:/Githubrepo/ecommerceapp/server/database/schema.sql)

Add three new tables:

**`marketplace_orders`** — unified order records from all platforms:
```sql
id, user_id, platform, marketplace_order_id, status,
buyer_name, buyer_email, total_amount, currency,
items (JSONB), raw_payload (JSONB), synced_at, created_at, updated_at
```

**`marketplace_inventory`** — snapshot of inventory per SKU per platform:
```sql
id, user_id, platform, sku, asin_or_fk_id, available_qty,
reserved_qty, fulfillment_channel, raw_payload (JSONB),
synced_at, created_at
```

**`sync_jobs`** — audit trail for sync operations:
```sql
id, user_id, platform, job_type (orders|products|inventory|verify),
status (pending|running|done|failed), started_at, finished_at,
records_processed, error_message, created_at
```

---

### 2. Adapter Layer (NEW)

#### [NEW] `server/features/integrations/adapters/types.ts`
Defines the `MarketplaceAdapter` interface (distinct from `MarketplaceProvider`):
```ts
interface SellerProfile { sellerId; marketplaceId; participationStatus; accountStatus; region; displayName }
interface OrdersPage    { orders[]; nextToken?; totalCount? }
interface InventoryPage { items[]; nextToken? }
interface SyncResult    { synced: number; errors: string[] }

interface MarketplaceAdapter {
  verifySellerProfile(connection: PlatformConnection): Promise<SellerProfile>
  fetchOrders(connection, opts: { since?: Date; nextToken?: string }): Promise<OrdersPage>
  fetchInventory(connection, opts: { nextToken?: string }): Promise<InventoryPage>
  updateInventory(connection, updates: InventoryUpdate[]): Promise<SyncResult>
  fetchListings(connection, opts): Promise<ListingsPage>
}
```

#### [NEW] `server/features/integrations/adapters/amazon-adapter.ts`
Implements `MarketplaceAdapter` using Amazon SP-API:
- `verifySellerProfile` → `GET /sellers/v1/marketplaceParticipations`
- `fetchOrders` → `GET /orders/v0/orders` (paginated via `NextToken`)
- `fetchInventory` → `GET /fba/inventory/v1/summaries`
- `fetchListings` → `GET /listings/2021-08-01/items/{sellerId}`
- Token refresh via `refreshTokens()` from the existing `amazonProvider`
- Handles `X-Amzn-RateLimit-Limit` header backoff

#### [NEW] `server/features/integrations/adapters/flipkart-adapter.ts`
Implements `MarketplaceAdapter` using Flipkart Seller API:
- `verifySellerProfile` → `GET /sellers/v1/profile`
- `fetchOrders` → `GET /v3/orders` (paginated)
- `fetchInventory` → `GET /v1/inventory`
- `updateInventory` → `POST /v1/inventory/update`
- `fetchListings` → `GET /sellers/listings/v3`

#### [NEW] `server/features/integrations/adapters/index.ts`
Factory: `getAdapter(platform, connection) → MarketplaceAdapter`

---

### 3. Repository Layer (NEW)

#### [NEW] `server/features/integrations/marketplace.repo.ts`

```ts
// All DB writes for marketplace sync operations
upsertOrders(userId, platform, orders[]): Promise<void>
upsertInventory(userId, platform, items[]): Promise<void>
createSyncJob(userId, platform, type): Promise<string>
updateSyncJob(jobId, status, result): Promise<void>
getConnection(userId, platform): Promise<PlatformConnection | null>
updateConnectionVerification(userId, platform, profile): Promise<void>
```

---

### 4. Service Layer (NEW)

#### [NEW] `server/features/integrations/marketplace.service.ts`

```ts
verifySellerConnection(fastify, userId, platform): Promise<VerifyResult>
syncOrders(fastify, userId, platform, opts): Promise<SyncResult>
syncProducts(fastify, userId, platform): Promise<SyncResult>
syncInventory(fastify, userId, platform): Promise<SyncResult>
```

Each method:
1. Fetches connection from repo (validates status = 'connected')
2. Decrypts tokens
3. Calls adapter
4. Writes to repo
5. Updates `sync_jobs` + `platform_connections.last_synced_at`
6. Applies rate limiting (exponential backoff on 429s)
7. Retries failed jobs up to 3 times

---

### 5. New Marketplace Routes (NEW)

#### [NEW] `server/features/integrations/marketplace-sync.routes.ts`

Registers under `/api/v1/marketplaces` prefix:

| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| POST | `/marketplaces/connect/amazon` | requireActiveSubscription | Start Amazon OAuth |
| POST | `/marketplaces/connect/flipkart` | requireActiveSubscription | Start Flipkart OAuth |
| POST | `/marketplaces/verify` | requireAuth | Verify seller profile post-connect |
| POST | `/orders/sync` | requireAuth | Pull orders from all connected platforms |
| POST | `/products/sync` | requireAuth | Push products to connected platforms |
| POST | `/inventory/sync` | requireAuth | Pull inventory from connected platforms |

> These are in addition to (not replacing) the existing `/:platform/oauth/start` flow.
> `connect/amazon` and `connect/flipkart` are thin wrappers that call `/:platform/oauth/start` internally for consistency.

---

### 6. v1 Router Update

#### [MODIFY] `server/features/v1.ts`

Register the new routes:
```ts
import marketplaceSyncRoutes from './integrations/marketplace-sync.routes.js';
// ...
await fastify.register(marketplaceSyncRoutes, { prefix: '/marketplaces' });
await fastify.register(syncRoutes, { prefix: '' }); // mounts /orders/sync, /products/sync, /inventory/sync
```

---

### 7. Provider Enhancement — Token Refresh Utility

#### [MODIFY] `server/features/integrations/providers/amazon.ts`
After `exchangeCode`, auto-call `verifySellerProfile` to resolve `provider_account_id` from 'PENDING' to the real `sellerId + marketplaceId`.

#### [MODIFY] `server/features/integrations/providers/flipkart.ts`
Same — resolve `provider_account_id` from `seller_id` in token response (already partially done: `data.seller_id || 'PENDING'`).

---

### 8. Config Updates

#### [MODIFY] `server/config/index.ts`

Add SP-API base URLs per region + Flipkart API base:
```ts
amazon: {
  // ... existing
  spApiBase: {
    na: 'https://sellingpartnerapi-na.amazon.com',
    eu: 'https://sellingpartnerapi-eu.amazon.com',
    fe: 'https://sellingpartnerapi-fe.amazon.com',
  },
  sellerVerificationPath: '/sellers/v1/marketplaceParticipations',
  ordersPath: '/orders/v0/orders',
  inventoryPath: '/fba/inventory/v1/summaries',
  listingsPath: (sellerId) => `/listings/2021-08-01/items/${sellerId}`,
},
flipkart: {
  // ... existing
  apiBase: 'https://api.flipkart.net',
  sellerVerificationPath: '/sellers/v1/profile',
  ordersPath: '/v3/orders',
  inventoryPath: '/v1/inventory',
  inventoryUpdatePath: '/v1/inventory/update',
  listingsPath: '/sellers/listings/v3',
},
```

---

## Open Questions

> [!IMPORTANT]
> **Q1: Sync trigger model** — Should sync be triggered manually (via POST) only, or should we also set up a background job/cron (e.g., every 15 minutes)? The spec says "Retry failed sync jobs" — do you want an automated scheduler now, or just the on-demand endpoints?

> [!IMPORTANT]
> **Q2: Amazon marketplace region** — The SP-API endpoints differ per region (NA = `sellingpartnerapi-na.amazon.com`, EU = `sellingpartnerapi-eu.amazon.com`, FE = `sellingpartnerapi-fe.amazon.com`). Should we default to the Indian marketplace (EU endpoint since Amazon.in is under EU region) or make it configurable per connection?

> [!NOTE]
> **Q3: Orders storage scope** — Should `marketplace_orders` store the full raw payload as JSONB or just a normalized subset? Full payload is easier for debugging but grows the DB faster.

> [!NOTE]
> **Q4: Reports API** — The spec mentions Amazon Reports API (sales reports, settlement reports). Should that be included in this implementation, or deferred to a follow-up since it's async (POST report → poll → download)?

---

## Verification Plan

### Automated checks
- TypeScript compile: `npx tsc --noEmit` in `server/`
- Existing integration tests (if any) should continue passing

### Manual verification (mock mode)
1. Connect Amazon via OAuth mock → `POST /api/v1/integrations/amazon/oauth/start`
2. `POST /api/v1/marketplaces/verify` → should return mocked seller profile
3. `POST /api/v1/orders/sync` → should populate `marketplace_orders`
4. `POST /api/v1/inventory/sync` → should populate `marketplace_inventory`
5. Verify `sync_jobs` table has rows for each operation

### Security checklist
- ✅ Tokens always decrypted in-memory, never logged
- ✅ 429 rate-limit backoff on adapter calls
- ✅ Seller status validated before any sync
- ✅ Marketplace adapters isolated from controllers

