# ApnaDaam — System Architecture

**Document:** `architecture.md`  
**Project:** ApnaDaam  
**Version:** 1.0  
**Status:** Initial Architecture Proposal  
**Platform:** Web + Android/iOS-ready backend  
**Primary Market:** India

---

## 1. Project Overview

ApnaDaam is a multi-sided agricultural marketplace that connects farmers directly with individual consumers and business buyers.

The platform enables:

- Farmers to list produce and set their own prices.
- Customers to discover and purchase nearby farm produce.
- Businesses to place bulk and recurring orders.
- Farmers to manage inventory, orders, and earnings.
- Customers and businesses to rate and review farmers.
- Farmers and livestock owners to sell agricultural waste and manure.
- Buyers to purchase agricultural inputs through a dedicated marketplace.
- Administrators to manage users, listings, orders, payments, delivery, and platform operations.

The system is designed as a modular marketplace architecture that can start with a focused MVP and expand as transaction volume grows.

## 2. Architecture Goals

1. **Scalability:** Support growth from a local pilot to multiple cities and states.
2. **Reliability:** Maintain accurate inventory, order, and payment records.
3. **Transparency:** Clearly display product price, delivery fee, platform fee, and farmer payout.
4. **Security:** Protect user accounts, payments, personal information, and business data.
5. **Maintainability:** Keep business logic separated into independent modules.
6. **Performance:** Provide fast product discovery and location-based search.
7. **Extensibility:** Support future services such as reverse bidding, recurring orders, and logistics integrations.

## 3. High-Level System Architecture

The initial system will use a **modular monolithic backend** with clearly separated business modules.

This is recommended over starting with microservices because it reduces infrastructure complexity and development cost during the MVP stage. Individual modules can later be extracted into independent services when traffic or operational requirements justify it.

```mermaid
flowchart TB
    C[Customer App]
    F[Farmer App]
    B[Business Buyer Portal]
    A[Admin Dashboard]

    C --> API[API Gateway / Backend API]
    F --> API
    B --> API
    A --> API

    API --> AUTH[Authentication & RBAC]
    API --> USER[User Management]
    API --> MARKET[Marketplace & Listings]
    API --> ORDER[Order Management]
    API --> PAY[Payments & Payouts]
    API --> DELIVERY[Delivery Management]
    API --> REVIEW[Ratings & Reviews]
    API --> NOTIFY[Notifications]
    API --> ANALYTICS[Analytics & Reports]

    AUTH --> DB[(PostgreSQL)]
    USER --> DB
    MARKET --> DB
    ORDER --> DB
    PAY --> DB
    DELIVERY --> DB
    REVIEW --> DB

    API --> CACHE[(Redis Cache)]
    API --> SEARCH[Search Engine]
    API --> STORAGE[Object Storage]

    PAY --> PG[Payment Gateway]
    DELIVERY --> MAPS[Maps & Location APIs]
    NOTIFY --> SMS[SMS / WhatsApp / Push]
```

## 4. Application Architecture

ApnaDaam will have four primary interfaces.

### 4.1 Customer Application

**Purpose:** Enable individual consumers to discover and purchase fresh produce directly from farmers.

Core modules:

- Registration and login
- OTP verification
- Customer profile
- Location and address management
- Nearby farmer discovery
- Product categories
- Product search and filters
- Product details
- Farmer profile and ratings
- Shopping cart
- Checkout
- Online payment and cash-on-delivery configuration, if enabled
- Order tracking
- Order history
- Cancellation and refund requests
- Reviews and ratings
- Customer support
- Notifications

Suggested technology:

- Next.js or React Native
- TypeScript
- REST API
- Firebase Cloud Messaging for push notifications

A responsive web application can be launched first if development resources are limited.

### 4.2 Farmer Application

**Purpose:** Give farmers control over their products, pricing, availability, and orders.

Core modules:

- Farmer registration
- Mobile OTP verification
- Farmer profile
- Identity and document verification
- Farm location
- Bank account or payout details
- Product listing
- Product photographs
- Quantity and stock management
- Price management
- Order acceptance or rejection
- Order preparation status
- Earnings dashboard
- Payout history
- Customer reviews
- Notifications
- Support and dispute management

Important design principle:

The farmer should be able to update product prices and stock without requiring admin intervention, subject to platform rules and moderation.

### 4.3 Business Buyer Portal

**Purpose:** Support bulk purchasing by restaurants, hotels, caterers, grocery stores, hostels, hospitals, and other institutional buyers.

Core modules:

- Business registration
- Business verification
- Business profile
- Multiple staff accounts
- Role-based permissions
- Bulk product discovery
- Minimum order quantity
- Bulk price and quantity display
- Supplier comparison
- Bulk order placement
- Custom order requests
- Reverse bidding (future phase)
- Recurring orders (future phase)
- Supplier management
- Order management
- Invoices
- Payment history
- Business analytics

Business roles may include:

| Role | Permissions |
|---|---|
| Owner | Full business account access |
| Manager | Orders, suppliers, and purchasing |
| Purchasing Staff | Product discovery and order requests |
| Finance Staff | Invoices and payments |

### 4.4 Admin Dashboard

**Purpose:** Provide central operational control over the marketplace.

Core modules:

- Admin login
- Role-based access control
- Dashboard and KPIs
- Customer management
- Farmer management
- Business account management
- Farmer verification
- Business verification
- Product moderation
- Category management
- Order management
- Payment monitoring
- Farmer payouts
- Commission configuration
- Delivery management
- Refunds and cancellations
- Ratings and review moderation
- Customer support
- Dispute management
- Promotions and coupons
- Reports and analytics
- Audit logs
- Platform configuration

Admin access must be permission-based. Support staff should not automatically have access to financial controls or sensitive identity documents.

## 5. Backend Architecture

The backend will expose a centralized API and contain independent domain modules.

### 5.1 Authentication Module

Responsibilities:

- Mobile number registration
- OTP-based login
- Access token generation
- Refresh token management
- Session management
- Account recovery
- Role and permission checks

Suggested implementation:

- JWT-based access tokens
- Rotating refresh tokens
- OTP provider integration
- Server-side authorization checks

Roles:

- CUSTOMER
- FARMER
- BUSINESS_OWNER
- BUSINESS_MANAGER
- BUSINESS_STAFF
- ADMIN
- OPERATIONS_MANAGER
- SUPPORT_AGENT
- FINANCE_ADMIN
- VERIFICATION_ADMIN

A user may have more than one role where the business rules permit it.

### 5.2 User Management Module

Responsibilities:

- User profiles
- Contact information
- Addresses
- Account status
- Verification status
- User preferences
- Business membership
- Account suspension and reactivation

### 5.3 Marketplace Module

Responsibilities:

- Product categories
- Product listings
- Product images
- Product availability
- Farmer-specific pricing
- Unit management
- Search and filtering
- Location-based discovery
- Listing moderation

Product categories may include:

1. Vegetables
2. Fruits
3. Grains and cereals
4. Pulses
5. Dairy and related products, where operationally supported
6. Organic produce, where claims can be substantiated
7. Farm waste and manure
8. Agricultural inputs

Every listing should contain:

- Product name
- Category
- Farmer ID
- Description
- Images
- Unit of measurement
- Selling price
- Available quantity
- Minimum order quantity
- Harvest or availability information, where applicable
- Pickup location
- Delivery availability
- Listing status

Price and stock must be validated on the server before an order is confirmed.

### 5.4 Order Management Module

Responsibilities:

- Cart validation
- Order creation
- Order item snapshots
- Farmer acceptance
- Stock reservation
- Order status updates
- Partial fulfilment
- Cancellation
- Refund initiation
- Order history

An order should preserve the product name, price, unit, quantity, and farmer details at the time of purchase. Later listing changes must not silently alter an existing order.

### 5.5 Payment Module

Responsibilities:

- Payment initiation
- Payment gateway integration
- Payment verification
- Payment status updates
- Refund processing
- Platform commission calculation
- Farmer payout calculation
- Transaction reconciliation

The system must distinguish:

- Product subtotal
- Delivery fee
- Platform/service fee
- Discount
- Taxes, where applicable
- Total buyer payment
- Platform commission
- Farmer net payout
- Delivery partner charges, where applicable

Payment confirmation must rely on verified gateway callbacks or server-side gateway verification, not solely on the frontend success screen.

### 5.6 Delivery Module

Responsibilities:

- Delivery address validation
- Farmer pickup coordination
- Delivery assignment
- Delivery status tracking
- Delivery partner details
- Proof of delivery
- Delivery fee calculation
- Delivery issue reporting

The MVP may initially use manually coordinated local delivery instead of building a complete delivery partner application.

### 5.7 Ratings and Reviews Module

Responsibilities:

- Verified purchase reviews
- Farmer ratings
- Product reviews
- Review moderation
- Complaint reporting
- Rating calculations

Only eligible customers with completed orders should be allowed to submit verified-purchase reviews.

### 5.8 Notification Module

Supported notification channels:

- In-app notifications
- Push notifications
- SMS
- WhatsApp, subject to provider and consent requirements
- Email for business and administrative workflows

Important events:

- OTP generated
- Order received
- Farmer accepted order
- Farmer rejected order
- Order dispatched
- Order delivered
- Payment successful
- Refund initiated
- Payout completed
- Verification approved or rejected

Notifications should be generated from business events rather than being tightly coupled to individual screen actions.

## 6. Database Architecture

**Primary database:** PostgreSQL

PostgreSQL is recommended because ApnaDaam requires reliable transactions, relational data, inventory consistency, payment records, and location-based queries.

**Supporting infrastructure:**

- Redis: caching, rate limiting, temporary data, and background job coordination.
- Object storage: product images and verification documents.
- Search engine: optional dedicated search infrastructure when database search is no longer sufficient.

### 6.1 Core Database Tables

#### Users

| Field | Type |
|---|---|
| id | UUID |
| full_name | VARCHAR |
| mobile_number | VARCHAR |
| email | VARCHAR, nullable |
| password_hash | VARCHAR, nullable |
| status | ENUM |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

#### User Roles

| Field | Type |
|---|---|
| id | UUID |
| user_id | UUID |
| role | VARCHAR |
| created_at | TIMESTAMP |

#### Farmer Profiles

| Field | Type |
|---|---|
| id | UUID |
| user_id | UUID |
| farm_name | VARCHAR |
| farm_address | TEXT |
| latitude | DECIMAL |
| longitude | DECIMAL |
| verification_status | ENUM |
| payout_account_reference | VARCHAR |
| created_at | TIMESTAMP |

Sensitive bank information should be tokenized or stored through an appropriately secured payment provider wherever possible.

#### Business Profiles

| Field | Type |
|---|---|
| id | UUID |
| owner_user_id | UUID |
| business_name | VARCHAR |
| business_type | VARCHAR |
| address | TEXT |
| verification_status | ENUM |
| created_at | TIMESTAMP |

#### Products

| Field | Type |
|---|---|
| id | UUID |
| farmer_id | UUID |
| category_id | UUID |
| product_name | VARCHAR |
| description | TEXT |
| unit | VARCHAR |
| price | DECIMAL |
| available_quantity | DECIMAL |
| minimum_order_quantity | DECIMAL |
| status | ENUM |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

#### Product Images

| Field | Type |
|---|---|
| id | UUID |
| product_id | UUID |
| image_url | TEXT |
| display_order | INTEGER |

#### Orders

| Field | Type |
|---|---|
| id | UUID |
| customer_id | UUID, nullable |
| business_id | UUID, nullable |
| order_number | VARCHAR |
| subtotal | DECIMAL |
| delivery_fee | DECIMAL |
| platform_fee | DECIMAL |
| discount | DECIMAL |
| tax_amount | DECIMAL |
| total_amount | DECIMAL |
| payment_status | ENUM |
| order_status | ENUM |
| delivery_address_id | UUID |
| created_at | TIMESTAMP |

#### Order Items

| Field | Type |
|---|---|
| id | UUID |
| order_id | UUID |
| product_id | UUID |
| farmer_id | UUID |
| product_name_snapshot | VARCHAR |
| unit_snapshot | VARCHAR |
| unit_price_snapshot | DECIMAL |
| quantity | DECIMAL |
| item_total | DECIMAL |

#### Payments

| Field | Type |
|---|---|
| id | UUID |
| order_id | UUID |
| gateway_reference | VARCHAR |
| amount | DECIMAL |
| payment_method | VARCHAR |
| payment_status | ENUM |
| created_at | TIMESTAMP |

#### Farmer Payouts

| Field | Type |
|---|---|
| id | UUID |
| farmer_id | UUID |
| order_id | UUID |
| gross_amount | DECIMAL |
| platform_commission | DECIMAL |
| adjustments | DECIMAL |
| net_payout | DECIMAL |
| payout_status | ENUM |
| payout_reference | VARCHAR |
| created_at | TIMESTAMP |

#### Reviews

| Field | Type |
|---|---|
| id | UUID |
| customer_id | UUID |
| farmer_id | UUID |
| order_id | UUID |
| rating | INTEGER |
| review_text | TEXT |
| moderation_status | ENUM |
| created_at | TIMESTAMP |

#### Addresses

| Field | Type |
|---|---|
| id | UUID |
| user_id | UUID |
| address_line | TEXT |
| city | VARCHAR |
| state | VARCHAR |
| postal_code | VARCHAR |
| latitude | DECIMAL |
| longitude | DECIMAL |
| address_type | VARCHAR |

Additional tables will be introduced for business staff, permissions, delivery assignments, notifications, support tickets, audit logs, farm-waste listings, input products, and promotional campaigns.

### 6.2 Database Relationships

```mermaid
erDiagram
    USERS ||--o| FARMER_PROFILES : has
    USERS ||--o| BUSINESS_PROFILES : owns
    USERS ||--o{ ADDRESSES : saves
    USERS ||--o{ ORDERS : places
    FARMER_PROFILES ||--o{ PRODUCTS : lists
    PRODUCT_CATEGORIES ||--o{ PRODUCTS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : purchased_as
    ORDERS ||--|{ ORDER_ITEMS : contains
    ORDERS ||--o{ PAYMENTS : has
    ORDERS ||--o{ FARMER_PAYOUTS : generates
    FARMER_PROFILES ||--o{ FARMER_PAYOUTS : receives
    FARMER_PROFILES ||--o{ REVIEWS : receives
    USERS ||--o{ REVIEWS : writes
```

Use UUID primary keys, foreign keys, appropriate unique constraints, and database indexes.

For location-based queries, use PostgreSQL with PostGIS when the location search requirements justify it.

## 7. API Architecture

Use REST APIs with versioning.

Base URL:

`/api/v1`

### 7.1 Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /auth/send-otp | Send OTP |
| POST | /auth/verify-otp | Verify OTP |
| POST | /auth/refresh | Refresh session |
| POST | /auth/logout | Logout |
| GET | /auth/me | Current user |

### 7.2 Customer APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /products | Browse products |
| GET | /products/:id | Product details |
| GET | /farmers/nearby | Nearby farmers |
| GET | /farmers/:id | Farmer profile |
| POST | /cart/validate | Validate cart |
| POST | /orders | Create order |
| GET | /orders | Customer order history |
| GET | /orders/:id | Order details |
| POST | /reviews | Submit review |

### 7.3 Farmer APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /farmer/dashboard | Farmer dashboard |
| POST | /farmer/products | Create listing |
| PATCH | /farmer/products/:id | Update listing |
| DELETE | /farmer/products/:id | Remove listing |
| GET | /farmer/orders | View farmer orders |
| PATCH | /farmer/orders/:id/status | Update order status |
| GET | /farmer/earnings | Earnings summary |
| GET | /farmer/payouts | Payout history |

### 7.4 Business APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /business/register | Register business |
| GET | /business/dashboard | Business dashboard |
| GET | /business/products | Browse bulk listings |
| POST | /business/orders | Create bulk order |
| GET | /business/orders | View orders |
| POST | /business/order-requests | Submit custom request |
| GET | /business/suppliers | View suppliers |

### 7.5 Admin APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /admin/dashboard | Platform KPIs |
| GET | /admin/users | Manage users |
| GET | /admin/farmers | Manage farmers |
| PATCH | /admin/farmers/:id/verification | Verify farmer |
| GET | /admin/products | Moderate listings |
| GET | /admin/orders | Monitor orders |
| GET | /admin/payments | Payment records |
| GET | /admin/payouts | Payout monitoring |
| GET | /admin/reports | Platform reports |

All protected endpoints must validate authentication, role permissions, resource ownership, and input data.

## 8. Order Lifecycle Architecture

The order lifecycle should be controlled by explicit backend state transitions.

```mermaid
stateDiagram-v2
    [*] --> PendingPayment
    PendingPayment --> Confirmed: Payment verified
    PendingPayment --> Cancelled: Payment failed or expired
    Confirmed --> Accepted: Farmer accepts
    Confirmed --> Rejected: Farmer rejects
    Accepted --> Preparing
    Preparing --> ReadyForPickup
    ReadyForPickup --> PickedUp
    PickedUp --> OutForDelivery
    OutForDelivery --> Delivered
    Delivered --> Completed
    Accepted --> Cancelled: Approved cancellation
    Preparing --> Cancelled: Approved cancellation
    Rejected --> RefundPending
    Cancelled --> RefundPending: If payment captured
    RefundPending --> Refunded
    Completed --> [*]
```

Implementation requirements:

- Validate every status transition on the server.
- Record status history with timestamps and actor IDs.
- Prevent duplicate order creation.
- Reserve stock atomically.
- Release stock when an order is cancelled or expires.
- Handle partial fulfilment through explicit item-level statuses.
- Do not mark an order as paid based only on frontend input.
- Handle delayed or duplicate payment gateway callbacks safely.

For carts containing products from multiple farmers, the backend should create a parent checkout record and separate fulfilment orders for each farmer, or explicitly restrict the MVP to one farmer per order. This decision must be made before implementation.

## 9. Payment and Commission Architecture

### 9.1 Payment Flow

1. Customer confirms the cart.
2. Backend validates price, stock, delivery eligibility, and fees.
3. Backend creates an order in a pending state.
4. Backend initiates payment through the payment gateway.
5. Customer completes payment.
6. Gateway sends a verified server-side callback.
7. Backend updates payment status idempotently.
8. Order is confirmed according to the payment and fulfilment rules.
9. After fulfilment and applicable settlement checks, farmer payout is initiated.
10. Reconciliation verifies gateway, order, refund, and payout records.

### 9.2 Price Transparency

The checkout page should show:

| Component | Example |
|---|---:|
| Product subtotal | ₹300 |
| Delivery fee | ₹30 |
| Platform fee | ₹10 |
| Discount | -₹0 |
| Total payable | ₹340 |

The farmer settlement view should separately show:

- Product amount attributable to the farmer
- Platform commission or agreed charges
- Approved adjustments
- Net payout

The actual commission and payout rules must be configurable and disclosed before transactions.

Use a payment gateway that supports the required marketplace settlement model, including any necessary vendor onboarding, split settlements, or compliant payout arrangements. Do not assume that a normal payment checkout automatically supports marketplace payouts.

## 10. Search and Location Architecture

The marketplace should prioritize nearby products and farmers.

Search inputs:

- Customer coordinates
- Delivery address
- Product category
- Product name
- Price range
- Availability
- Farmer rating
- Delivery eligibility

Suggested implementation:

- PostgreSQL for core product data.
- PostGIS for geographic distance queries.
- Redis for frequently accessed location and category data.
- Dedicated search infrastructure later if query complexity and traffic require it.

Search results must exclude unavailable, suspended, or non-deliverable listings.

The platform should calculate delivery eligibility separately from geographic proximity. A nearby farmer is not necessarily a deliverable supplier.

## 11. Technology Stack

| Layer | Recommended Technology |
|---|---|
| Customer frontend | Next.js / React Native |
| Farmer frontend | React Native or Android-first application |
| Business portal | Next.js |
| Admin dashboard | Next.js |
| Backend | Node.js + NestJS |
| Language | TypeScript |
| API style | REST |
| Main database | PostgreSQL |
| Geographic queries | PostGIS |
| Cache | Redis |
| Background jobs | BullMQ / Redis |
| Image storage | S3-compatible object storage |
| Authentication | OTP + JWT |
| Payments | Indian payment gateway with marketplace payout support |
| Maps | Google Maps or equivalent |
| Push notifications | Firebase Cloud Messaging |
| Hosting | Cloud infrastructure or managed application hosting |
| Monitoring | Sentry + infrastructure monitoring |
| CI/CD | GitHub Actions |

These are proposed technologies, not mandatory vendor commitments. Final selection should consider team experience, cost, data residency requirements, and operational support.

## 12. Security Architecture

Security requirements:

### Authentication
- OTP rate limiting
- Secure token handling
- Session expiry
- Refresh token rotation
- Login attempt monitoring

### Authorization
- Role-based access control
- Resource-level authorization
- Business account isolation
- Admin permission separation
- Server-side checks for every protected action

### Data Protection
- HTTPS everywhere
- Encryption at rest
- Secure document storage
- Restricted access to identity and bank information
- No sensitive data in application logs
- Secret management outside source code

### Payment Security
- Verified gateway signatures
- Idempotent payment processing
- Server-side amount validation
- Immutable transaction references
- Refund and payout audit trails

### Application Security
- Input validation
- SQL injection protection
- XSS and CSRF protections where applicable
- Rate limiting
- Secure file upload validation
- Malware scanning for uploaded files where appropriate
- Regular backups and recovery testing

### Admin Security
- Strong authentication
- Optional MFA
- Audit logging
- Permission-based financial actions
- Approval workflows for sensitive operations

## 13. Background Jobs and Event Processing

Some operations should run asynchronously.

Examples:

- OTP delivery
- Notification delivery
- Payment reconciliation
- Payout processing
- Order reminders
- Expired stock reservations
- Daily reports
- Image processing
- Review moderation workflows

Use a background job queue such as BullMQ initially.

For critical events, use a transactional outbox pattern so database changes and event publication do not become inconsistent.

Jobs must support retries, idempotency, failure tracking, and dead-letter handling.

## 14. Infrastructure and Deployment

### Environments

Maintain separate environments:

1. Development
2. Staging
3. Production

### Deployment Structure

```mermaid
flowchart TB
    DEV[Developer]
    GIT[GitHub Repository]
    CI[CI Pipeline]
    TEST[Automated Tests]
    BUILD[Build Application]
    DEPLOY[Deployment Platform]

    DEV --> GIT
    GIT --> CI
    CI --> TEST
    TEST --> BUILD
    BUILD --> DEPLOY

    DEPLOY --> API[Backend API]
    DEPLOY --> WEB[Frontend Applications]
    API --> DB[(Managed PostgreSQL)]
    API --> REDIS[(Redis)]
    API --> STORAGE[Object Storage]
    API --> MON[Monitoring]
```

### Deployment Requirements

- Automated testing before production deployment
- Database migrations
- Environment-specific configuration
- Secret management
- Automated backups
- Error monitoring
- Health checks
- Rollback procedure
- Access-controlled production environment

Start with managed infrastructure to reduce operational overhead. Introduce container orchestration only when justified by deployment complexity and scale.

## 15. Scalability Strategy

### Phase 1 — MVP

- Modular monolithic backend
- Single primary PostgreSQL database
- Redis caching and background jobs
- One geographic pilot
- Manual delivery coordination
- Basic customer and farmer applications
- Business buyer portal
- Admin dashboard

### Phase 2 — Growth

- Improve search infrastructure
- Add delivery partner workflows
- Add recurring business orders
- Add farm-waste marketplace
- Add agricultural input marketplace
- Improve analytics
- Add automated reconciliation
- Optimize database indexes and read-heavy queries

### Phase 3 — Expansion

- Multiple city and regional operations
- Dedicated notification and payment services if needed
- Advanced inventory and logistics
- Reverse bidding
- Supplier recommendations
- Route optimization
- Event-driven service extraction where justified
- Advanced fraud detection and operational analytics

Do not introduce microservices simply because the application has multiple user interfaces. Split services based on measurable scaling, ownership, reliability, or deployment needs.

## 16. Monitoring and Observability

Monitor the following:

- API response time
- API error rate
- Database performance
- Payment success and failure rates
- Order confirmation rate
- Farmer acceptance rate
- Cancellation rate
- Refund processing time
- Payout failures
- Delivery delays
- Notification delivery failures
- Search performance
- Application crashes

Maintain structured logs with request IDs and transaction references. Do not log OTPs, passwords, full payment credentials, or sensitive identity documents.

## 17. Regulatory and Operational Considerations

Before launch, validate applicable Indian laws and operational requirements with qualified legal and compliance professionals.

Areas to review include:

- Applicable business and tax registrations
- GST and invoicing requirements
- Consumer protection and e-commerce obligations
- Privacy and personal data protection
- Payment gateway and marketplace settlement rules
- Food safety and traceability requirements where applicable
- Legal Metrology requirements for packaged or measured goods
- Agricultural input licensing and sale restrictions
- Pesticide and fertilizer regulatory requirements
- Local transport and delivery requirements

Agricultural inputs must not be listed or sold without the applicable permissions, product documentation, and seller eligibility checks.

Do not make unverified claims such as "organic", "chemical-free", or "government approved" without appropriate evidence and controls.

## 18. MVP Development Priorities

### Must Have

- Authentication
- Customer registration
- Farmer registration and verification
- Product listing
- Product discovery
- Location-based discovery
- Cart and checkout
- Order management
- Payment integration
- Farmer earnings and payout tracking
- Business registration
- Bulk ordering
- Admin dashboard
- Product moderation
- Customer support
- Basic notifications

### Should Have

- Ratings and reviews
- Delivery assignment
- Business staff accounts
- Order analytics
- Coupons
- Refund management
- Supplier comparison

### Later Releases

- Reverse bidding
- Recurring orders
- Farm-waste marketplace
- Agricultural input marketplace
- Advanced logistics
- AI-based price suggestions
- Demand forecasting
- Route optimization

## 19. Suggested Project Structure

```text
apnadaam/
│
├── apps/
│   ├── customer-web/
│   ├── farmer-app/
│   ├── business-portal/
│   └── admin-dashboard/
│
├── services/
│   └── api/
│       ├── src/
│       │   ├── auth/
│       │   ├── users/
│       │   ├── farmers/
│       │   ├── businesses/
│       │   ├── products/
│       │   ├── categories/
│       │   ├── inventory/
│       │   ├── cart/
│       │   ├── orders/
│       │   ├── payments/
│       │   ├── payouts/
│       │   ├── delivery/
│       │   ├── reviews/
│       │   ├── notifications/
│       │   ├── support/
│       │   ├── analytics/
│       │   ├── admin/
│       │   └── common/
│       │
│       └── test/
│
├── packages/
│   ├── shared-types/
│   ├── validation/
│   ├── api-client/
│   └── configuration/
│
├── infrastructure/
│   ├── docker/
│   ├── deployment/
│   └── monitoring/
│
├── docs/
│   ├── architecture.md
│   ├── api-specification.md
│   ├── database-schema.md
│   └── deployment-guide.md
│
└── README.md
```

## 20. Key Architecture Decisions

| Decision | Initial Choice | Reason |
|---|---|---|
| Backend structure | Modular monolith | Faster MVP development |
| Database | PostgreSQL | Relational consistency |
| API | REST | Simple integration |
| Authentication | OTP + token-based sessions | Suitable for mobile-first users |
| Cache | Redis | Performance and job processing |
| Location | PostGIS | Geographic discovery |
| Storage | Object storage | Product and document images |
| Payments | Gateway integration | Secure payment processing |
| Deployment | Managed infrastructure | Lower operational burden |
| Future scaling | Selective service extraction | Avoid premature complexity |

## 21. Success Criteria

The architecture should support the following business outcomes:

- Farmers can independently manage their listings and prices.
- Customers can discover eligible nearby farmers.
- Businesses can place bulk orders.
- Orders and inventory remain consistent.
- Payments and farmer payouts are traceable.
- Admins can resolve disputes and manage operations.
- The platform can expand to additional locations without a complete rewrite.

**Core principle:** ApnaDaam should make the farmer the primary seller while providing the technology, trust, payment, and delivery infrastructure needed to make direct agricultural commerce practical.

---

**End of Architecture Document**