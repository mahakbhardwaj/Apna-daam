# ApnaDaam — UI/UX Design Document

**File:** `design.md`  
**Project:** ApnaDaam  
**Version:** 1.0  
**Status:** Initial Design Specification  
**Platforms:** Android, iOS-ready, Web, Desktop

---

# 1. Design Vision

ApnaDaam should feel like a trustworthy, modern agricultural marketplace where farmers have control over their prices and customers can buy fresh produce directly from them.

The design should communicate three things:

1. **Trust:** Customers should feel confident about the farmer and product.
2. **Transparency:** Prices, delivery charges, and farmer earnings should be clear.
3. **Simplicity:** Farmers should be able to use the application without technical knowledge.

The interface should be modern and professional without feeling complicated or overly corporate.

## 1.1 Design Principles

- Mobile-first design.
- Simple Hindi and English language support.
- Large, readable text.
- Clear product photography.
- Easy navigation.
- Minimal steps to complete an order.
- Transparent pricing.
- Accessible colors and controls.
- Consistent experience across all interfaces.

# 2. Brand Identity

## 2.1 Brand Name

**ApnaDaam**

Tagline:

**"Kisaan ka daam, seedha aapke naam."**

Alternative tagline:

"Farm Fresh. Fair Price. Direct from Farmers."

## 2.2 Brand Personality

- Trustworthy
- Fresh
- Farmer-first
- Transparent
- Modern
- Helpful
- Community-oriented

## 2.3 Logo Direction

The logo should combine:

- A green leaf representing agriculture.
- A subtle rupee symbol or price element representing fair pricing.
- A circular or connected shape representing direct farmer-to-customer commerce.

The logo should remain recognizable in a small mobile app icon.

# 3. Design System

## 3.1 Color Palette

| Color | Hex Code | Usage |
|---|---|---|
| Primary Green | #228B45 | Primary buttons, brand identity |
| Dark Green | #14532D | Headings, emphasis |
| Light Green | #E8F5E9 | Backgrounds, highlights |
| Fresh Yellow | #F4C542 | Offers and attention elements |
| White | #FFFFFF | Main surfaces |
| Background | #F8FAF7 | App background |
| Text Dark | #202820 | Primary text |
| Text Secondary | #68736A | Secondary information |
| Border | #E2E8E2 | Dividers and outlines |
| Error | #D93025 | Errors and destructive actions |
| Success | #218838 | Confirmations |

Color usage rules:

- Green is the primary brand color.
- Yellow should be used sparingly.
- Red should be reserved for errors and destructive actions.
- Text must maintain sufficient contrast against its background.
- Never communicate status through color alone; always include text or an icon.

## 3.2 Typography

Recommended fonts:

- Primary: Inter
- Hindi: Noto Sans Devanagari

Typography scale:

| Element | Size | Weight |
|---|---:|---|
| Main heading | 28px | Bold |
| Section heading | 22px | Semibold |
| Card heading | 18px | Semibold |
| Body text | 16px | Regular |
| Secondary text | 14px | Regular |
| Caption | 12px | Regular |
| Button | 16px | Semibold |

For farmer-facing screens, avoid small text and overly dense information.

## 3.3 Spacing System

Use a consistent 4px spacing scale.

- 4px: Tight spacing
- 8px: Small spacing
- 12px: Compact spacing
- 16px: Standard spacing
- 24px: Section spacing
- 32px: Large spacing
- 40px: Major section separation

## 3.4 Border Radius

| Component | Radius |
|---|---:|
| Small input | 8px |
| Buttons | 10px |
| Product cards | 14px |
| Modal | 16px |
| Large promotional cards | 20px |
| Tags | Fully rounded |

## 3.5 Iconography

Use consistent outline icons.

Recommended icon categories:

- Home
- Search
- Location
- Shopping cart
- Farmer
- Store
- Orders
- Wallet
- Delivery
- Profile
- Settings
- Notifications
- Support

Icons must have labels where their meaning may not be obvious.

# 4. Application Structure

ApnaDaam contains four primary interfaces.

| Interface | Primary User | Platform |
|---|---|---|
| Customer App | Individual buyers | Mobile-first |
| Farmer App | Farmers and suppliers | Android-first |
| Business Portal | Business owners and managers | Responsive web |
| Admin Dashboard | Platform administrators | Desktop-first web |

Each interface should use the same brand system while adapting its layout to its users.

# 5. Customer App Design

## 5.1 Navigation Structure

Bottom navigation:

1. Home
2. Categories
3. Orders
4. Wishlist
5. Profile

The cart should be accessible from the home header and product discovery screens.

## 5.2 Splash Screen

**Purpose:** Introduce the brand.

Elements:

- ApnaDaam logo
- Brand tagline
- Green background or subtle agricultural illustration
- Loading indicator

## 5.3 Onboarding Screens

<text>Screen 1 — Fresh from Farms</text>

- Image of fresh vegetables and farmers.
- Heading: "Fresh Produce, Direct from Farmers."
- Supporting text explaining direct purchasing.

<text>Screen 2 — Fair Prices</text>

- Farmer and customer illustration.
- Heading: "A Better Deal for Both."
- Supporting text about transparent pricing.

<text>Screen 3 — Delivered to Your Door</text>

- Delivery illustration.
- Heading: "Farm Fresh, Delivered."
- Continue button.

Provide Skip and Get Started actions.

## 5.4 Login and Registration

Elements:

- ApnaDaam logo
- Mobile number input
- Send OTP button
- OTP verification screen
- Terms and privacy consent

Do not ask for unnecessary personal information during initial registration.

## 5.5 Location Selection

Elements:

- Current location detection
- Search address field
- Saved addresses
- Map selection
- Confirm location button

The selected location should determine product delivery eligibility.

## 5.6 Home Screen

**Purpose:** Help customers discover fresh products quickly.

Layout:

```text
------------------------------------------------
Location: Deliver to Home          Notifications
------------------------------------------------
Search products, farmers...
------------------------------------------------
Promotional Banner
"Fresh from Nearby Farms"
------------------------------------------------
Shop by Category
[Vegetables] [Fruits] [Grains] [Dairy]
------------------------------------------------
Nearby Farmers
[Farmer Card] [Farmer Card]
------------------------------------------------
Popular Products
[Product Card] [Product Card]
------------------------------------------------
Best Deals
[Product Card] [Product Card]
------------------------------------------------
Bottom Navigation
------------------------------------------------
```

Home sections:

- Delivery location
- Search bar
- Promotional banner
- Product categories
- Nearby farmers
- Popular products
- Recommended products
- Recently viewed products

Personalized sections should only appear when sufficient relevant data is available.

## 5.7 Category Screen

Features:

- Category grid
- Category images
- Product count
- Subcategories
- Search and filters

Main categories:

- Vegetables
- Fruits
- Grains
- Pulses
- Dairy and related products
- Farm waste and manure
- Agricultural inputs

## 5.8 Product Listing Screen

Product cards should display:

- Product image
- Product name
- Farmer name
- Price per unit
- Availability
- Farmer rating, when available
- Delivery information
- Add button

Filters:

- Price range
- Distance
- Category
- Rating
- Availability
- Delivery eligibility

Sorting:

- Price low to high
- Price high to low
- Nearest farmer
- Highest rated

## 5.9 Product Details Screen

Elements:

- Product image gallery
- Product name
- Price and unit
- Available quantity
- Product description
- Farmer details
- Farmer rating and reviews
- Harvest or availability information, if supplied
- Delivery estimate, when available
- Quantity selector
- Add to cart button

The farmer's listed price should be visible without misleading discounts or unsupported savings claims.

## 5.10 Farmer Profile Screen

Elements:

- Farmer profile photo
- Farmer or farm name
- Verification status
- Farm location
- Rating and review count
- Available products
- Customer reviews
- About the farm section

Display verification status only after the relevant verification checks are completed.

## 5.11 Cart Screen

Elements:

- Product items
- Farmer grouping
- Quantity controls
- Remove item action
- Product subtotal
- Delivery fee
- Platform fee
- Discounts
- Total amount

If an order contains products from multiple farmers, clearly explain separate fulfilment and delivery arrangements.

## 5.12 Checkout Screen

Sections:

1. Delivery address
2. Order items
3. Delivery method
4. Payment method
5. Price breakdown
6. Place order button

The total payable amount must be visible before the customer confirms the purchase.

## 5.13 Order Confirmation Screen

Elements:

- Success illustration
- Order number
- Payment status
- Order summary
- Expected delivery information, when available
- Track order button

## 5.14 Order Tracking Screen

Show a progress timeline:

- Order placed
- Farmer accepted
- Preparing order
- Ready for pickup
- Picked up
- Out for delivery
- Delivered

Only show tracking events that are supported by actual order data.

## 5.15 Orders Screen

Tabs:

- Active
- Completed
- Cancelled

Each order card should include:

- Order number
- Date
- Farmer name
- Total amount
- Order status
- View details button

## 5.16 Profile Screen

Options:

- Personal information
- Saved addresses
- My orders
- Wishlist
- Payments
- Language
- Help and support
- Privacy policy
- Terms and conditions
- Logout

# 6. Farmer App Design

## 6.1 Design Philosophy

The farmer interface should be extremely simple.

A farmer should be able to:

- Add a product.
- Change its price.
- Update available quantity.
- Accept an order.
- View earnings.

These common actions should require very few steps.

Use large buttons, visual indicators, simple language, and optional Hindi instructions.

## 6.2 Navigation

Bottom navigation:

1. Home
2. My Products
3. Orders
4. Earnings
5. Profile

## 6.3 Farmer Dashboard

Display:

- Today's orders
- Pending orders
- Total sales
- Available products
- Earnings
- Pending payouts

Primary actions:

- Add Product
- Update Stock
- Manage Orders
- View Earnings

## 6.4 Add Product Screen

Fields:

- Product name
- Category
- Product photographs
- Description
- Price
- Unit
- Available quantity
- Minimum order quantity
- Harvest or availability date
- Pickup location
- Delivery availability

Buttons:

- Save as Draft
- Publish Product

Validation should clearly explain missing or invalid fields.

## 6.5 My Products Screen

Display product cards containing:

- Image
- Product name
- Current price
- Available stock
- Listing status
- Edit button
- Update stock button
- Pause listing button

Farmers must be able to pause a listing without deleting its history.

## 6.6 Orders Screen

Tabs:

- New
- Accepted
- Preparing
- Completed
- Cancelled

Each order card:

- Order number
- Product list
- Quantity
- Order amount
- Buyer type
- Requested fulfilment time
- Accept and Reject actions

The farmer must see the applicable cancellation and fulfilment rules before accepting an order.

## 6.7 Earnings Screen

Display:

- Total sales
- Platform charges
- Adjustments
- Net earnings
- Pending payouts
- Completed payouts
- Transaction history

Avoid displaying gross order value as farmer earnings.

## 6.8 Farmer Profile

Fields:

- Farmer name
- Farm name
- Profile image
- Farm address
- Contact information
- Verification status
- Bank or payout account status
- Reviews

# 7. Business Buyer Portal Design

## 7.1 Design Philosophy

The business interface should prioritize speed, repeat purchasing, bulk quantities, and supplier management.

The portal should feel like a professional B2B procurement tool.

## 7.2 Main Navigation

Sidebar:

- Dashboard
- Marketplace
- Bulk Orders
- Suppliers
- Order History
- Recurring Orders
- Invoices
- Team Members
- Reports
- Settings

## 7.3 Business Dashboard

Display:

- Total purchases
- Active orders
- Pending orders
- Monthly expenditure
- Saved suppliers
- Recent purchases
- Frequently purchased products

Quick actions:

- Create Bulk Order
- Browse Marketplace
- Reorder
- Add Supplier

## 7.4 Marketplace Screen

Product table or grid:

| Product | Farmer | Price | Available Quantity | Action |
|---|---|---:|---:|---|
| Tomato | Farmer A | ₹20/kg | 200 kg | Add |
| Potato | Farmer B | ₹18/kg | 500 kg | Add |
| Onion | Farmer C | ₹25/kg | 300 kg | Add |

These are illustrative values, not live prices.

Filters:

- Product
- Price
- Quantity
- Distance
- Supplier rating
- Availability

## 7.5 Bulk Order Screen

Fields:

- Product
- Required quantity
- Preferred price, optional
- Delivery location
- Required delivery date
- Additional instructions

Actions:

- Submit order
- Save request
- Contact supplier

Reverse bidding should be introduced only after the core ordering process is stable.

## 7.6 Supplier Details Screen

Display:

- Farmer name
- Farm location
- Verification status
- Products
- Bulk pricing
- Availability
- Ratings
- Past order information

## 7.7 Business Order Management

Order statuses:

- Pending
- Accepted
- Preparing
- Dispatched
- Delivered
- Completed
- Cancelled

Provide search, filters, invoices, and order details.

## 7.8 Team Management

Business owners can invite employees and assign permissions.

Permissions should separate purchasing, order management, and financial access.

# 8. Admin Dashboard Design

## 8.1 Design Philosophy

The admin panel should provide operational visibility and controlled access to sensitive actions.

Use a desktop-first layout with a fixed sidebar and a central content area.

## 8.2 Navigation

Sidebar:

- Overview
- Customers
- Farmers
- Businesses
- Products
- Categories
- Orders
- Payments
- Payouts
- Delivery
- Reviews
- Support Tickets
- Promotions
- Reports
- Admin Users
- Settings
- Audit Logs

## 8.3 Admin Dashboard

KPI cards:

- Total customers
- Total farmers
- Total businesses
- Active listings
- Total orders
- Gross merchandise value
- Platform revenue
- Pending farmer payouts

Charts:

- Orders over time
- Sales by category
- New users
- Farmer activity
- Order cancellation rate
- Payment success rate

All metrics must have clear definitions and reporting periods.

## 8.4 Farmer Management

Table columns:

- Farmer ID
- Name
- Mobile number
- Farm location
- Verification status
- Number of listings
- Registration date
- Actions

Actions:

- View profile
- Approve verification
- Reject verification
- Suspend account
- Reactivate account

Sensitive verification documents should be accessible only to authorized staff.

## 8.5 Product Management

Features:

- Product listing table
- Search and filters
- Product details
- Image review
- Approve or reject listing
- Pause listing
- Category assignment
- Reported product handling

## 8.6 Order Management

Features:

- Order search
- Status filters
- Order detail view
- Payment status
- Farmer details
- Buyer details
- Delivery details
- Cancellation and refund workflow
- Dispute management

## 8.7 Payment and Payout Management

Display:

- Total collected
- Gateway settlement status
- Platform fees
- Refunds
- Pending farmer payouts
- Completed payouts
- Failed transactions

Sensitive actions such as manual payout adjustments should require permission checks and audit records.

## 8.8 Support Management

Support ticket categories:

- Payment issue
- Order issue
- Delivery issue
- Farmer verification
- Product quality
- Account issue
- Refund request
- Other

Every ticket should have:

- Ticket ID
- User
- Category
- Priority
- Assigned staff member
- Status
- Conversation history
- Resolution notes

# 9. Farm Waste and Agricultural Inputs UI

These modules should share the marketplace design system but have separate category and listing rules.

## 9.1 Farm Waste Marketplace

Categories:

- Cow dung
- Buffalo dung
- Organic manure
- Compost
- Crop residue
- Other permitted agricultural by-products

Listing details:

- Waste type
- Quantity
- Price
- Unit
- Collection location
- Pickup or delivery availability
- Photographs
- Supplier details

## 9.2 Agricultural Inputs Marketplace

Categories:

- Seeds
- Fertilizers
- Agricultural tools
- Irrigation equipment
- Permitted crop protection products

Display relevant seller and product verification information.

Regulated agricultural inputs must be subject to seller eligibility, applicable licensing, product documentation, and legal restrictions before listing or purchase.

# 10. Reusable UI Components

Create a shared component library.

## 10.1 Basic Components

- Primary button
- Secondary button
- Text input
- Search input
- Dropdown
- Checkbox
- Radio button
- Toggle
- Quantity selector
- Date picker
- Image uploader
- Modal
- Bottom sheet
- Toast notification
- Status badge
- Pagination

## 10.2 Marketplace Components

- Product card
- Farmer card
- Business card
- Category card
- Price display
- Rating component
- Availability label
- Delivery information
- Product gallery
- Cart item
- Order summary

## 10.3 Admin Components

- Data table
- KPI card
- Analytics chart
- Filter bar
- Status indicator
- Confirmation dialog
- Audit history
- Permission selector

# 11. Responsive Design

## 11.1 Mobile

Primary users:

- Customers
- Farmers

Design requirements:

- Single-column layouts
- Bottom navigation
- Large touch targets
- Sticky checkout action
- Optimized images
- Simple forms
- Fast loading

## 11.2 Tablet

Requirements:

- Two-column product grids where appropriate
- Responsive navigation
- Wider order summaries
- Adaptable tables

## 11.3 Desktop

Primary users:

- Business buyers
- Administrators

Requirements:

- Sidebar navigation
- Data tables
- Multi-column dashboards
- Advanced filters
- Keyboard accessibility
- Responsive dialogs

# 12. Accessibility and Usability

- Maintain WCAG-aligned color contrast.
- Provide accessible labels for inputs and icons.
- Support keyboard navigation on web.
- Provide visible focus states.
- Do not rely only on color for status.
- Use clear error messages.
- Support screen readers.
- Use readable text sizes.
- Provide Hindi and English language options.
- Keep farmer workflows usable on lower-end Android devices.

# 13. Loading, Empty, and Error States

Every major screen must have these states.

### Loading State

Use skeleton placeholders for product cards and dashboard data.

### Empty State

Examples:

- No products available.
- No orders yet.
- No saved suppliers.
- No notifications.
- No earnings records.

Each empty state should explain what the user can do next.

### Error State

Display:

- Clear error description
- Retry action where appropriate
- Support link for unresolved issues

Do not expose internal server errors or sensitive information.

# 14. Important UX Flows

## 14.1 Customer Purchase Flow

```mermaid
flowchart TD
    A[Open App] --> B[Select Location]
    B --> C[Browse Products]
    C --> D[View Product]
    D --> E[Add to Cart]
    E --> F[Review Cart]
    F --> G[Checkout]
    G --> H[Payment]
    H --> I[Order Confirmation]
    I --> J[Track Order]
    J --> K[Delivery]
    K --> L[Rate Farmer]
```

## 14.2 Farmer Listing Flow

```mermaid
flowchart TD
    A[Open Farmer App] --> B[Dashboard]
    B --> C[Add Product]
    C --> D[Enter Product Details]
    D --> E[Upload Images]
    E --> F[Set Price and Quantity]
    F --> G[Publish Listing]
    G --> H[Listing Available]
    H --> I[Receive Order]
    I --> J[Accept Order]
    J --> K[Prepare Product]
    K --> L[Handover for Delivery]
    L --> M[View Earnings]
```

## 14.3 Business Purchase Flow

```mermaid
flowchart TD
    A[Business Login] --> B[Dashboard]
    B --> C[Browse Marketplace]
    C --> D[Compare Suppliers]
    D --> E[Select Products]
    E --> F[Set Bulk Quantity]
    F --> G[Review Order]
    G --> H[Place Order]
    H --> I[Supplier Confirmation]
    I --> J[Delivery]
    J --> K[Invoice and Payment History]
```

# 15. Design Deliverables

The design phase should produce:

1. Brand identity and logo direction.
2. Color and typography system.
3. Reusable component library.
4. Customer app wireframes.
5. Farmer app wireframes.
6. Business portal wireframes.
7. Admin dashboard wireframes.
8. High-fidelity UI designs.
9. Responsive layouts.
10. Clickable prototypes.
11. Developer handoff specifications.

# 16. Design and Development Priorities

| Priority | Deliverable | Release |
|---|---|---|
| P0 | Customer login and home | MVP |
| P0 | Product discovery and details | MVP |
| P0 | Cart and checkout | MVP |
| P0 | Farmer dashboard and listing | MVP |
| P0 | Farmer order management | MVP |
| P0 | Business bulk ordering | MVP |
| P0 | Admin management dashboard | MVP |
| P1 | Ratings and reviews | Early improvement |
| P1 | Delivery tracking | Early improvement |
| P1 | Business team management | Early improvement |
| P2 | Reverse bidding | Later |
| P2 | Recurring orders | Later |
| P2 | Farm waste marketplace | Later |
| P2 | Agricultural inputs marketplace | Later |

# 17. Final Design Principle

ApnaDaam should not look like a complicated trading terminal.

It should feel like a simple, trustworthy marketplace that gives farmers control over selling prices while helping customers and businesses buy agricultural products transparently.

**The farmer is the seller. The customer is the buyer. ApnaDaam connects them.**

---

**End of Design Document**