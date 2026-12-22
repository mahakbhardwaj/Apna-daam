# APNADAAM
## Product Requirements Document (PRD)

**Version:** 1.0  
**Date:** 22 November 2026  
**Product Category:** AgriTech / Hyperlocal Marketplace  
**Initial Market:** India  
**Business Model:** B2C + B2B + Farmer Marketplace

---

# 1. Product Overview

## 1.1 Product Vision

ApnaDaam is a digital agricultural marketplace that connects farmers directly with nearby consumers, restaurants, hotels, retailers and other bulk buyers.

The platform allows farmers to list agricultural products, decide their own selling prices, manage inventory and receive orders directly from buyers.

Consumers can discover fresh agricultural produce from nearby farmers, compare prices, place orders and receive deliveries.

Business buyers can purchase agricultural products in bulk, manage recurring orders and communicate their requirements to farmers.

The platform also includes an agricultural input marketplace and a farm-waste marketplace.

## 1.2 Problem Statement

The traditional agricultural supply chain creates several challenges:

- Farmers often have limited access to direct buyers.
- Farmers may have weak bargaining power.
- Market price fluctuations can force distress selling.
- Consumers may pay substantially more than the amount received by farmers.
- Farmers struggle to identify reliable buyers.
- Small farmers may lack visibility in larger markets.
- Agricultural produce can go to waste when demand and supply are not matched quickly.

## 1.3 Proposed Solution

ApnaDaam provides a technology-driven marketplace where:

- Farmers independently list their products and set prices.
- Customers discover nearby farmers and purchase directly.
- Businesses purchase products in bulk.
- The platform coordinates order management, verification, payments and delivery.
- Farmers can sell agricultural waste and organic manure.
- Farmers can purchase agricultural inputs through a dedicated marketplace.

## 1.4 Main Value Proposition

**For farmers:** Better market access, pricing control and more potential buyers.

**For consumers:** Fresh produce, transparent pricing and local sourcing.

**For businesses:** Reliable bulk procurement and supplier discovery.

**For the platform owner:** Revenue through transactions, logistics and value-added services.

---

# 2. User Roles and Platform Architecture

ApnaDaam will have four primary interfaces.

## 2.1 Customer Application

Designed for:
- Individual consumers
- Families
- Local grocery buyers

Purpose: Discover, compare and purchase fresh agricultural products.

## 2.2 Business Buyer Portal

Designed for:
- Restaurants
- Hotels
- Grocery stores
- Caterers
- Hostels
- Hospitals
- Food-processing businesses

Purpose: Bulk procurement, supplier management and recurring orders.

## 2.3 Farmer Application

Designed for:
- Individual farmers
- Farmer groups
- Agricultural suppliers

Purpose: Product listing, pricing, inventory and order management.

## 2.4 Admin Dashboard

Designed for:
- Platform owner
- Super administrators
- Operations managers
- Support executives
- Finance managers
- Verification teams

Purpose: Complete platform administration and monitoring.

---

# 3. CUSTOMER APPLICATION — FUNCTIONAL REQUIREMENTS

## 3.1 Onboarding and Authentication

Customers should be able to:

- Register using mobile number.
- Verify using OTP.
- Login and logout.
- Continue using Google login if enabled.
- Manage their personal profile.
- Save multiple delivery addresses.
- Set their current delivery location.

Required profile information:
- Full name
- Mobile number
- Email (optional)
- Delivery address
- Location coordinates
- Preferred language

## 3.2 Customer Home Screen

The home screen should display:

1. Location selector.
2. Search bar.
3. Promotional banners.
4. Nearby farmers.
5. Fresh vegetables.
6. Fresh fruits.
7. Daily essentials.
8. Best-priced products.
9. Top-rated farmers.
10. Recently added products.
11. Bulk purchase section.
12. Farm-waste marketplace (where relevant).

The homepage must prioritize products available within the customer's delivery area.

## 3.3 Product Discovery

Customers should be able to:

- Search products by name.
- Browse categories.
- Filter by price.
- Filter by distance.
- Filter by farmer rating.
- Filter by quality grade.
- Sort by price.
- Sort by nearest farmer.
- Sort by freshness.
- View available quantity.

Each product card should display:

- Product image.
- Product name.
- Price per kg/unit.
- Farmer name.
- Farmer rating.
- Approximate distance.
- Available quantity.
- Harvest date, when provided.
- Delivery availability.

## 3.4 Product Details Page

Each product should have:

- Multiple product images.
- Product name.
- Product description.
- Price per kg or unit.
- Farmer details.
- Farmer profile.
- Quality grade.
- Harvest date.
- Available stock.
- Minimum order quantity.
- Maximum order quantity.
- Delivery estimate.
- Customer reviews.
- Add-to-cart button.
- Buy-now button.

## 3.5 Farmer Profile

Customers should be able to view:

- Farmer name.
- Farmer photograph.
- Farm location.
- Verification status.
- Experience (optional).
- Products currently listed.
- Overall rating.
- Customer feedback.
- Completed orders.
- Product quality reviews.

The purpose is to build trust between farmers and customers.

## 3.6 Cart and Checkout

Customers should be able to:

- Add multiple products.
- Increase or decrease quantities.
- Remove products.
- Select delivery address.
- Select available delivery slots.
- Apply eligible coupons.
- View product subtotal.
- View delivery charges.
- View platform/service fees.
- View discounts.
- View final payable amount.

**Important:** Product price and delivery/service charges must always be shown separately.

## 3.7 Payment System

Supported payment options should include:

- UPI.
- Credit/debit cards.
- Net banking.
- Cash on delivery, where operationally permitted.
- Other supported payment methods.

The system must handle:

- Successful payments.
- Failed payments.
- Pending payments.
- Refunds.
- Payment reconciliation.
- Farmer payout records.

## 3.8 Order Tracking

Customers should see these order statuses:

1. Order Placed
2. Order Confirmed
3. Farmer Preparing
4. Ready for Pickup
5. Picked Up
6. Out for Delivery
7. Delivered
8. Cancelled / Refunded

Customers should receive order updates through in-app notifications and, where configured, SMS or WhatsApp.

## 3.9 Ratings and Reviews

After delivery, customers can rate:

- Product quality.
- Freshness.
- Quantity accuracy.
- Packaging.
- Farmer communication.
- Overall experience.

Only customers with completed orders should be able to submit verified product reviews.

## 3.10 Customer Support

Features:

- Order-related complaints.
- Missing items.
- Incorrect quantity.
- Damaged products.
- Refund requests.
- Delivery issues.
- Contact support.
- Complaint tracking.

---

# 4. BUSINESS OWNER / MANAGER PORTAL

This interface is designed for commercial buyers who regularly purchase agricultural products.

Examples:
- Restaurants
- Hotels
- Grocery shops
- Caterers
- Hostels
- Food businesses

## 4.1 Business Registration

Business users should register using:

- Business name.
- Owner/manager name.
- Mobile number.
- Email.
- Business type.
- Business address.
- GSTIN, if applicable.
- Business verification documents, where required.

Admin approval may be required before enabling certain business features.

## 4.2 Business Dashboard

The dashboard should show:

- Total orders.
- Active orders.
- Pending orders.
- Monthly purchases.
- Total expenditure.
- Favourite suppliers.
- Recently purchased products.
- Upcoming deliveries.
- Outstanding payments, if credit is enabled.

## 4.3 Bulk Product Marketplace

Business users should be able to:

- Search available agricultural products.
- Select quantities in kg, quintals or other supported units.
- Compare farmers.
- Compare bulk prices.
- View minimum order quantities.
- Check available inventory.
- View delivery estimates.
- Place bulk orders.

Example:

Restaurant requires:
- 100 kg potatoes.
- 50 kg onions.
- 30 kg tomatoes.

The business user should be able to add these products to one bulk procurement order.

## 4.4 Bulk Requirement Posting

A business should be able to publish a requirement.

Example:

Product: Potato  
Quantity: 500 kg  
Target Price: ₹20/kg  
Delivery Location: Lucknow  
Required Date: 25 November

Nearby farmers can submit offers.

The business owner can compare:

- Offered price.
- Available quantity.
- Farmer rating.
- Distance.
- Delivery terms.

The business can select one farmer or multiple farmers to fulfil the requirement.

This feature is called **Reverse Bidding / Buyer Requirement Marketplace**.

## 4.5 Recurring Orders

Businesses should be able to:

- Schedule daily orders.
- Schedule weekly orders.
- Repeat previous orders.
- Save procurement lists.
- Set preferred delivery windows.

## 4.6 Supplier Management

Business users should be able to:

- Save favourite farmers.
- View previous suppliers.
- Compare supplier performance.
- View supplier ratings.
- Maintain a preferred supplier list.

## 4.7 Business Order Management

Business managers should be able to:

- Place orders.
- Track orders.
- Cancel eligible orders.
- Request replacements.
- Raise disputes.
- Download invoices.
- View order history.

## 4.8 Multiple Staff Accounts

A business owner should be able to add managers or employees.

Suggested permissions:

- Owner: Full access.
- Manager: Orders and procurement.
- Procurement staff: Product selection and order placement.
- Accounts staff: Invoices and payments.

---

# 5. FARMER APPLICATION

This is the supply-side foundation of ApnaDaam.

## 5.1 Farmer Registration

Registration fields:

- Farmer name.
- Mobile number.
- Village.
- District.
- State.
- Farm location.
- Farm size (optional).
- Profile photograph.
- Identity/verification documents, where required.
- Bank or payout details.

Farmer accounts should undergo an appropriate verification process.

## 5.2 Farmer Dashboard

Dashboard should display:

- Total sales.
- Active listings.
- Available inventory.
- New orders.
- Pending orders.
- Completed orders.
- Earnings.
- Pending payouts.
- Customer ratings.

## 5.3 Product Listing

Farmers should be able to list:

- Vegetables.
- Fruits.
- Grains.
- Pulses.
- Spices.
- Other permitted agricultural products.

Every listing should include:

- Product name.
- Product category.
- Images.
- Description.
- Price.
- Available quantity.
- Unit.
- Quality grade.
- Harvest date.
- Minimum order quantity.
- Delivery/pickup availability.

Farmers should be able to edit prices and inventory.

## 5.4 Price Intelligence

The platform should optionally suggest a price based on:

- Local market prices.
- Nearby farmer listings.
- Historical prices.
- Buyer demand.
- Product availability.

The suggested price must not override the farmer's own pricing decision.

**Core principle: Farmer controls the final selling price.**

## 5.5 Order Management

Farmers should be able to:

- Receive orders.
- Accept or reject orders.
- Confirm available stock.
- Prepare orders.
- Mark orders ready for pickup.
- View delivery status.
- View completed transactions.

## 5.6 Farmer Earnings

The farmer dashboard should show:

- Total product value.
- Platform fees, if applicable.
- Adjustments.
- Refunds or deductions.
- Net payable amount.
- Payout history.

## 5.7 Farmer Rating

Farmers should be able to see:

- Overall rating.
- Product quality rating.
- Quantity accuracy rating.
- Communication rating.
- Customer feedback.

---

# 6. ADDITIONAL MARKETPLACE MODULES

## 6.1 Farm Waste Marketplace

A separate section where livestock owners and other suppliers can list agricultural waste and by-products.

Products include:

- Cow dung.
- Buffalo dung.
- Organic manure.
- Vermicompost.
- Crop residue.
- Straw.
- Other permitted farm by-products.

Farmers can purchase these products for agricultural use.

Features:
- Product listing.
- Price and quantity.
- Location.
- Bulk quantity.
- Seller information.
- Order placement.
- Delivery/pickup arrangements.

## 6.2 Agricultural Inputs Marketplace

Farmers can purchase:

- Seeds.
- Fertilizers.
- Approved pesticides.
- Crop-protection products.
- Agricultural medicines where legally permitted.
- Farming tools.
- Sprayers.
- Irrigation equipment.
- Animal feed.

The platform must verify eligible sellers and applicable product-sale requirements.

Regulated products must not be listed or sold without appropriate permissions.

## 6.3 Logistics Marketplace

The platform should support:

- Delivery partner registration.
- Pickup assignment.
- Delivery assignment.
- Order tracking.
- Delivery charges.
- Route optimization.
- Delivery confirmation.
- Proof of delivery.

---

# 7. ADMIN PANEL — COMPLETE PLATFORM MANAGEMENT

The Admin Panel is the central control system of ApnaDaam.

It must provide complete visibility into platform operations.

## 7.1 Admin Authentication

- Secure login.
- Role-based permissions.
- OTP or multi-factor authentication.
- Session management.
- Login history.
- Admin activity logs.

## 7.2 Admin Dashboard

Display important platform statistics:

- Total customers.
- Total farmers.
- Total businesses.
- Verified farmers.
- Pending verifications.
- Total products.
- Active listings.
- Total orders.
- Completed orders.
- Cancelled orders.
- Total transaction value.
- Platform revenue.
- Pending payouts.
- Active delivery partners.
- Open complaints.

Dashboard should include date filters and location filters.

## 7.3 Farmer Management

Admin should be able to:

- View all farmers.
- Search farmers.
- Verify farmer accounts.
- Approve or reject applications.
- Suspend accounts.
- View farmer listings.
- View farmer orders.
- View earnings.
- View ratings.
- Handle farmer complaints.

## 7.4 Customer Management

Admin should be able to:

- View customers.
- Search customers.
- View customer profiles.
- View order history.
- View complaints.
- Suspend fraudulent accounts.
- Manage account status.

## 7.5 Business Management

Admin should be able to:

- View registered businesses.
- Verify business documents.
- Approve or reject businesses.
- Suspend business accounts.
- View bulk orders.
- Monitor business activity.
- Manage business staff permissions where needed.

## 7.6 Product and Category Management

Admin should be able to:

- Add categories.
- Edit categories.
- Delete or deactivate categories.
- View all product listings.
- Approve restricted or flagged listings.
- Remove prohibited products.
- Manage product units.
- Manage quality grades.
- Monitor reported listings.

## 7.7 Order Management

Admin should have a complete order-management interface.

Features:

- View all orders.
- Search by order ID.
- Filter by date.
- Filter by customer.
- Filter by farmer.
- Filter by business.
- View payment status.
- View delivery status.
- Cancel eligible orders.
- Initiate eligible refunds.
- Resolve disputes.
- View order timelines.

## 7.8 Delivery Management

Admin should be able to:

- View delivery partners.
- Assign deliveries.
- Monitor delivery status.
- Manage delivery zones.
- Configure delivery charges.
- Monitor delayed deliveries.
- View proof of delivery.
- Handle failed deliveries.

## 7.9 Payment and Commission Management

Admin should be able to:

- View all transactions.
- View payment gateway status.
- View farmer payouts.
- Approve or process eligible payouts.
- Manage platform fees.
- Manage business transaction fees.
- View refunds.
- Reconcile transactions.
- Export financial reports.

All financial actions must be auditable.

## 7.10 Rating and Review Moderation

Admin should be able to:

- View reported reviews.
- Investigate suspicious reviews.
- Remove abusive or policy-violating content.
- Flag fraudulent activity.
- Track rating manipulation.

Genuine negative reviews should not be removed merely because they are unfavorable.

## 7.11 Offers and Promotions

Admin should be able to:

- Create discount coupons.
- Configure promotional campaigns.
- Set coupon expiry dates.
- Set minimum order value.
- Set maximum discount.
- Configure user eligibility.
- Track coupon usage.

## 7.12 Support and Dispute Management

Admin should be able to:

- View customer complaints.
- View farmer complaints.
- View business complaints.
- Assign complaints to support agents.
- Update complaint status.
- Issue eligible refunds.
- Record resolution notes.
- Escalate unresolved disputes.

## 7.13 Content Management

Admin should be able to manage:

- Homepage banners.
- Promotional sections.
- FAQs.
- Terms and conditions.
- Privacy policy.
- About Us.
- Contact information.
- Notification templates.

## 7.14 Analytics and Reports

Reports should include:

- Daily orders.
- Monthly orders.
- Revenue.
- Average order value.
- Farmer earnings.
- Customer growth.
- Business buyer growth.
- Most purchased products.
- Location-wise demand.
- Repeat purchase rate.
- Cancellation rate.
- Delivery performance.

Reports should support CSV and Excel exports.

---

# 8. ORDER AND TRANSACTION LIFECYCLE

Standard order lifecycle:

1. Customer places an order.
2. Payment is authorized or collected.
3. Farmer receives an order notification.
4. Farmer accepts the order.
5. Inventory is reserved.
6. Farmer prepares the products.
7. Product quantity and quality are verified, where applicable.
8. Pickup is assigned.
9. Delivery partner collects the order.
10. Customer receives the order.
11. Delivery is confirmed.
12. Eligible farmer payout is initiated.
13. Customer can submit a review.

The system must support cancellations, refunds, partial fulfilment, disputes and stock adjustments.

---

# 9. BUSINESS MODEL AND REVENUE

Potential revenue sources:

1. Delivery charges.
2. Platform/service fees.
3. Business procurement fees.
4. Optional farmer subscription plans.
5. Logistics service margin.
6. Agricultural input marketplace commissions.
7. Farm-waste marketplace commissions.

All charges should be transparent.

The platform must avoid presenting product-price savings as guaranteed. Actual savings depend on delivery, handling, service fees and other operational costs.

---

# 10. NON-FUNCTIONAL REQUIREMENTS

## Performance
- Fast homepage loading.
- Optimized product images.
- Efficient search.
- Paginated product listings.
- Reliable order processing.

## Security
- Secure authentication.
- Role-based access control.
- Encrypted sensitive data.
- Secure payment gateway integration.
- Protection against unauthorized admin access.
- Audit logs for financial and administrative actions.

## Scalability
- Support multiple villages and cities.
- Support increasing numbers of farmers and buyers.
- Support high-volume product listings.
- Support multiple delivery zones.

## Reliability
- Reliable order creation.
- Inventory consistency.
- Payment reconciliation.
- Notification retry handling.
- Backup and recovery procedures.

## Accessibility
- Mobile-first interface.
- Simple navigation.
- Hindi and English initially.
- Future regional-language support.
- Voice-assisted farmer listing as a future capability.

---

# 11. MVP — FIRST VERSION DEVELOPMENT PRIORITIES

The first release should focus on proving the core marketplace.

## Phase 1 — MVP

**Customer**
- Registration/login.
- Location selection.
- Product discovery.
- Farmer profiles.
- Cart and checkout.
- Payment.
- Order tracking.
- Ratings.

**Farmer**
- Registration.
- Verification.
- Product listing.
- Price management.
- Inventory.
- Order management.
- Earnings dashboard.

**Business**
- Registration.
- Product discovery.
- Bulk orders.
- Order history.
- Supplier discovery.

**Admin**
- Dashboard.
- Farmer verification.
- Customer management.
- Business management.
- Product management.
- Order management.
- Payment monitoring.
- Complaint management.

## Phase 2 — Growth

- Reverse bidding.
- Recurring business orders.
- Delivery partner application.
- Advanced logistics.
- Farm-waste marketplace.
- Agricultural inputs marketplace.
- Coupons and promotions.
- Advanced analytics.

## Phase 3 — Intelligence and Expansion

- AI-based price suggestions.
- Voice-based farmer listing.
- Demand forecasting.
- Inventory recommendations.
- Route optimization.
- Multi-city expansion.
- FPO integrations.
- Advanced business procurement.

---

# 12. SUCCESS METRICS (KPIs)

The platform should measure:

### Marketplace Growth
- Registered farmers.
- Active farmers.
- Registered customers.
- Active businesses.
- Number of active listings.

### Transaction Performance
- Total orders.
- Completed orders.
- Average order value.
- Repeat purchase rate.
- Order cancellation rate.

### Farmer Success
- Average farmer earnings.
- Number of successful farmer transactions.
- Farmer retention.
- Time taken to sell listed produce.

### Customer Success
- Customer satisfaction.
- Product quality ratings.
- Delivery satisfaction.
- Repeat purchase rate.

### Operational Performance
- Average delivery time.
- Delivery success rate.
- Product rejection rate.
- Refund rate.
- Cost per delivery.

---

# 13. KEY RISKS AND MITIGATION

| Risk | Mitigation |
|---|---|
| Farmers do not receive enough orders | Build local farmer and buyer density first |
| Product quality mismatch | Verification and quality grading |
| High delivery costs | Clustered pickups and route optimization |
| Produce spoilage | Fast fulfilment and demand forecasting |
| Fake listings | Farmer verification and reporting |
| Wrong inventory | Stock reservation and automatic updates |
| Payment disputes | Transaction records and dispute workflows |
| Low farmer adoption | Simple Hindi-first interface and onboarding |
| Regulatory requirements | State-specific legal and compliance review |

---

# 14. IMPORTANT PRODUCT RULES

1. Farmers must retain control over their selling prices.
2. Customers must see transparent product and delivery charges.
3. Product inventory must be updated after successful order reservation.
4. Farmers must not be able to accept orders beyond available stock.
5. Ratings should only be available for eligible completed transactions.
6. Admin actions must be logged.
7. Business managers must have permission-based access.
8. Payments and farmer payouts must be traceable.
9. Customers must be able to raise complaints.
10. Product availability must be location-aware.
11. Bulk orders must support partial fulfilment where permitted.
12. The system must not guarantee a fixed farmer profit or consumer saving.

---

# 15. FINAL PRODUCT VISION

ApnaDaam aims to become a complete digital ecosystem for agricultural commerce.

A farmer should be able to sell vegetables, fruits and grains, find bulk buyers, sell organic manure and agricultural waste, and purchase farming supplies from one platform.

A customer should be able to purchase fresh agricultural products directly from nearby farmers.

A business owner should be able to manage regular agricultural procurement efficiently.

An administrator should be able to control and monitor the complete ecosystem from one central dashboard.

## Final Brand Statement

**ApnaDaam — Apna Khet. Apna Daam. Seedha Grahak.**

*Empowering farmers with pricing control, connecting buyers with fresh produce, and building a more transparent agricultural marketplace.*