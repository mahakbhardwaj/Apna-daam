# ApnaDaam — Three-Phase Development Plan

## Project Objective

Build ApnaDaam as a scalable agricultural marketplace connecting farmers, individual customers, and business buyers.

Development will happen in three phases to control cost, validate the business model, and reduce technical risk.

---

# PHASE 1 — Core Marketplace MVP

**Goal:** Launch the first working version of ApnaDaam where farmers can sell agricultural produce directly to customers.

### 1. Customer Application

Features:
- Customer registration and OTP login
- Customer profile
- Location selection
- Home screen
- Product categories
- Product search
- Nearby farmer discovery
- Product details
- Farmer profile
- Shopping cart
- Checkout
- Payment integration
- Order history
- Order tracking
- Basic ratings and reviews
- Customer support

### 2. Farmer Application

Features:
- Farmer registration
- OTP login
- Farmer profile
- Admin verification
- Farm location
- Add product
- Upload product images
- Set selling price
- Manage available quantity
- Edit and remove listings
- Receive orders
- Accept or reject orders
- Update order status
- Earnings dashboard
- Payout history

### 3. Basic Admin Panel

Features:
- Secure admin login
- Dashboard
- Customer management
- Farmer management
- Farmer verification
- Product management
- Product approval
- Order management
- Payment monitoring
- Basic commission configuration
- Complaint management

### 4. Backend

Modules:
- Authentication
- User management
- Farmer management
- Product management
- Categories
- Inventory
- Cart
- Orders
- Payments
- Reviews
- Notifications
- Admin

### 5. Database

Initial tables:
- users
- user_roles
- farmer_profiles
- customer_profiles
- addresses
- product_categories
- products
- product_images
- orders
- order_items
- payments
- farmer_payouts
- reviews
- notifications

### 6. Technology

- Frontend: Next.js / React Native
- Backend: Node.js + NestJS
- Database: PostgreSQL
- Cache: Redis
- Storage: S3-compatible object storage
- Authentication: OTP
- Payments: Indian payment gateway
- Maps: Location and distance APIs

### Phase 1 Deliverable

A working application where:
1. Farmers register and list products.
2. Customers discover nearby farmers.
3. Customers place orders.
4. Farmers accept and fulfil orders.
5. Payments are recorded.
6. Admin manages users, products, and orders.

**Launch strategy:** Pilot in one city or district with approximately 30–50 farmers and a controlled customer group.

---

# PHASE 2 — Business Marketplace & Operational Automation

**Goal:** Turn ApnaDaam into a stronger B2C and B2B marketplace.

### 1. Business Buyer Portal

Features:
- Business registration
- Business verification
- Business dashboard
- Restaurant and hotel profiles
- Bulk product discovery
- Bulk ordering
- Minimum order quantities
- Supplier comparison
- Business order history
- Invoice management
- Payment history
- Multiple employee accounts
- Role-based permissions

### 2. Advanced Ordering

Features:
- Bulk orders
- Custom quantity requests
- Supplier quotation requests
- Reverse bidding
- Recurring orders
- Partial order fulfilment
- Multiple farmer fulfilment
- Business order approval workflows

### 3. Delivery Management

Features:
- Delivery assignment
- Pickup scheduling
- Delivery status
- Delivery partner details
- Delivery tracking
- Proof of delivery
- Delivery fee calculation
- Delivery issue management

### 4. Advanced Admin Panel

Features:
- Business verification
- Business account management
- Delivery management
- Delivery partner management
- Advanced order monitoring
- Refund management
- Payout reconciliation
- Commission management
- Business analytics
- Sales reports
- Promotional campaigns
- Staff permissions
- Audit logs

### 5. Advanced Farmer Features

Features:
- Business order notifications
- Bulk pricing
- Minimum order configuration
- Supplier performance reports
- Better earnings analytics
- Payout notifications
- Improved inventory management

### Phase 2 Deliverable

A marketplace supporting:
- Individual customers
- Farmers
- Restaurants
- Hotels
- Caterers
- Grocery stores
- Institutional buyers

The platform can now support both individual and bulk agricultural commerce.

---

# PHASE 3 — Complete Agricultural Ecosystem

**Goal:** Expand ApnaDaam beyond fresh produce into agricultural supplies, waste trading, and intelligent marketplace services.

### 1. Farm Waste Marketplace

Features:
- Cow dung listings
- Buffalo dung listings
- Organic manure
- Compost
- Crop residue
- Agricultural by-products
- Supplier profiles
- Bulk waste orders
- Pickup scheduling
- Waste marketplace categories

### 2. Agricultural Inputs Marketplace

Features:
- Seeds
- Fertilizers
- Agricultural tools
- Irrigation equipment
- Permitted crop protection products
- Seller profiles
- Product documentation
- Input order management
- Delivery tracking

Regulated products must be listed and sold only by eligible sellers with required licences and documentation.

### 3. Smart Pricing System

Features:
- Historical price information
- Local market price comparisons
- Farmer price suggestions
- Demand analysis
- Seasonal trends
- Price alerts

Price recommendations should be informational. Farmers retain control over their selling prices.

### 4. Advanced Intelligence

Features:
- Demand forecasting
- Product recommendations
- Supplier recommendations
- Inventory predictions
- Business purchase insights
- Route optimization
- Fraud detection
- Operational analytics

### 5. Expansion Features

Features:
- Multiple cities
- Multiple states
- Regional languages
- Advanced logistics integrations
- More payment and settlement options
- Improved business procurement
- Advanced reporting

### Phase 3 Deliverable

ApnaDaam becomes a broader agricultural ecosystem connecting:

- Farmers
- Individual customers
- Restaurants and businesses
- Livestock owners
- Manure and compost buyers
- Agricultural input sellers
- Logistics partners

---

# Phase Completion Criteria

| Criteria | Phase 1 | Phase 2 | Phase 3 |
|---|---|---|---|
| Customer marketplace | Yes | Enhanced | Enhanced |
| Farmer app | Yes | Enhanced | Enhanced |
| Admin panel | Basic | Advanced | Advanced |
| Business portal | No | Yes | Enhanced |
| Bulk ordering | Basic | Advanced | Advanced |
| Delivery automation | Basic/manual | Yes | Advanced |
| Farm waste marketplace | No | No | Yes |
| Agricultural inputs | No | No | Yes |
| Smart pricing | Basic information | Improved analytics | Advanced |
| Multi-region expansion | Pilot | Limited expansion | Wider expansion |

# Development Principles

1. Build the shared backend and database foundation first.
2. Keep the architecture modular.
3. Do not build advanced features before validating the core marketplace.
4. Make payments and farmer payouts transparent.
5. Prioritize farmer usability and low-end Android support.
6. Test every phase with real users before expanding.
7. Keep security, compliance, and data protection in every phase.

**Final objective:** Build a reliable local marketplace first, establish B2B commerce second, and create a complete agricultural ecosystem third.