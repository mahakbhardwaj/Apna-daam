const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const nodemailer = require('nodemailer');
const crypto = require('crypto');
const fs = require('fs');
const multer = require('multer');
const { DatabaseSync } = require('node:sqlite');

const app = express();
const port = process.env.PORT || 4000;
const db = new DatabaseSync(path.join(__dirname, 'apnadaam.db'));
const mailEnabled = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
const mailTransport = mailEnabled ? nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: String(process.env.SMTP_SECURE || 'false') === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
}) : null;

app.use(cors());
app.use(express.json({ limit: '2mb' }));
const uploadDirectory = path.join(__dirname, 'public', 'uploads');
fs.mkdirSync(uploadDirectory, { recursive: true });
app.use('/uploads', express.static(uploadDirectory));
const imageUpload = multer({
  storage: multer.diskStorage({
    destination: uploadDirectory,
    filename: (req, file, callback) => {
      const extension = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' }[file.mimetype];
      callback(null, `${crypto.randomBytes(16).toString('hex')}${extension}`);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    const allowed = new Set(['image/jpeg', 'image/png', 'image/webp']);
    callback(allowed.has(file.mimetype) ? null : new Error('Choose a JPG, PNG, or WebP image.'), allowed.has(file.mimetype));
  },
});

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    mobile_number TEXT UNIQUE,
    email TEXT UNIQUE,
    role TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price REAL NOT NULL,
    unit TEXT NOT NULL,
    quantity REAL NOT NULL,
    farmer_name TEXT NOT NULL,
    farmer_rating REAL DEFAULT 4.8,
    distance REAL DEFAULT 2.4,
    harvest TEXT DEFAULT 'Today',
    quality TEXT DEFAULT 'Premium',
    image TEXT,
    status TEXT DEFAULT 'ACTIVE',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    active INTEGER DEFAULT 1,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_number TEXT UNIQUE NOT NULL,
    customer_name TEXT NOT NULL,
    subtotal REAL NOT NULL,
    delivery_fee REAL DEFAULT 40,
    platform_fee REAL DEFAULT 12,
    total_amount REAL NOT NULL,
    payment_method TEXT NOT NULL,
    payment_status TEXT DEFAULT 'PENDING',
    order_status TEXT DEFAULT 'PLACED',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS payouts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL UNIQUE,
    farmer_name TEXT NOT NULL,
    amount REAL NOT NULL,
    status TEXT NOT NULL DEFAULT 'PENDING',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    paid_at TEXT,
    FOREIGN KEY(order_id) REFERENCES orders(id)
  );
  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    product_name TEXT NOT NULL,
    unit_price REAL NOT NULL,
    quantity REAL NOT NULL,
    FOREIGN KEY(order_id) REFERENCES orders(id),
    FOREIGN KEY(product_id) REFERENCES products(id)
  );
  CREATE TABLE IF NOT EXISTS otp_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    mobile_number TEXT NOT NULL,
    otp TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    consumed INTEGER DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS email_otps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    otp TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    consumed INTEGER DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    label TEXT NOT NULL,
    address TEXT NOT NULL,
    latitude REAL,
    longitude REAL,
    is_default INTEGER DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS wishlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    product_id INTEGER NOT NULL,
    UNIQUE(user_id, product_id)
  );
  CREATE TABLE IF NOT EXISTS bulk_requirements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_name TEXT NOT NULL,
    product_name TEXT NOT NULL,
    quantity REAL NOT NULL,
    unit TEXT NOT NULL,
    target_price REAL,
    delivery_location TEXT NOT NULL,
    required_date TEXT,
    status TEXT DEFAULT 'OPEN',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    rating INTEGER NOT NULL,
    comment TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS auth_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    token TEXT UNIQUE NOT NULL,
    expires_at TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

const userColumns = db.prepare('PRAGMA table_info(users)').all();
if (!userColumns.some(column => column.name === 'email')) {
  db.exec('ALTER TABLE users ADD COLUMN email TEXT');
  db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email ON users(email)');
}
const productColumns = db.prepare('PRAGMA table_info(products)').all();
if (!productColumns.some(column => column.name === 'description')) {
  db.exec('ALTER TABLE products ADD COLUMN description TEXT DEFAULT \'\'');
}
const seedCategory = db.prepare('INSERT OR IGNORE INTO categories (name) VALUES (?)');
['Vegetables', 'Fruits', 'Grains', 'Pulses', 'Dairy', 'Farm Waste', 'Agricultural Inputs'].forEach(name => seedCategory.run(name));
db.prepare(`
  INSERT OR IGNORE INTO payouts (order_id, farmer_name, amount, status)
  SELECT o.id, COALESCE((SELECT GROUP_CONCAT(DISTINCT p.farmer_name) FROM order_items i JOIN products p ON p.id = i.product_id WHERE i.order_id = o.id), 'Marketplace farmer'),
    MAX(0, o.subtotal - o.platform_fee), 'PENDING'
  FROM orders o WHERE o.order_status = 'DELIVERED'
`).run();

function authenticatedUser(req) {
  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return null;
  return db.prepare(`
    SELECT u.* FROM auth_sessions s JOIN users u ON u.id = s.user_id
    WHERE s.token = ? AND s.expires_at > ?
  `).get(token, new Date().toISOString()) || null;
}

function rowToProduct(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: row.price,
    unit: row.unit,
    qty: row.quantity,
    farmer: row.farmer_name,
    rating: row.farmer_rating,
    distance: row.distance,
    harvest: row.harvest,
    quality: row.quality,
    description: row.description || '',
    image: row.image,
  };
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, database: 'apnadaam.db' });
});

app.get('/api/products', (req, res) => {
  const { category, search, farmer } = req.query;
  let sql = 'SELECT * FROM products WHERE status = ?';
  const params = ['ACTIVE'];
  if (category && category !== 'All') {
    sql += ' AND category = ?';
    params.push(category);
  }
  if (search) {
    sql += ' AND (name LIKE ? OR farmer_name LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }
  if (farmer) {
    sql += ' AND farmer_name = ?';
    params.push(farmer);
  }
  sql += ' ORDER BY id';
  const rows = db.prepare(sql).all(...params);
  res.json(rows.map(rowToProduct));
});

app.post('/api/products', (req, res) => {
  const { name, category, price, unit = 'kg', quantity = 1, farmerName = 'Local farmer', image = '/assets/logo.png', description = '' } = req.body;
  if (!name || !category || !Number.isFinite(Number(price)) || Number(price) <= 0) {
    return res.status(400).json({ error: 'Name, category and a valid price are required.' });
  }
  if (!Number.isFinite(Number(quantity)) || Number(quantity) < 0) {
    return res.status(400).json({ error: 'Enter a valid available quantity.' });
  }
  const result = db.prepare(`
    INSERT INTO products (name, category, price, unit, quantity, farmer_name, image, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(name, category, Number(price), unit, Number(quantity), farmerName, image, description);
  const row = db.prepare('SELECT * FROM products WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(rowToProduct(row));
});

app.patch('/api/products/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Product not found.' });
  const price = req.body.price ?? row.price;
  const quantity = req.body.quantity ?? row.quantity;
  const status = req.body.status ?? row.status;
  const name = req.body.name ?? row.name;
  const category = req.body.category ?? row.category;
  const unit = req.body.unit ?? row.unit;
  const image = req.body.image ?? row.image;
  const description = req.body.description ?? row.description;
  if (!Number.isFinite(Number(price)) || Number(price) <= 0 || !Number.isFinite(Number(quantity)) || Number(quantity) < 0) {
    return res.status(400).json({ error: 'Enter a valid price and available quantity.' });
  }
  db.prepare('UPDATE products SET name = ?, category = ?, price = ?, unit = ?, quantity = ?, image = ?, description = ?, status = ? WHERE id = ?')
    .run(name, category, Number(price), unit, Number(quantity), image, description, status, req.params.id);
  res.json(rowToProduct(db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id)));
});

app.post('/api/uploads/images', (req, res) => {
  imageUpload.single('image')(req, res, error => {
    if (error) return res.status(400).json({ error: error.message || 'Unable to upload this image.' });
    if (!req.file) return res.status(400).json({ error: 'Select an image to upload.' });
    res.status(201).json({ url: `/uploads/${req.file.filename}` });
  });
});

app.post('/api/orders', (req, res) => {
  const { customerName = 'Ananya Kapoor', items = [], paymentMethod = 'UPI', address } = req.body;
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'At least one item is required.' });
  }

  const validate = db.prepare('SELECT * FROM products WHERE id = ?');
  let subtotal = 0;
  const snapshots = [];
  for (const item of items) {
    const product = validate.get(item.productId);
    const quantity = Number(item.quantity);
    if (!product || !Number.isFinite(quantity) || quantity <= 0) {
      return res.status(400).json({ error: 'One or more cart items are invalid.' });
    }
    if (quantity > product.quantity) {
      return res.status(409).json({ error: `${product.name} has only ${product.quantity} ${product.unit} available.` });
    }
    subtotal += product.price * quantity;
    snapshots.push({ product, quantity });
  }

  const deliveryFee = 40;
  const platformFee = 12;
  const orderNumber = `AD-${Date.now().toString().slice(-8)}`;
  const insertOrder = db.prepare(`
    INSERT INTO orders (order_number, customer_name, subtotal, delivery_fee, platform_fee, total_amount, payment_method, payment_status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insertItem = db.prepare(`
    INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity)
    VALUES (?, ?, ?, ?, ?)
  `);
  const reduceStock = db.prepare('UPDATE products SET quantity = quantity - ? WHERE id = ?');

  let orderId;
  try {
    db.exec('BEGIN');
    const order = insertOrder.run(orderNumber, customerName, subtotal, deliveryFee, platformFee, subtotal + deliveryFee + platformFee, paymentMethod, 'PAID');
    snapshots.forEach(({ product, quantity }) => {
      insertItem.run(order.lastInsertRowid, product.id, product.name, product.price, quantity);
      reduceStock.run(quantity, product.id);
    });
    orderId = order.lastInsertRowid;
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    return res.status(500).json({ error: 'Unable to create the order.' });
  }
  res.status(201).json({
    id: orderId,
    orderNumber,
    subtotal,
    deliveryFee,
    platformFee,
    totalAmount: subtotal + deliveryFee + platformFee,
    paymentStatus: 'PAID',
    orderStatus: 'PLACED',
  });
});

app.get('/api/orders', (req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY id DESC').all();
  res.json(orders.map(order => ({
    id: order.id,
    orderNumber: order.order_number,
    customerName: order.customer_name,
    subtotal: order.subtotal,
    deliveryFee: order.delivery_fee,
    platformFee: order.platform_fee,
    totalAmount: order.total_amount,
    paymentMethod: order.payment_method,
    paymentStatus: order.payment_status,
    orderStatus: order.order_status,
    createdAt: order.created_at,
  })));
});

app.patch('/api/orders/:id/status', (req, res) => {
  const allowed = ['PLACED', 'ACCEPTED', 'PREPARING', 'READY', 'PICKED_UP', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED', 'REFUNDED'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ error: 'Invalid order status.' });
  const result = db.prepare('UPDATE orders SET order_status = ? WHERE id = ?').run(req.body.status, req.params.id);
  if (!result.changes) return res.status(404).json({ error: 'Order not found.' });
  if (req.body.status === 'DELIVERED') {
    db.prepare(`
      INSERT OR IGNORE INTO payouts (order_id, farmer_name, amount, status)
      SELECT o.id, COALESCE((SELECT GROUP_CONCAT(DISTINCT p.farmer_name) FROM order_items i JOIN products p ON p.id = i.product_id WHERE i.order_id = o.id), 'Marketplace farmer'),
        MAX(0, o.subtotal - o.platform_fee), 'PENDING'
      FROM orders o WHERE o.id = ?
    `).run(req.params.id);
  }
  res.json({ id: Number(req.params.id), orderStatus: req.body.status });
});

app.get('/api/stats', (req, res) => {
  const products = db.prepare("SELECT COUNT(*) AS count FROM products WHERE status = 'ACTIVE'").get().count;
  const orders = db.prepare('SELECT COUNT(*) AS count, COALESCE(SUM(total_amount), 0) AS gmv FROM orders').get();
  const pendingPayouts = db.prepare("SELECT COUNT(*) AS count, COALESCE(SUM(amount), 0) AS total FROM payouts WHERE status = 'PENDING'").get();
  res.json({ activeListings: products, totalOrders: orders.count, gmv: orders.gmv, pendingPayoutCount: pendingPayouts.count, pendingPayouts: pendingPayouts.total });
});

app.get('/api/admin/categories', (req, res) => {
  res.json(db.prepare(`
    SELECT c.id, c.name, c.active, c.created_at AS createdAt,
      COUNT(p.id) AS productCount
    FROM categories c LEFT JOIN products p ON p.category = c.name
    GROUP BY c.id ORDER BY c.name COLLATE NOCASE
  `).all());
});

app.post('/api/admin/categories', (req, res) => {
  const name = String(req.body.name || '').trim();
  if (name.length < 2 || name.length > 60) return res.status(400).json({ error: 'Category name must be 2–60 characters.' });
  try {
    const result = db.prepare('INSERT INTO categories (name) VALUES (?)').run(name);
    res.status(201).json(db.prepare('SELECT id, name, active, created_at AS createdAt FROM categories WHERE id = ?').get(result.lastInsertRowid));
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(409).json({ error: 'That category already exists.' });
    throw error;
  }
});

app.patch('/api/admin/categories/:id', (req, res) => {
  const result = db.prepare('UPDATE categories SET active = ? WHERE id = ?').run(req.body.active ? 1 : 0, req.params.id);
  if (!result.changes) return res.status(404).json({ error: 'Category not found.' });
  res.json({ id: Number(req.params.id), active: Boolean(req.body.active) });
});

app.get('/api/admin/products', (req, res) => {
  const { search = '', status = 'ALL', category = 'ALL' } = req.query;
  let sql = 'SELECT * FROM products WHERE (name LIKE ? OR farmer_name LIKE ?)';
  const params = [`%${search}%`, `%${search}%`];
  if (status !== 'ALL') { sql += ' AND status = ?'; params.push(status); }
  if (category !== 'ALL') { sql += ' AND category = ?'; params.push(category); }
  sql += ' ORDER BY id DESC';
  res.json(db.prepare(sql).all(...params).map(row => ({ ...rowToProduct(row), status: row.status, createdAt: row.created_at })));
});

app.patch('/api/admin/products/:id', (req, res) => {
  const current = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!current) return res.status(404).json({ error: 'Product not found.' });
  const status = req.body.status ?? current.status;
  if (!['ACTIVE', 'INACTIVE'].includes(status)) return res.status(400).json({ error: 'Product status must be ACTIVE or INACTIVE.' });
  db.prepare('UPDATE products SET status = ? WHERE id = ?').run(status, req.params.id);
  res.json({ ...rowToProduct(db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id)), status });
});

app.get('/api/admin/orders', (req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY id DESC').all();
  res.json(orders.map(order => ({
    id: order.id, orderNumber: order.order_number, customerName: order.customer_name,
    subtotal: order.subtotal, deliveryFee: order.delivery_fee, platformFee: order.platform_fee,
    totalAmount: order.total_amount, paymentMethod: order.payment_method,
    paymentStatus: order.payment_status, orderStatus: order.order_status, createdAt: order.created_at,
    items: db.prepare('SELECT product_name AS name, quantity, unit_price AS price FROM order_items WHERE order_id = ?').all(order.id),
  })));
});

app.get('/api/admin/payments', (req, res) => {
  res.json(db.prepare(`
    SELECT id, order_number AS orderNumber, customer_name AS customerName, payment_method AS method,
      total_amount AS amount, payment_status AS status, created_at AS createdAt
    FROM orders ORDER BY id DESC
  `).all());
});

app.patch('/api/admin/payments/:orderId', (req, res) => {
  const allowed = ['PENDING', 'PAID', 'FAILED', 'REFUNDED'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ error: 'Invalid payment status.' });
  const result = db.prepare('UPDATE orders SET payment_status = ? WHERE id = ?').run(req.body.status, req.params.orderId);
  if (!result.changes) return res.status(404).json({ error: 'Payment record not found.' });
  res.json({ orderId: Number(req.params.orderId), status: req.body.status });
});

app.get('/api/admin/payouts', (req, res) => {
  res.json(db.prepare(`
    SELECT p.id, p.order_id AS orderId, o.order_number AS orderNumber, p.farmer_name AS farmerName,
      p.amount, p.status, p.created_at AS createdAt, p.paid_at AS paidAt
    FROM payouts p JOIN orders o ON o.id = p.order_id ORDER BY p.id DESC
  `).all());
});

app.patch('/api/admin/payouts/:id', (req, res) => {
  if (req.body.status !== 'PAID') return res.status(400).json({ error: 'Payout can only be marked as paid.' });
  const result = db.prepare("UPDATE payouts SET status = 'PAID', paid_at = CURRENT_TIMESTAMP WHERE id = ? AND status = 'PENDING'").run(req.params.id);
  if (!result.changes) return res.status(404).json({ error: 'Pending payout not found.' });
  res.json({ id: Number(req.params.id), status: 'PAID' });
});

app.post('/api/auth/otp', (req, res) => {
  const mobileNumber = String(req.body.mobileNumber || '').replace(/\D/g, '');
  if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
    return res.status(400).json({ error: 'Enter a valid 10-digit Indian mobile number.' });
  }
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  db.prepare('UPDATE otp_requests SET consumed = 1 WHERE mobile_number = ?').run(mobileNumber);
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();
  db.prepare('INSERT INTO otp_requests (mobile_number, otp, expires_at) VALUES (?, ?, ?)')
    .run(mobileNumber, otp, expiresAt);
  console.log(`ApnaDaam OTP for ${mobileNumber}: ${otp}`);
  res.json({ sent: true, delivery: 'console' });
});

app.post('/api/auth/verify', (req, res) => {
  const mobileNumber = String(req.body.mobileNumber || '').replace(/\D/g, '');
  const otp = String(req.body.otp || '');
  const request = db.prepare(`
    SELECT * FROM otp_requests
    WHERE mobile_number = ? AND otp = ? AND consumed = 0 AND expires_at > ?
    ORDER BY id DESC LIMIT 1
  `).get(mobileNumber, otp, new Date().toISOString());
  if (!request) return res.status(401).json({ error: 'Invalid or expired OTP.' });
  db.prepare('UPDATE otp_requests SET consumed = 1 WHERE id = ?').run(request.id);
  let user = db.prepare('SELECT * FROM users WHERE mobile_number = ?').get(mobileNumber);
  if (!user) {
    const role = req.body.role || 'CUSTOMER';
    const result = db.prepare('INSERT INTO users (full_name, mobile_number, role) VALUES (?, ?, ?)')
      .run(req.body.fullName || 'ApnaDaam User', mobileNumber, role);
    user = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
  }
  const session = createAuthSession(user);
  res.json({ authenticated: true, token: session.token, expiresAt: session.expiresAt, user: { id: user.id, name: user.full_name, email: user.email, mobileNumber: user.mobile_number, role: user.role } });
});

function createAuthSession(user) {
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  db.prepare('INSERT INTO auth_sessions (user_id, token, expires_at) VALUES (?, ?, ?)')
    .run(user.id, token, expiresAt);
  return { token, expiresAt };
}

app.post('/api/auth/email/otp', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Enter a valid email address.' });
  }
  if (!mailTransport && process.env.NODE_ENV !== 'development') {
    return res.status(503).json({ error: 'Email delivery is not configured. Add SMTP settings to the .env file.' });
  }

  const recent = db.prepare(`
    SELECT id FROM email_otps
    WHERE email = ? AND expires_at > ? AND consumed = 0
    ORDER BY id DESC LIMIT 1
  `).get(email, new Date(Date.now() - 50 * 60 * 1000).toISOString());
  if (recent) {
    return res.status(429).json({ error: 'Please wait before requesting another OTP.' });
  }

  db.prepare('UPDATE email_otps SET consumed = 1 WHERE email = ?').run(email);
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();
  db.prepare('INSERT INTO email_otps (email, otp, expires_at) VALUES (?, ?, ?)')
    .run(email, otp, expiresAt);

  if (!mailTransport) {
    console.log(`ApnaDaam email OTP for ${email}: ${otp}`);
    return res.json({ sent: true, delivery: 'console' });
  }

  try {
    await mailTransport.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: email,
      subject: `${process.env.APP_NAME || 'ApnaDaam'} verification code`,
      text: `Your ApnaDaam verification code is ${otp}. It expires in 10 minutes.`,
      html: `<div style="font-family:Arial,sans-serif;color:#202820"><h2>${process.env.APP_NAME || 'ApnaDaam'} verification</h2><p>Use this code to sign in:</p><div style="font-size:28px;font-weight:bold;letter-spacing:8px;color:#228B45">${otp}</div><p>This code expires in 10 minutes.</p></div>`,
    });
    res.json({ sent: true });
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('SMTP delivery failed; using the development console OTP:', error.message);
      console.log(`ApnaDaam email OTP for ${email}: ${otp}`);
      return res.json({ sent: true, delivery: 'console' });
    }
    db.prepare('UPDATE email_otps SET consumed = 1 WHERE email = ?').run(email);
    console.error('SMTP delivery failed:', error.message);
    res.status(502).json({ error: 'The verification email could not be delivered.' });
  }
});

app.post('/api/auth/email/verify', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const otp = String(req.body.otp || '');
  const request = db.prepare(`
    SELECT * FROM email_otps
    WHERE email = ? AND otp = ? AND consumed = 0 AND expires_at > ?
    ORDER BY id DESC LIMIT 1
  `).get(email, otp, new Date().toISOString());
  if (!request) return res.status(401).json({ error: 'Invalid or expired email OTP.' });

  db.prepare('UPDATE email_otps SET consumed = 1 WHERE id = ?').run(request.id);
  let user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user) {
    const role = req.body.role || 'CUSTOMER';
    const result = db.prepare('INSERT INTO users (full_name, email, role) VALUES (?, ?, ?)')
      .run(req.body.fullName || 'ApnaDaam User', email, role);
    user = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
  }
  const session = createAuthSession(user);
  res.json({
    authenticated: true,
    token: session.token,
    expiresAt: session.expiresAt,
    user: { id: user.id, name: user.full_name, email: user.email, mobileNumber: user.mobile_number, role: user.role },
  });
});

app.get('/api/auth/me', (req, res) => {
  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  const session = token ? db.prepare(`
    SELECT s.*, u.full_name, u.email, u.mobile_number, u.role
    FROM auth_sessions s JOIN users u ON u.id = s.user_id
    WHERE s.token = ? AND s.expires_at > ?
  `).get(token, new Date().toISOString()) : null;
  if (!session) return res.status(401).json({ authenticated: false });
  res.json({ authenticated: true, user: { id: session.user_id, name: session.full_name, email: session.email, mobileNumber: session.mobile_number, role: session.role } });
});

app.patch('/api/auth/profile', (req, res) => {
  const user = authenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Please sign in again.' });
  const fullName = String(req.body.fullName || '').trim();
  if (fullName.length < 2) return res.status(400).json({ error: 'Enter a name with at least 2 characters.' });
  db.prepare('UPDATE users SET full_name = ? WHERE id = ?').run(fullName, user.id);
  const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(user.id);
  res.json({ id: updated.id, name: updated.full_name, email: updated.email, mobileNumber: updated.mobile_number, role: updated.role });
});

app.post('/api/auth/logout', (req, res) => {
  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (token) db.prepare('DELETE FROM auth_sessions WHERE token = ?').run(token);
  res.json({ authenticated: false });
});

app.get('/api/addresses', (req, res) => {
  const user = authenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Please sign in again.' });
  res.json(db.prepare('SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, id').all(user.id));
});

app.post('/api/addresses', (req, res) => {
  const user = authenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Please sign in again.' });
  const { label, address, latitude = null, longitude = null } = req.body;
  if (!label || !address) return res.status(400).json({ error: 'Address label and details are required.' });
  db.prepare('UPDATE addresses SET is_default = 0 WHERE user_id = ?').run(user.id);
  const result = db.prepare('INSERT INTO addresses (user_id, label, address, latitude, longitude, is_default) VALUES (?, ?, ?, ?, ?, 1)')
    .run(user.id, label, address, latitude, longitude);
  res.status(201).json(db.prepare('SELECT * FROM addresses WHERE id = ?').get(result.lastInsertRowid));
});

app.patch('/api/addresses/:id/default', (req, res) => {
  const user = authenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Please sign in again.' });
  const address = db.prepare('SELECT id FROM addresses WHERE id = ? AND user_id = ?').get(req.params.id, user.id);
  if (!address) return res.status(404).json({ error: 'Address not found.' });
  db.prepare('UPDATE addresses SET is_default = 0 WHERE user_id = ?').run(user.id);
  db.prepare('UPDATE addresses SET is_default = 1 WHERE id = ? AND user_id = ?').run(req.params.id, user.id);
  res.json({ saved: true });
});

app.delete('/api/addresses/:id', (req, res) => {
  const user = authenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Please sign in again.' });
  const result = db.prepare('DELETE FROM addresses WHERE id = ? AND user_id = ?').run(req.params.id, user.id);
  if (!result.changes) return res.status(404).json({ error: 'Address not found.' });
  res.json({ deleted: true });
});

app.post('/api/wishlist/:productId', (req, res) => {
  const product = db.prepare('SELECT id FROM products WHERE id = ?').get(req.params.productId);
  if (!product) return res.status(404).json({ error: 'Product not found.' });
  db.prepare('INSERT OR IGNORE INTO wishlist (product_id) VALUES (?)').run(req.params.productId);
  res.status(201).json({ saved: true });
});

app.delete('/api/wishlist/:productId', (req, res) => {
  db.prepare('DELETE FROM wishlist WHERE product_id = ?').run(req.params.productId);
  res.json({ saved: false });
});

app.get('/api/wishlist', (req, res) => {
  const rows = db.prepare(`
    SELECT p.* FROM wishlist w JOIN products p ON p.id = w.product_id ORDER BY w.id DESC
  `).all();
  res.json(rows.map(rowToProduct));
});

app.post('/api/bulk-requirements', (req, res) => {
  const { businessName, productName, quantity, unit = 'kg', targetPrice, deliveryLocation, requiredDate } = req.body;
  if (!businessName || !productName || !Number(quantity) || !deliveryLocation) {
    return res.status(400).json({ error: 'Business, product, quantity and delivery location are required.' });
  }
  const result = db.prepare(`
    INSERT INTO bulk_requirements (business_name, product_name, quantity, unit, target_price, delivery_location, required_date)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(businessName, productName, Number(quantity), unit, targetPrice ? Number(targetPrice) : null, deliveryLocation, requiredDate || null);
  res.status(201).json(db.prepare('SELECT * FROM bulk_requirements WHERE id = ?').get(result.lastInsertRowid));
});

app.get('/api/bulk-requirements', (req, res) => {
  res.json(db.prepare('SELECT * FROM bulk_requirements ORDER BY id DESC').all());
});

app.post('/api/reviews', (req, res) => {
  const { orderId, productId, rating, comment } = req.body;
  const order = db.prepare('SELECT * FROM orders WHERE id = ? AND order_status = "DELIVERED"').get(orderId);
  if (!order) return res.status(400).json({ error: 'Reviews require a delivered order.' });
  if (!Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5) {
    return res.status(400).json({ error: 'Rating must be between 1 and 5.' });
  }
  const result = db.prepare('INSERT INTO reviews (order_id, product_id, rating, comment) VALUES (?, ?, ?, ?)')
    .run(orderId, productId, Number(rating), comment || '');
  res.status(201).json(db.prepare('SELECT * FROM reviews WHERE id = ?').get(result.lastInsertRowid));
});

if (process.env.SERVE_DIST === '1' || require('fs').existsSync(path.join(__dirname, 'dist'))) {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(port, '127.0.0.1', () => {
  console.log(`ApnaDaam API listening on http://127.0.0.1:${port}`);
});
