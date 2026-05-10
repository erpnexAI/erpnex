# NEXUS AI-BOS: Data Model Specification v4.2

## 1. Master Entities

### Tenant (`tenants`)
- `id`: UUID (PK)
- `name`: String
- `plan_tier`: Enum (enterprise, basic, scale)
- `settings`: JSONB (branding, currency, timezone)

### SKU Master (`skus`)
- `id`: UUID (PK)
- `tenant_id`: UUID (FK)
- `code`: String (Unique per tenant)
- `name`: String
- `category`: Enum (raw, wip, finished, service)
- `uom_id`: UUID (FK)
- `unit_cost`: Numeric (Calculated)
- `valuation_method`: Enum (fifo, lifo, moving_average)
- `metadata`: JSONB (weights, dims, HS-codes)

### Warehouse (`warehouses`)
- `id`: UUID (PK)
- `tenant_id`: UUID (FK)
- `name`: String
- `location_type`: Enum (physical, virtual, transit, external)
- `address`: JSONB

## 2. Supply Chain Entities

### Stock Movement (`stock_movements`)
- `id`: UUID (PK)
- `sku_id`: UUID (FK)
- `wh_id_src`: UUID (FK, nullable)
- `wh_id_dest`: UUID (FK, nullable)
- `quantity`: Numeric
- `movement_type`: Enum (purchase, sale, production, adjustment, transfer)
- `reference_id`: UUID (PO_ID, SO_ID, etc.)
- `created_at`: Timestamptz

### Supplier (`suppliers`)
- `id`: UUID (PK)
- `tenant_id`: UUID (FK)
- `name`: String
- `currency`: String
- `performance_score`: Numeric (AI Generated)
- `lead_time_avg`: Numeric (Days)

## 3. Manufacturing Entities

### Bill of Materials (`boms`)
- `id`: UUID (PK)
- `parent_sku_id`: UUID (FK)
- `version`: String
- `is_active`: Boolean

### BOM Components (`bom_components`)
- `id`: UUID (PK)
- `bom_id`: UUID (FK)
- `sku_id`: UUID (FK)
- `quantity`: Numeric
- `waste_factor`: Numeric (0.0 - 1.0)

## 4. AI Prediction Nodes

### Demand Forecasts (`demand_forecasts`)
- `id`: UUID (PK)
- `sku_id`: UUID (FK)
- `period_start`: Date
- `forecasted_quantity`: Numeric
- `confidence_score`: Numeric
- `model_version`: String
