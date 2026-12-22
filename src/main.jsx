import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Bell, ChevronDown, ChevronRight, Heart, Search, MapPin, ShoppingBag,
  Store, ShoppingCart, Package, User, Home, LayoutGrid, ClipboardList,
  Star, Plus, Minus, X, SlidersHorizontal, ArrowRight, TrendingUp,
  IndianRupee, CheckCircle2, Truck, Clock3, Leaf, Users, Boxes,
  CircleDollarSign, Menu, Upload, Wallet, BarChart3, ShieldCheck,
  Headphones, Settings, LogOut, FileText, MoreHorizontal, SearchCheck,
  Sprout, Wheat, Milk, Trash2
} from 'lucide-react';
import './styles.css';
import './feature-overrides.css';
import './admin-overrides.css';

const categories = [
  { name: 'Vegetables', icon: Leaf, color: '#E8F5E9' },
  { name: 'Fruits', icon: Sprout, color: '#FFF4DE' },
  { name: 'Grains', icon: Wheat, color: '#F4F0E6' },
  { name: 'Pulses', icon: Boxes, color: '#F7E9DF' },
  { name: 'Dairy', icon: Milk, color: '#EAF2F8' },
  { name: 'Farm Waste', icon: Trash2, color: '#EEF0E7' },
  { name: 'Agricultural Inputs', icon: Sprout, color: '#E6F2DF' },
];

function Logo({ compact = false }) {
  return <div className="brand"><img src="/assets/logo.png" alt="" /><span>Apna<em>Daam</em></span>{!compact && <small>from local farms</small>}</div>;
}

function StatusBadge({ children, tone = 'green' }) {
  return <span className={`status ${tone}`}>{children}</span>;
}

async function readApiResponse(response, fallbackMessage) {
  let body;
  try {
    body = await response.json();
  } catch {
    throw new Error(`The account service returned an invalid response (${response.status}). Please try again.`);
  }
  if (!response.ok) throw new Error(body?.error || fallbackMessage);
  return body;
}

function apiHeaders(json = true) {
  const headers = {};
  const token = localStorage.getItem('apnadaam_token');
  if (token) headers.Authorization = `Bearer ${token}`;
  if (json) headers['Content-Type'] = 'application/json';
  return headers;
}

function LandingPage({ onGetStarted }) {
  const [products, setProducts] = useState([]);
  const [productsLoaded, setProductsLoaded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const query = selectedCategory === 'All' ? '' : `?category=${encodeURIComponent(selectedCategory)}`;
    fetch(`/api/products${query}`)
      .then(response => response.ok ? response.json() : Promise.reject())
      .then(data => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]))
      .finally(() => setProductsLoaded(true));
  }, [selectedCategory]);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <main className="landing-page">
      <header className="landing-nav">
        <Logo />
        <nav><button onClick={() => scrollTo('marketplace')}>Marketplace</button><button onClick={() => scrollTo('farmers')}>For farmers</button><button onClick={() => scrollTo('business')}>For businesses</button></nav>
        <div><button className="landing-login" onClick={onGetStarted}>Sign in</button><button className="landing-start" onClick={onGetStarted}>Get started <ArrowRight size={16} /></button></div>
      </header>
      <section className="landing-hero" id="marketplace">
        <div className="landing-copy">
          <span className="landing-kicker"><Leaf size={14} /> Direct from local farms</span>
          <h1>Fresh food.<br /><em>Fairer prices.</em></h1>
          <p>Discover fresh produce and agricultural essentials from verified local farmers, with transparent pricing at every step.</p>
          <div className="landing-actions"><button className="landing-start" onClick={onGetStarted}>Start shopping <ArrowRight size={17} /></button><button className="landing-secondary" onClick={() => scrollTo('farmers')}>Sell on ApnaDaam</button></div>
          <div className="landing-proof"><span><strong>Verified</strong><small>Farmer network</small></span><i /><span><strong>Transparent</strong><small>Product & delivery prices</small></span><i /><span><strong>Local</strong><small>Shorter supply chains</small></span></div>
        </div>
        <div className="landing-visual">
          <div className="landing-photo"><img src="/products/hero.jpg" alt="Fresh produce at a local market" /><span className="fresh-tag"><CheckCircle2 size={14} /> Freshly available</span></div>
          <div className="landing-float card-one"><div className="float-icon"><Leaf /></div><div><strong>Fair farmer pricing</strong><small>Know exactly what you pay for</small></div></div>
          <div className="landing-float card-two"><div className="float-icon"><ShieldCheck /></div><div><strong>Verified sellers</strong><small>Quality and identity reviewed</small></div></div>
        </div>
      </section>

      <section className="landing-category-strip" aria-label="Browse categories">
        <button className={selectedCategory === 'All' ? 'active' : ''} onClick={() => setSelectedCategory('All')}><Leaf size={19} /><span>All produce</span></button>
        {categories.map((category) => {
          const Icon = category.icon;
          return <button key={category.name} className={selectedCategory === category.name ? 'active' : ''} onClick={() => setSelectedCategory(category.name)}><Icon size={19} /><span>{category.name}</span></button>;
        })}
      </section>

      <section className="landing-how" id="how-it-works">
        <div className="landing-section-heading">
          <span className="eyebrow">How it works</span>
          <h2>From farm to doorstep, without the guesswork</h2>
          <p>Simple, transparent steps for buyers, farmers and businesses.</p>
        </div>
        <div className="landing-steps">
          <article><div className="step-number">01</div><div className="step-icon"><SearchCheck /></div><h3>Discover nearby</h3><p>Browse live listings, compare prices and choose verified local sellers.</p></article>
          <article><div className="step-number">02</div><div className="step-icon"><ShoppingCart /></div><h3>Choose & order</h3><p>Add the quantities you need and place a secure order in a few taps.</p></article>
          <article><div className="step-number">03</div><div className="step-icon"><Truck /></div><h3>Track delivery</h3><p>Follow order status with clear pricing and coordinated delivery updates.</p></article>
        </div>
      </section>

      <section className="landing-marketplace" id="marketplace-preview">
        <div className="landing-section-heading row-heading">
          <div><span className="eyebrow">Live marketplace</span><h2>{selectedCategory === 'All' ? 'Fresh listings available now' : selectedCategory}</h2></div>
          <button className="landing-text-link" onClick={onGetStarted}>Explore marketplace <ArrowRight size={16} /></button>
        </div>
        {!productsLoaded ? (
          <div className="landing-product-grid"><div className="landing-product-skeleton" /><div className="landing-product-skeleton" /><div className="landing-product-skeleton" /></div>
        ) : products.length ? (
          <div className="landing-product-grid">
            {products.slice(0, 6).map(product => (
              <article className="landing-product-card" key={product.id}>
                <div className="landing-product-image">
                  <img src={product.image || '/products/hero.jpg'} alt={product.name} onError={(event) => { event.currentTarget.src = '/products/hero.jpg'; }} />
                  {product.harvest && <span>{product.harvest}</span>}
                </div>
                <div className="landing-product-info">
                  <small>{product.category}</small>
                  <h3>{product.name}</h3>
                  <p><MapPin size={13} /> {product.farmer || 'Local farmer'}{product.distance != null ? ` · ${product.distance} km` : ''}</p>
                  <div><strong>₹{product.price}<small>/{product.unit}</small></strong><button onClick={onGetStarted} aria-label={`View ${product.name}`}><ArrowRight size={16} /></button></div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="landing-empty">
            <div><Package /></div>
            <h3>No listings in this category yet</h3>
            <p>New farmer listings appear here as soon as they are published.</p>
            <button onClick={() => setSelectedCategory('All')}>View all listings</button>
          </div>
        )}
      </section>

      <section className="landing-impact" id="farmers">
        <div className="impact-copy">
          <span className="eyebrow">Built for farmer growth</span>
          <h2>Give your harvest a wider reach.</h2>
          <p>ApnaDaam helps local producers spend less time chasing buyers and more time growing what matters.</p>
          <ul>
            <li><CheckCircle2 /> Set and manage your own listing prices</li>
            <li><CheckCircle2 /> Track inventory and incoming orders</li>
            <li><CheckCircle2 /> Reach individual and bulk buyers</li>
          </ul>
          <button className="landing-start" onClick={onGetStarted}>Start selling <ArrowRight size={16} /></button>
        </div>
        <div className="impact-panel">
          <div className="impact-main-card"><div className="impact-icon"><Sprout /></div><span>Farmer workspace</span><h3>List. Sell. Grow.</h3><p>One clear place to manage products, orders and earnings.</p></div>
          <div className="impact-mini-card"><Package /><strong>Inventory</strong><span>Know what is available</span></div>
          <div className="impact-mini-card"><ClipboardList /><strong>Orders</strong><span>Manage fulfilment</span></div>
        </div>
      </section>

      <section className="landing-trust" id="business">
        <div className="landing-section-heading">
          <span className="eyebrow">Confidence at every step</span>
          <h2>A marketplace designed around trust</h2>
        </div>
        <div className="trust-grid">
          <article><ShieldCheck /><h3>Verified workflows</h3><p>Seller identity, listings and order activity are structured for accountability.</p></article>
          <article><CircleDollarSign /><h3>Clear pricing</h3><p>Review product prices and checkout totals before confirming an order.</p></article>
          <article><Truck /><h3>Delivery visibility</h3><p>Track order status and coordinate fulfilment from confirmation to delivery.</p></article>
          <article><Headphones /><h3>Platform support</h3><p>Built-in roles and support touchpoints keep marketplace operations accessible.</p></article>
        </div>
      </section>

      <section className="landing-audience">
        <div className="audience-heading"><span className="eyebrow">Built for every role</span><h2>One marketplace, more direct value</h2></div>
        <div className="audience-grid">
          <article><div className="audience-icon"><ShoppingBag /></div><span>01</span><h3>For buyers</h3><p>Browse local produce, compare farmers, and track orders from confirmation to delivery.</p><button onClick={onGetStarted}>Shop fresh <ArrowRight size={15} /></button></article>
          <article><div className="audience-icon"><Sprout /></div><span>02</span><h3>For farmers</h3><p>Publish listings, control prices and stock, accept orders, and follow your earnings.</p><button onClick={onGetStarted}>Start selling <ArrowRight size={15} /></button></article>
          <article><div className="audience-icon"><Store /></div><span>03</span><h3>For businesses</h3><p>Source products in bulk, compare suppliers, and submit recurring procurement requirements.</p><button onClick={onGetStarted}>Source in bulk <ArrowRight size={15} /></button></article>
        </div>
      </section>

      <section className="landing-cta">
        <div><span className="eyebrow">Start with ApnaDaam</span><h2>Fresh opportunities are closer than you think.</h2><p>Join the local marketplace for a more direct way to buy and sell.</p></div>
        <button className="landing-start" onClick={onGetStarted}>Create free account <ArrowRight size={17} /></button>
      </section>

      <footer className="landing-footer">
        <div className="footer-brand"><Logo /><p>A direct agricultural marketplace connecting local farms with everyday buyers and businesses.</p></div>
        <div className="footer-links"><div><strong>Marketplace</strong><button onClick={() => scrollTo('marketplace-preview')}>Explore products</button><button onClick={() => scrollTo('marketplace-preview')}>Categories</button><button onClick={onGetStarted}>Bulk buying</button></div><div><strong>Community</strong><button onClick={() => scrollTo('farmers')}>For farmers</button><button onClick={() => scrollTo('business')}>For businesses</button><button onClick={onGetStarted}>Create account</button></div><div><strong>Support</strong><button onClick={onGetStarted}>Help centre</button><button onClick={onGetStarted}>Sign in</button></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} ApnaDaam. All rights reserved.</span><div><button>Privacy</button><button>Terms</button></div></div>
      </footer>
    </main>
  );
}

function AuthScreen({ onAuthenticated }) {
  const [step, setStep] = useState('mobile');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [authMethod, setAuthMethod] = useState('email');
  const [otp, setOtp] = useState('');
  const [role, setRole] = useState('CUSTOMER');
  const [name, setName] = useState('');
  const [otpDelivery, setOtpDelivery] = useState('email');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const sendOtp = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await fetch(authMethod === 'email' ? '/api/auth/email/otp' : '/api/auth/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authMethod === 'email' ? { email } : { mobileNumber: mobile }),
      });
      const body = await readApiResponse(response, 'Unable to send OTP.');
      setOtpDelivery(body.delivery || 'email');
      setStep('otp');
    } catch (requestError) {
      setError(requestError instanceof TypeError
        ? 'Cannot connect to the account service. Please try again in a moment.'
        : requestError.message);
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await fetch(authMethod === 'email' ? '/api/auth/email/verify' : '/api/auth/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authMethod === 'email'
          ? { email, otp, role, fullName: name }
          : { mobileNumber: mobile, otp, role, fullName: name }),
      });
      const body = await readApiResponse(response, 'Unable to verify OTP.');
      onAuthenticated(body);
    } catch (requestError) {
      setError(requestError instanceof TypeError
        ? 'Cannot connect to the account service. Please try again in a moment.'
        : requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return <main className="auth-page">
    <section className="auth-brand"><img src="/assets/logo.png" alt="ApnaDaam" /><h1>Apna<em>Daam</em></h1><p>Fresh produce. Fair price. Direct from farms.</p></section>
    <form className="auth-card" onSubmit={step === 'mobile' ? sendOtp : verifyOtp}>
      <span className="eyebrow">WELCOME TO APNADAAM</span>
      <h2>{step === 'mobile' ? 'Sign in or create account' : `Verify ${authMethod === 'email' ? 'email address' : 'mobile number'}`}</h2>
      {step === 'mobile' ? <>
        <label>Full name<input value={name} onChange={event => setName(event.target.value)} placeholder="Enter your full name" required /></label>
        <div className="auth-method-tabs">
          <button type="button" className={authMethod === 'email' ? 'active' : ''} onClick={() => setAuthMethod('email')}>Email OTP</button>
          <button type="button" className={authMethod === 'mobile' ? 'active' : ''} onClick={() => setAuthMethod('mobile')}>Mobile OTP</button>
        </div>
        {authMethod === 'email'
          ? <label>Email address<input type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" required /></label>
          : <label>Mobile number<div className="phone-input"><span>+91</span><input value={mobile} onChange={event => setMobile(event.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="98765 43210" required /></div></label>}
        <label>Account type<select value={role} onChange={event => setRole(event.target.value)}><option value="CUSTOMER">Customer</option><option value="FARMER">Farmer</option><option value="BUSINESS_OWNER">Business buyer</option><option value="ADMIN">Administrator</option></select></label>
      </> : <>
        <p className="auth-subtext">{otpDelivery === 'console'
          ? 'For local development, find the 6-digit OTP in the terminal running npm run dev.'
          : `Enter the 6-digit OTP sent to ${authMethod === 'email' ? email : `+91 ${mobile}`}`}</p>
        <input className="otp-input" value={otp} onChange={event => setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="• • • • • •" inputMode="numeric" required />
        <button type="button" className="text-button" onClick={() => setStep('mobile')}>Change {authMethod === 'email' ? 'email' : 'mobile number'}</button>
      </>}
      {error && <div className="auth-error">{error}</div>}
      <button className="auth-submit" disabled={loading}>{loading ? 'Please wait...' : step === 'mobile' ? 'Continue' : 'Verify & continue'}<ArrowRight /></button>
    </form>
  </main>;
}

function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('apnadaam_user')) || null; } catch { return null; }
  });
  const [role, setRole] = useState(() => JSON.parse(localStorage.getItem('apnadaam_user'))?.role || 'CUSTOMER');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('apnadaam_token');
    if (!token) return;
    fetch('/api/auth/me', { headers: { Authorization: 'Bearer ' + token } })
      .then(response => response.ok ? response.json() : Promise.reject())
      .then(result => {
        if (result.authenticated) {
          setUser(result.user);
          setRole(result.user.role);
          localStorage.setItem('apnadaam_user', JSON.stringify(result.user));
        }
      })
      .catch(() => {
        localStorage.removeItem('apnadaam_user');
        localStorage.removeItem('apnadaam_token');
        setUser(null);
      });
  }, []);

  if (!user) return showAuth ? <AuthScreen onAuthenticated={(authResult) => {
    localStorage.setItem('apnadaam_user', JSON.stringify(authResult.user));
    if (authResult.token) localStorage.setItem('apnadaam_token', authResult.token);
    setUser(authResult.user);
    setRole(authResult.user.role);
  }} /> : <LandingPage onGetStarted={() => setShowAuth(true)} />;

  const roleView = role === 'CUSTOMER' ? 'Customer' : role === 'FARMER' ? 'Farmer' : role === 'BUSINESS_OWNER' ? 'Business' : 'Admin';
  const logout = () => {
    const token = localStorage.getItem('apnadaam_token');
    if (token) fetch('/api/auth/logout', { method: 'POST', headers: { Authorization: 'Bearer ' + token } }).catch(() => {});
    localStorage.removeItem('apnadaam_user');
    localStorage.removeItem('apnadaam_token');
    setUser(null);
  };
  return (
    <div className="app">
      {roleView === 'Customer' && <CustomerApp setRole={setRole} user={user} onUserUpdated={(updated) => { setUser(updated); localStorage.setItem('apnadaam_user', JSON.stringify(updated)); }} onLogout={logout} />}
      {roleView === 'Farmer' && <FarmerWorkspace user={user} onUserUpdated={(updated) => { setUser(updated); localStorage.setItem('apnadaam_user', JSON.stringify(updated)); }} onLogout={logout} />}
      {roleView === 'Business' && <BusinessWorkspace user={user} onLogout={logout} onProfile={() => setProfileOpen(true)} />}
      {roleView === 'Admin' && <AdminApp setRole={setRole} user={user} onLogout={logout} />}
      <RoleSwitcher role={roleView} setRole={(name) => setRole(name === 'Customer' ? 'CUSTOMER' : name === 'Farmer' ? 'FARMER' : name === 'Business' ? 'BUSINESS_OWNER' : 'ADMIN')} mobileMenu={mobileMenu} setMobileMenu={setMobileMenu} allowedRoles={user.roles || [roleView]} onLogout={logout} onProfile={() => { setMobileMenu(false); setProfileOpen(true); }} />
      {profileOpen&&<div className="overlay modal-overlay" onMouseDown={()=>setProfileOpen(false)}><div className="profile-overlay-panel" onMouseDown={event=>event.stopPropagation()}><button className="profile-overlay-close" onClick={()=>setProfileOpen(false)} aria-label="Close profile"><X/></button><ProfileScreen user={user} onUserUpdated={updated=>{setUser(updated);localStorage.setItem('apnadaam_user',JSON.stringify(updated));}} onLogout={logout}/></div></div>}
    </div>
  );
}

function RoleSwitcher({ role, setRole, mobileMenu, setMobileMenu, allowedRoles = ['Customer'], onLogout, onProfile }) {
  const options = [
    ['Customer', 'CUSTOMER', 'Shopping app'],
    ['Farmer', 'FARMER', 'Farmer dashboard'],
    ['Business', 'BUSINESS_OWNER', 'Business portal'],
    ['Admin', 'ADMIN', 'Admin console'],
  ].filter(([name, code]) => allowedRoles.includes(name) || allowedRoles.includes(code));
  return (
    <>
      <button className="role-fab" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Switch interface">
        <Menu size={18} /> {role}
      </button>
      {mobileMenu && <div className="role-menu">
        {options.map(([name, code, label]) => (
          <button key={name} className={role === name ? 'active' : ''} onClick={() => { setRole(name); setMobileMenu(false); }}>
            {label}
          </button>
        ))}
        <button onClick={onProfile}><User size={16}/> Profile & settings</button>
        <button className="role-logout" onClick={() => { setMobileMenu(false); onLogout?.(); }}><LogOut size={16} /> Sign out</button>
      </div>}
    </>
  );
}

function Header({ setRole, cartCount = 0, onCart, title, user, onLogout, onProfile }) {
  const [accountOpen, setAccountOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const initials = String(user?.name || 'User').split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase();
  return (
    <header className="topbar">
      <Logo />
      {title && <div className="topbar-title">{title}</div>}
      <div className="header-actions">
        <div className="header-popover-wrap"><button className="icon-btn" aria-label="Notifications" onClick={() => setNotificationsOpen(!notificationsOpen)}><Bell size={20} /><span className="notify-dot" /></button>{notificationsOpen && <div className="header-popover"><strong>Notifications</strong><p>You’re all caught up.</p></div>}</div>
        {cartCount >= 0 && title === undefined && <button className="cart-btn" onClick={onCart} aria-label="Open cart"><ShoppingBag size={20} /><span>{cartCount}</span></button>}
        <div className="header-popover-wrap"><button className="profile-chip" onClick={() => setAccountOpen(!accountOpen)} aria-expanded={accountOpen}><div className="avatar">{initials}</div><span>{user?.name || 'Account'}</span><ChevronDown size={15} /></button>{accountOpen && <div className="header-popover account-popover"><strong>{user?.name || 'Account'}</strong><small>{user?.email || user?.mobileNumber || 'ApnaDaam account'}</small><button onClick={() => { setAccountOpen(false); onProfile?.(); }}> <User size={16} /> Profile & settings</button><button onClick={() => { setAccountOpen(false); onLogout?.(); }}><LogOut size={16} /> Sign out</button></div>}</div>
      </div>
    </header>
  );
}

function CustomerApp({ setRole, user, onUserUpdated, onLogout }) {
  const [active, setActive] = useState('Home');
  const [query, setQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const [checkout, setCheckout] = useState(false);
  const [toast, setToast] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    fetch('/api/products')
      .then(response => response.ok ? response.json() : Promise.reject(new Error('Unable to load products')))
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  const filtered = useMemo(() => products.filter(p =>
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(query.toLowerCase().trim())
  ), [query, category]);

  const addToCart = (product) => {
    setCart(prev => {
      const found = prev.find(item => item.id === product.id);
      return found ? prev.map(item => item.id === product.id ? { ...item, count: item.count + 1 } : item) : [...prev, { ...product, count: 1 }];
    });
    setToast(`${product.name} added to cart`);
    setTimeout(() => setToast(''), 2200);
  };
  const cartCount = cart.reduce((sum, item) => sum + item.count, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.count, 0);
  const placeOrder = async (paymentMethod = 'UPI') => {
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: user?.name || 'Marketplace customer',
          paymentMethod,
          items: cart.map(item => ({ productId: item.id, quantity: item.count })),
        }),
      });
      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.error || 'Unable to place order');
      }
      await response.json();
      setCheckout(false);
      setCart([]);
      setToast('Order placed successfully');
      setActive('Orders');
      setTimeout(() => setToast(''), 2600);
    } catch (error) {
      setToast(error.message);
      setTimeout(() => setToast(''), 2600);
    }
  };

  if (active === 'Orders') return <CustomerShell setRole={setRole} active={active} setActive={setActive} cartCount={cartCount} onCart={() => setCartOpen(true)} user={user} onLogout={onLogout}><OrdersScreen /></CustomerShell>;
  if (active === 'Wishlist') return <CustomerShell setRole={setRole} active={active} setActive={setActive} cartCount={cartCount} onCart={() => setCartOpen(true)} user={user} onLogout={onLogout}><WishlistScreen addToCart={addToCart} /></CustomerShell>;
  if (active === 'Profile') return <CustomerShell setRole={setRole} active={active} setActive={setActive} cartCount={cartCount} onCart={() => setCartOpen(true)} user={user} onLogout={onLogout}><ProfileScreen user={user} onUserUpdated={onUserUpdated} onLogout={onLogout} /></CustomerShell>;

  return (
    <div className="customer-app">
      <Header setRole={setRole} cartCount={cartCount} onCart={() => setCartOpen(true)} user={user} onLogout={onLogout} onProfile={() => setActive('Profile')} />
      <div className="customer-content">
        <aside className="customer-nav">
          <Logo compact />
          <nav>
            {[['Home', Home], ['Categories', LayoutGrid], ['Orders', ClipboardList], ['Wishlist', Heart], ['Profile', User]].map(([name, Icon]) =>
              <button key={name} className={active === name ? 'active' : ''} onClick={() => setActive(name)}><Icon size={20} /><span>{name}</span></button>)}
          </nav>
          <button className="help-link" onClick={() => { window.location.href = 'mailto:support@apnadaam.in?subject=ApnaDaam%20support'; }}><Headphones size={18} /> Help & support</button>
        </aside>
        <main className="market-main">
          {active === 'Categories' ? (
            <section className="screen-section">
              <div className="screen-heading"><div><span className="eyebrow">Explore</span><h1>All categories</h1></div></div>
              <div className="category-grid">{categories.map((cat) => {
                const Icon = cat.icon;
                return <button className="category-card" key={cat.name} onClick={() => { setCategory(cat.name); setActive('Home'); }}><div style={{ background: cat.color }}><Icon /></div><strong>{cat.name}</strong><span>{cat.name === 'Farm Waste' ? 'By-products' : `${12 + cat.name.length} products`}</span></button>;
              })}</div>
            </section>
          ) : (
            <>
              <section className="welcome-row">
                <div>
                  <span className="eyebrow">Tuesday, 22 November</span>
                  <h1>Good morning, {String(user?.name || 'there').split(' ')[0]} <span>👋</span></h1>
                </div>
                <button className="location-pill" onClick={() => setActive('Profile')} title="Manage saved addresses"><MapPin size={17} /><div><small>Delivering to</small><strong>Manage addresses</strong></div><ChevronDown size={16} /></button>
              </section>
              <div className="customer-search-row"><div className="search-wrap"><Search size={20} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search for tomatoes, mangoes, farmers..." /><button onClick={() => setFiltersOpen(!filtersOpen)} aria-expanded={filtersOpen}><SlidersHorizontal size={18} /> Filters</button></div>{filtersOpen && <div className="filter-popover"><strong>Filter by category</strong>{['All', ...categories.map(item => item.name)].map(item => <button key={item} className={category === item ? 'active' : ''} onClick={() => { setCategory(item); setFiltersOpen(false); }}>{item}</button>)}</div>}</div>
              <section className="hero">
                <div className="hero-copy"><StatusBadge tone="yellow">FRESHLY HARVESTED</StatusBadge><h2>Fresh from nearby farms</h2><p>Directly sourced produce, fair prices, zero middlemen.</p><button onClick={() => setCategory('Vegetables')}>Shop fresh <ArrowRight size={17} /></button></div>
                <div className="hero-art"><img src="/products/hero.jpg" alt="Fresh vegetables" /></div>
              </section>
              <section className="section">
                <div className="section-head"><div><span className="eyebrow">Quick browse</span><h2>Shop by category</h2></div><button onClick={() => setActive('Categories')}>View all <ChevronRight size={16} /></button></div>
                <div className="category-strip">{['All', ...categories.map(c => c.name)].map((name, i) => <button key={name} className={category === name ? 'active' : ''} onClick={() => setCategory(name)}>{i === 0 ? <Leaf size={18} /> : React.createElement(categories[i - 1].icon, { size: 18 })}<span>{name}</span></button>)}</div>
              </section>
              <section className="section">
                <div className="section-head"><div><span className="eyebrow">Picked near you</span><h2>{category === 'All' ? 'Fresh produce' : category}</h2></div><button onClick={() => setActive('Categories')}>See more <ChevronRight size={16} /></button></div>
                {filtered.length ? <div className="product-grid">{filtered.map(product => <ProductCard key={product.id} product={product} onAdd={addToCart} onOpen={setSelected} />)}</div> : <EmptyState title="No products found" text="Try another search or category." />}
              </section>
              <section className="trust-strip"><div><ShieldCheck /><span><strong>Verified farmers</strong><small>Identity & farm checked</small></span></div><div><Truck /><span><strong>Fast delivery</strong><small>At your doorstep</small></span></div><div><CircleDollarSign /><span><strong>Fair prices</strong><small>Farmer-first pricing</small></span></div></section>
            </>
          )}
        </main>
      </div>
      {cartOpen && <CartDrawer cart={cart} setCart={setCart} subtotal={subtotal} onClose={() => setCartOpen(false)} onCheckout={() => { setCartOpen(false); setCheckout(true); }} />}
      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} onAdd={addToCart} />}
      {checkout && <CheckoutModal cart={cart} subtotal={subtotal} onClose={() => setCheckout(false)} onComplete={placeOrder} />}
      {toast && <div className="toast"><CheckCircle2 size={18} />{toast}</div>}
    </div>
  );
}

function CustomerShell({ setRole, active, setActive, cartCount, onCart, children, user, onLogout }) {
  return <div className="customer-app"><Header setRole={setRole} cartCount={cartCount} onCart={onCart} user={user} onLogout={onLogout} onProfile={() => setActive('Profile')} /><div className="customer-content"><aside className="customer-nav"><Logo compact /><nav>{[['Home', Home], ['Categories', LayoutGrid], ['Orders', ClipboardList], ['Wishlist', Heart], ['Profile', User]].map(([name, Icon]) => <button key={name} className={active === name ? 'active' : ''} onClick={() => setActive(name)}><Icon size={20} /><span>{name}</span></button>)}</nav></aside><main className="market-main secondary-page">{children}</main></div></div>;
}

function ProductCard({ product, onAdd, onOpen }) {
  const [liked, setLiked] = useState(false);
  const toggleWishlist = async () => {
    const next = !liked;
    setLiked(next);
    await fetch(`/api/wishlist/${product.id}`, { method: next ? 'POST' : 'DELETE' });
  };
  return <article className="product-card"><button className="product-image" onClick={() => onOpen(product)}><img src={product.image} alt={product.name} /><span className="harvest"><Clock3 size={13} /> {product.harvest}</span></button><button className={`heart ${liked ? 'liked' : ''}`} onClick={toggleWishlist} aria-label="Wishlist"><Heart size={17} fill={liked ? 'currentColor' : 'none'} /></button><div className="product-info"><div className="product-meta"><span>{product.category}</span><span><Star size={13} fill="currentColor" /> {product.rating}</span></div><button className="product-name" onClick={() => onOpen(product)}>{product.name}</button><p>{product.farmer} · {product.distance} km away</p><div className="product-bottom"><div><strong>₹{product.price}</strong><span> / {product.unit}</span></div><button onClick={() => onAdd(product)} aria-label={`Add ${product.name}`}><Plus size={18} /></button></div></div></article>;
}

function CartDrawer({ cart, setCart, subtotal, onClose, onCheckout }) {
  const changeCount = (id, delta) => setCart(prev => prev.map(item => item.id === id ? { ...item, count: Math.max(1, item.count + delta) } : item));
  return <div className="overlay" onMouseDown={onClose}><aside className="cart-drawer" onMouseDown={e => e.stopPropagation()}><div className="drawer-head"><div><span className="eyebrow">Your basket</span><h2>Shopping cart</h2></div><button onClick={onClose}><X /></button></div>{cart.length ? <><div className="cart-items">{cart.map(item => <div className="cart-item" key={item.id}><img src={item.image} alt="" /><div><strong>{item.name}</strong><p>₹{item.price} / {item.unit}</p><div className="qty"><button onClick={() => changeCount(item.id, -1)}><Minus size={14} /></button><span>{item.count}</span><button onClick={() => changeCount(item.id, 1)}><Plus size={14} /></button></div></div><button className="remove" onClick={() => setCart(prev => prev.filter(x => x.id !== item.id))}><Trash2 size={16} /></button></div>)}</div><div className="price-summary"><div><span>Subtotal</span><strong>₹{subtotal}</strong></div><div><span>Delivery fee</span><strong>₹40</strong></div><div><span>Platform fee</span><strong>₹12</strong></div><div className="total"><span>Total</span><strong>₹{subtotal + 52}</strong></div></div><button className="checkout-btn" onClick={onCheckout}>Proceed to checkout <ArrowRight size={18} /></button></> : <EmptyState title="Your cart is empty" text="Add fresh produce to get started." />}</aside></div>;
}

function ProductModal({ product, onClose, onAdd }) {
  const [qty, setQty] = useState(1);
  return <div className="overlay modal-overlay" onMouseDown={onClose}><div className="product-modal" onMouseDown={e => e.stopPropagation()}><button className="modal-close" onClick={onClose}><X /></button><div className="modal-image"><img src={product.image} alt={product.name} /><span className="quality"><Leaf size={14} /> {product.quality}</span></div><div className="modal-info"><span className="eyebrow">{product.category}</span><h2>{product.name}</h2><div className="rating-row"><Star size={16} fill="currentColor" /><strong>{product.rating}</strong><span>Verified harvest</span></div><p>Freshly harvested {product.harvest.toLowerCase()} from {product.farmer}. Carefully packed and available for same-day delivery.</p><div className="farmer-inline"><div className="farmer-avatar">{product.farmer.charAt(0)}</div><div><strong>{product.farmer}</strong><span><ShieldCheck size={13} /> Verified farmer · {product.distance} km</span></div></div><div className="modal-buy"><div><strong>₹{product.price}</strong><span> / {product.unit}</span></div><div className="qty"><button onClick={() => setQty(Math.max(1, qty - 1))}><Minus /></button><span>{qty}</span><button onClick={() => setQty(qty + 1)}><Plus /></button></div></div><button className="checkout-btn" onClick={() => { for(let i=0;i<qty;i++) onAdd(product); onClose(); }}><ShoppingBag size={18} /> Add to cart</button></div></div></div>;
}

function CheckoutModal({ cart, subtotal, onClose, onComplete }) {
  const [payment, setPayment] = useState('UPI');
  return <div className="overlay modal-overlay" onMouseDown={onClose}><div className="checkout-modal" onMouseDown={e => e.stopPropagation()}><div className="drawer-head"><div><span className="eyebrow">Secure checkout</span><h2>Complete your order</h2></div><button onClick={onClose}><X /></button></div><div className="checkout-grid"><div><h3>Delivery address</h3><div className="address-card selected"><MapPin /><div><strong>Home</strong><p>42, 12th Main, Indiranagar, Lucknow 226010</p></div><CheckCircle2 /></div><h3>Payment method</h3>{['UPI', 'Credit / Debit Card', 'Cash on Delivery'].map(method => <button key={method} className={`payment-option ${payment === method ? 'selected' : ''}`} onClick={() => setPayment(method)}><span className="radio" />{method}{method === 'UPI' && <small>Recommended</small>}</button>)}</div><div className="checkout-summary"><h3>Order summary</h3>{cart.map(item => <div className="summary-line" key={item.id}><span>{item.name} × {item.count}</span><strong>₹{item.price * item.count}</strong></div>)}<div className="price-summary"><div><span>Subtotal</span><strong>₹{subtotal}</strong></div><div><span>Delivery</span><strong>₹40</strong></div><div><span>Service fee</span><strong>₹12</strong></div><div className="total"><span>Total</span><strong>₹{subtotal + 52}</strong></div></div>  <button className="checkout-btn" onClick={() => onComplete(payment)}>Place order <ArrowRight size={18} /></button></div></div></div></div>;
}

function OrdersScreen() {
  const [tab, setTab] = useState('Active');
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    fetch('/api/orders').then(r => r.ok ? r.json() : []).then(setOrders).catch(() => setOrders([]));
  }, []);
  const visible = orders.filter(order => {
    if (tab === 'Completed') return order.orderStatus === 'DELIVERED';
    if (tab === 'Cancelled') return ['CANCELLED', 'REFUNDED'].includes(order.orderStatus);
    return !['DELIVERED', 'CANCELLED', 'REFUNDED'].includes(order.orderStatus);
  });
  return <section className="screen-section"><div className="screen-heading"><div><span className="eyebrow">Track purchases</span><h1>My orders</h1></div></div><div className="tabs">{['Active','Completed','Cancelled'].map(t => <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>{visible.length ? <div className="orders-list">{visible.map(order => <article className="order-card" key={order.id}><div className="order-head"><div><small>ORDER</small><strong>#{order.orderNumber}</strong></div><StatusBadge tone={order.orderStatus === 'OUT_FOR_DELIVERY' ? 'blue' : 'yellow'}>{order.orderStatus.replaceAll('_',' ').toLowerCase()}</StatusBadge></div><div className="order-products"><img src="/assets/logo.png" alt="" /><div><strong>Marketplace order</strong><p>{order.customerName} · {order.createdAt}</p></div><strong>₹{order.totalAmount}</strong></div><div className="tracking-mini"><div className={['PLACED','ACCEPTED','PREPARING','READY','PICKED_UP','OUT_FOR_DELIVERY','DELIVERED'].includes(order.orderStatus)?'done':''}><CheckCircle2 />Placed</div><div className={['PREPARING','READY','PICKED_UP','OUT_FOR_DELIVERY','DELIVERED'].includes(order.orderStatus)?'done':''}><CheckCircle2 />Preparing</div><div className={['PICKED_UP','OUT_FOR_DELIVERY','DELIVERED'].includes(order.orderStatus)?'active':''}><Truck />On the way</div><div className={order.orderStatus === 'DELIVERED'?'done':''}><Package />Delivered</div></div><button className="outline-btn">Track order <ArrowRight size={16} /></button></article>)}</div> : <EmptyState title={`No ${tab.toLowerCase()} orders`} text={tab === 'Cancelled' ? 'Cancelled orders will appear here.' : 'Your order history will appear here.'} />}</section>;
}

function WishlistScreen({ addToCart }) {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    fetch('/api/wishlist').then(r => r.ok ? r.json() : []).then(setItems).catch(() => setItems([]));
  }, []);
  return <section className="screen-section"><div className="screen-heading"><div><span className="eyebrow">Saved for later</span><h1>My wishlist</h1></div></div>{items.length ? <div className="product-grid">{items.map(p => <ProductCard key={p.id} product={p} onAdd={addToCart} onOpen={setSelected} />)}</div> : <EmptyState title="No saved products" text="Tap the heart on a product to save it here." />}{selected && <ProductModal product={selected} onClose={() => setSelected(null)} onAdd={addToCart} />}</section>;
}

function ProfileScreen({ user, onUserUpdated, onLogout }) {
  const initials = String(user?.name || 'User').split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase();
  const [section, setSection] = useState('Personal information');
  const [fullName, setFullName] = useState(user?.name || '');
  const [addresses, setAddresses] = useState([]);
  const [label, setLabel] = useState('Home');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [language, setLanguage] = useState(() => localStorage.getItem('apnadaam_language') || 'English');
  const [payment, setPayment] = useState(() => localStorage.getItem('apnadaam_payment') || 'UPI');
  const [notifications, setNotifications] = useState(() => JSON.parse(localStorage.getItem('apnadaam_notifications') || '{"orders":true,"offers":true,"updates":true}'));

  useEffect(() => {
    if (section !== 'Saved addresses') return;
    fetch('/api/addresses', { headers: apiHeaders(false) })
      .then(response => readApiResponse(response, 'Unable to load saved addresses.'))
      .then(setAddresses)
      .catch(error => setMessage(error.message));
  }, [section]);

  const savePersonalInfo = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const response = await fetch('/api/auth/profile', { method: 'PATCH', headers: apiHeaders(), body: JSON.stringify({ fullName }) });
      const updated = await readApiResponse(response, 'Unable to update your profile.');
      onUserUpdated?.(updated);
      setMessage('Profile updated successfully.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  const addAddress = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const response = await fetch('/api/addresses', { method: 'POST', headers: apiHeaders(), body: JSON.stringify({ label, address }) });
      await readApiResponse(response, 'Unable to save this address.');
      setAddress('');
      const list = await fetch('/api/addresses', { headers: apiHeaders(false) });
      setAddresses(await readApiResponse(list, 'Unable to refresh saved addresses.'));
      setMessage('Address saved.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  const addressAction = async (id, action) => {
    try {
      const response = await fetch(`/api/addresses/${id}${action === 'default' ? '/default' : ''}`, {
        method: action === 'default' ? 'PATCH' : 'DELETE', headers: apiHeaders(false),
      });
      await readApiResponse(response, 'Unable to update this address.');
      const list = await fetch('/api/addresses', { headers: apiHeaders(false) });
      setAddresses(await readApiResponse(list, 'Unable to refresh saved addresses.'));
    } catch (error) {
      setMessage(error.message);
    }
  };

  const items = [
    ['Personal information', User], ['Saved addresses', MapPin], ['Payment preference', Wallet],
    ['Language & region', Settings], ['Notifications', Bell], ['Privacy policy', ShieldCheck], ['Terms & conditions', FileText],
  ];

  return <section className="screen-section"><div className="screen-heading"><div><span className="eyebrow">Account</span><h1>Profile & settings</h1></div><button className="outline-btn profile-signout" onClick={onLogout}><LogOut size={17} /> Sign out</button></div><div className="profile-layout"><div className="profile-card"><div className="avatar large">{initials}</div><h2>{user?.name || 'Account user'}</h2><p>{user?.email || (user?.mobileNumber ? `+91 ${user.mobileNumber}` : 'Contact not provided')}</p><StatusBadge>{String(user?.role || 'CUSTOMER').replaceAll('_',' ').toLowerCase()}</StatusBadge></div><div className="settings-card">{items.map(([item, Icon])=><button key={item} className={section===item?'selected':''} onClick={()=>{setSection(item);setMessage('');}}><Icon size={19}/><span>{item}</span><ChevronRight/></button>)}</div></div><section className="profile-detail panel"><div className="panel-head"><div><span className="eyebrow">Account settings</span><h2>{section}</h2></div></div>
    {section==='Personal information'&&<form className="profile-form" onSubmit={savePersonalInfo}><label>Full name<input value={fullName} onChange={event=>setFullName(event.target.value)} required minLength={2}/></label><label>Email address<input value={user?.email||''} readOnly/><small>Email changes require verification.</small></label><label>Mobile number<input value={user?.mobileNumber?`+91 ${user.mobileNumber}`:'Not added'} readOnly/></label><button className="primary-action" disabled={saving}>{saving?'Saving...':'Save changes'}</button></form>}
    {section==='Saved addresses'&&<><form className="profile-form address-form" onSubmit={addAddress}><label>Label<select value={label} onChange={event=>setLabel(event.target.value)}><option>Home</option><option>Work</option><option>Other</option></select></label><label>Full address<textarea value={address} onChange={event=>setAddress(event.target.value)} placeholder="House, street, city, state and PIN code" required/></label><button className="primary-action" disabled={saving}><Plus size={16}/> Add address</button></form><div className="saved-address-list">{addresses.map(item=><article key={item.id}><MapPin size={18}/><div><strong>{item.label} {item.is_default?<StatusBadge>Default</StatusBadge>:null}</strong><p>{item.address}</p></div><div>{!item.is_default&&<button className="text-button" onClick={()=>addressAction(item.id,'default')}>Set default</button>}<button className="text-button danger-text" onClick={()=>addressAction(item.id,'delete')}>Remove</button></div></article>)}{!addresses.length&&<p className="muted-copy">No saved addresses yet. Add one above.</p>}</div></>}
    {section==='Payment preference'&&<div className="settings-choice"><p>Choose your preferred checkout payment option.</p>{['UPI','Credit / Debit Card','Cash on Delivery'].map(option=><button key={option} className={payment===option?'active':''} onClick={()=>{setPayment(option);localStorage.setItem('apnadaam_payment',option);}}>{option}{payment===option&&<CheckCircle2 size={17}/>}</button>)}</div>}
    {section==='Language & region'&&<div className="profile-form"><label>App language<select value={language} onChange={event=>{setLanguage(event.target.value);localStorage.setItem('apnadaam_language',event.target.value);}}><option>English</option><option>हिन्दी</option></select></label><label>Country / region<input value="India" readOnly/></label><p className="muted-copy">Your choice is saved on this device.</p></div>}
    {section==='Notifications'&&<div className="settings-choice">{[['orders','Order updates'],['offers','Offers and recommendations'],['updates','Account and security updates']].map(([key,title])=><label className="toggle-row" key={key}><span>{title}</span><input type="checkbox" checked={Boolean(notifications[key])} onChange={event=>{const next={...notifications,[key]:event.target.checked};setNotifications(next);localStorage.setItem('apnadaam_notifications',JSON.stringify(next));}}/></label>)}</div>}
    {section==='Privacy policy'&&<div className="legal-copy"><p>ApnaDaam uses your account details to provide marketplace, order, and delivery features. We do not display your contact details publicly. Saved addresses and preferences are used to support your account experience.</p><p>For privacy questions, contact support@apnadaam.in.</p></div>}
    {section==='Terms & conditions'&&<div className="legal-copy"><p>Use ApnaDaam to place genuine orders and provide accurate account information. Product availability, prices, and delivery timing are confirmed by the seller before fulfilment.</p><p>For help with an order, contact support@apnadaam.in.</p></div>}
    {message&&<p className="profile-message" role="status">{message}</p>}</section></section>;
}

function EmptyState({ title, text }) {
  return <div className="empty-state"><div><Package /></div><h3>{title}</h3><p>{text}</p></div>;
}

function PortalHeader({ title, subtitle, user, onLogout, onProfile, onSearch }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const initials = String(user?.name || 'Farmer').split(' ').map(part=>part[0]).join('').slice(0,2).toUpperCase();
  return <header className="portal-header"><div><span className="portal-title">{title}</span>{subtitle && <small>{subtitle}</small>}</div><div className="header-actions"><button className="icon-btn" aria-label="Search" onClick={onSearch}><Search size={19} /></button><div className="header-popover-wrap"><button className="icon-btn" aria-label="Notifications" onClick={()=>setNotificationsOpen(!notificationsOpen)}><Bell size={19} /><span className="notify-dot" /></button>{notificationsOpen&&<div className="header-popover"><strong>Notifications</strong><p>You’re all caught up.</p></div>}</div><div className="header-popover-wrap"><button className="portal-profile" onClick={()=>setAccountOpen(!accountOpen)} aria-expanded={accountOpen}><div className="avatar">{initials}</div><div><strong>{user?.name||'Account'}</strong><small>{user?.email||user?.mobileNumber||'Farmer account'}</small></div><ChevronDown size={15} /></button>{accountOpen&&<div className="header-popover account-popover"><strong>{user?.name||'Account'}</strong><button onClick={()=>{setAccountOpen(false);onProfile?.();}}><User size={16}/> Profile & settings</button><button onClick={()=>{setAccountOpen(false);onLogout?.();}}><LogOut size={16}/> Sign out</button></div>}</div></div></header>;
}

function FarmerApp({ setRole }) {
  const [active, setActive] = useState('Overview');
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast] = useState('');
  const nav = [['Overview',Home],['My products',Package],['Orders',ClipboardList],['Earnings',Wallet],['Profile',User]];
  return <div className="portal farmer-portal"><aside className="portal-sidebar"><Logo /><nav>{nav.map(([name,Icon]) => <button key={name} className={active===name?'active':''} onClick={()=>setActive(name)}><Icon/><span>{name}</span>{name==='Orders'&&<b>3</b>}</button>)}</nav><button className="support-link"><Headphones/> Support</button></aside><main className="portal-main"><PortalHeader setRole={setRole} title={active==='Overview'?'Namaste, Ramesh':'Farmer workspace'} subtitle="Sharma Green Farms" /><div className="portal-content">{active==='Overview'&&<><div className="welcome-banner"><div><span className="eyebrow">TODAY'S FARM SUMMARY</span><h1>Good morning, Ramesh</h1><p>Orders are moving well. You have 3 new orders to review.</p></div><button onClick={()=>setShowAdd(true)}><Plus/> Add product</button></div><div className="kpi-grid"><Kpi icon={IndianRupee} label="Total sales" value="₹84,560" trend="+12.8%" /><Kpi icon={ClipboardList} label="New orders" value="3" trend="Today" /><Kpi icon={Package} label="Active listings" value="18" trend="4 low stock" /><Kpi icon={Wallet} label="Pending payout" value="₹12,480" trend="Next payout Thu" /></div><div className="farmer-grid"><section className="panel"><div className="panel-head"><div><span className="eyebrow">Needs attention</span><h2>Recent orders</h2></div><button onClick={()=>setActive('Orders')}>View all</button></div><OrderRow name="Ananya Kapoor" id="#AD-20481" items="Tomatoes, Spinach" amount="₹284" tone="blue" status="New" /><OrderRow name="Metro Fresh Hotel" id="#AD-20479" items="Potatoes · 40 kg" amount="₹2,080" tone="yellow" status="Preparing" /><OrderRow name="Priya Sharma" id="#AD-20476" items="Mangoes · 5 kg" amount="₹900" tone="green" status="Ready" /></section><section className="panel"><div className="panel-head"><div><span className="eyebrow">Stock status</span><h2>Low inventory</h2></div></div>  {[].map(p=><div className="stock-row" key={p.id}><img src={p.image}/><div><strong>{p.name}</strong><p>{p.qty} {p.unit} left</p></div><button onClick={()=>setToast('Stock updated')}>Update</button></div>)}</section></div></>}{active==='My products'&&<FarmerProducts onAdd={()=>setShowAdd(true)} />}{active==='Orders'&&<FarmerOrders />}{active==='Earnings'&&<FarmerEarnings />}{active==='Profile'&&<FarmerProfile />}</div>  </main>{showAdd&&<AddProductModal onClose={()=>setShowAdd(false)} onSave={async()=>{try{const response=await fetch('/api/products',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'Fresh Lady Finger',category:'Vegetables',price:45,unit:'kg',quantity:40,farmerName:'Ramesh Farms'})});if(!response.ok)throw new Error('Unable to publish product');setShowAdd(false);setToast('Product published successfully');setTimeout(()=>setToast(''),2200)}catch(error){setToast(error.message);setTimeout(()=>setToast(''),2200)}}} />}{toast&&<div className="toast"><CheckCircle2/> {toast}</div>}</div>;
}

function FarmerWorkspace({ user, onUserUpdated, onLogout }) {
  const [active, setActive] = useState('Overview');
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  const loadProducts = async () => {
    const response = await fetch(`/api/products?farmer=${encodeURIComponent(user?.name || '')}`);
    setProducts(await readApiResponse(response, 'Unable to load your products.'));
  };

  useEffect(() => {
    loadProducts().catch(error => setToast(error.message));
  }, [user?.name]);

  const saveProduct = async (form) => {
    setSaving(true);
    try {
      let image = form.image || '/assets/logo.png';
      if (form.imageFile) {
        const upload = new FormData();
        upload.append('image', form.imageFile);
        const uploadResponse = await fetch('/api/uploads/images', { method: 'POST', headers: apiHeaders(false), body: upload });
        const uploaded = await readApiResponse(uploadResponse, 'Unable to upload the product photo.');
        image = uploaded.url;
      }
      const payload = {
        name: form.name.trim(), category: form.category, description: form.description.trim(),
        price: Number(form.price), unit: form.unit, quantity: Number(form.quantity),
        farmerName: user?.name || 'Local farmer', image,
      };
      const response = await fetch(editing ? `/api/products/${editing.id}` : '/api/products', {
        method: editing ? 'PATCH' : 'POST', headers: apiHeaders(), body: JSON.stringify(payload),
      });
      await readApiResponse(response, editing ? 'Unable to update this product.' : 'Unable to publish this product.');
      await loadProducts();
      setShowForm(false);
      setEditing(null);
      setActive('My products');
      setToast(editing ? 'Product updated.' : 'Product published.');
      window.setTimeout(() => setToast(''), 2400);
    } finally {
      setSaving(false);
    }
  };

  const openNewProduct = () => { setEditing(null); setShowForm(true); };
  const openProductEdit = (product) => { setEditing(product); setShowForm(true); };
  const nav = [['Overview',Home],['My products',Package],['Orders',ClipboardList],['Earnings',Wallet],['Profile',User]];
  return <div className="portal farmer-portal"><aside className="portal-sidebar"><Logo/><nav>{nav.map(([name,Icon])=><button key={name} className={active===name?'active':''} onClick={()=>setActive(name)}><Icon/><span>{name}</span></button>)}</nav><button className="support-link" onClick={()=>{window.location.href='mailto:support@apnadaam.in?subject=ApnaDaam%20farmer%20support';}}><Headphones/> Support</button></aside><main className="portal-main"><PortalHeader title={active==='Overview'?`Namaste, ${user?.name?.split(' ')[0] || 'Farmer'}`:'Farmer workspace'} subtitle="Manage your farm and listings" user={user} onLogout={onLogout} onProfile={()=>setActive('Profile')} onSearch={()=>setActive('My products')}/><div className="portal-content">
    {active==='Overview'&&<><div className="welcome-banner"><div><span className="eyebrow">FARMER WORKSPACE</span><h1>Welcome, {user?.name || 'Farmer'}</h1><p>Manage your listings and keep your product availability up to date.</p></div><button onClick={openNewProduct}><Plus/> Add product</button></div><div className="kpi-grid"><Kpi icon={Package} label="Your listings" value={String(products.length)} trend="Open My products to manage"/><Kpi icon={Leaf} label="In stock" value={String(products.filter(product=>product.qty>0).length)} trend="Currently available"/><Kpi icon={ClipboardList} label="Orders" value="View orders" trend="Marketplace updates"/><Kpi icon={User} label="Account" value={user?.name || 'Farmer'} trend="Profile settings"/></div><section className="panel farmer-shortcuts"><div className="panel-head"><div><span className="eyebrow">Quick actions</span><h2>What would you like to do?</h2></div></div><button className="outline-btn" onClick={()=>setActive('My products')}><Package/> Manage my products</button><button className="outline-btn" onClick={()=>setActive('Orders')}><ClipboardList/> Review orders</button><button className="outline-btn" onClick={()=>setActive('Profile')}><Settings/> Edit profile</button></section></>}
    {active==='My products'&&<ProductInventory products={products} onAdd={openNewProduct} onEdit={openProductEdit} onReload={()=>loadProducts().catch(error=>setToast(error.message))}/>}
    {active==='Orders'&&<FarmerOrders/>}
    {active==='Earnings'&&<FarmerEarnings/>}
    {active==='Profile'&&<ProfileScreen user={user} onUserUpdated={onUserUpdated} onLogout={onLogout}/>}
  </div></main>{showForm&&<ProductFormModal product={editing} saving={saving} onClose={()=>{setShowForm(false);setEditing(null);}} onSave={saveProduct}/ >}{toast&&<div className="toast" role="status"><CheckCircle2/> {toast}</div>}</div>;
}

function ProductInventory({ products, onAdd, onEdit, onReload }) {
  const [query, setQuery] = useState('');
  const visible = products.filter(product => product.name.toLowerCase().includes(query.toLowerCase().trim()));
  return <><div className="screen-heading"><div><span className="eyebrow">Inventory</span><h1>My products</h1></div><button className="primary-action" onClick={onAdd}><Plus/> Add product</button></div><div className="data-toolbar"><div className="search-wrap small"><Search/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search your products"/></div><button className="outline-btn" onClick={onReload}><Settings/> Refresh</button></div>{visible.length?<div className="farmer-product-grid">{visible.map(product=><article className="farmer-product" key={product.id}><img src={product.image||'/assets/logo.png'} alt={product.name}/><div><div className="product-meta"><StatusBadge>{product.qty>0?'Active':'Out of stock'}</StatusBadge><span>{product.category}</span></div><h3>{product.name}</h3><p>₹{product.price} / {product.unit}</p><div className="stock-bar"><span style={{width:`${Math.min(Number(product.qty),100)}%`}}/></div><small>{product.qty} {product.unit} available</small><div className="farmer-product-actions"><button onClick={()=>onEdit(product)}>Edit listing</button><button onClick={()=>onEdit(product)}>Update stock</button></div></div></article>)}</div>:<EmptyState title={query?'No matching products':'No product listings'} text={query?'Try a different product name.':'Add your first product and include a photo so buyers can find it.'}/>}</>;
}

function ProductFormModal({ product, saving, onClose, onSave }) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(product?.name || '');
  const [category, setCategory] = useState(product?.category || 'Vegetables');
  const [description, setDescription] = useState(product?.description || '');
  const [price, setPrice] = useState(product?.price ?? '');
  const [unit, setUnit] = useState(product?.unit || 'kg');
  const [quantity, setQuantity] = useState(product?.qty ?? '');
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(product?.image || '');
  const [error, setError] = useState('');

  const selectImage = event => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg','image/png','image/webp'].includes(file.type)) { setError('Choose a JPG, PNG, or WebP image.'); return; }
    if (file.size > 5 * 1024 * 1024) { setError('Images must be 5 MB or smaller.'); return; }
    setError('');
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const publish = async () => {
    setError('');
    try {
      await onSave({ name, category, description, price, unit, quantity, image: product?.image, imageFile });
    } catch (saveError) {
      setError(saveError.message);
    }
  };

  return <div className="overlay modal-overlay" onMouseDown={onClose}><section className="add-modal product-form-modal" role="dialog" aria-modal="true" aria-labelledby="product-form-title" onMouseDown={event=>event.stopPropagation()}><div className="drawer-head"><div><span className="eyebrow">{product?'Update listing':'New listing'}</span><h2 id="product-form-title">{product?'Edit product':'Add product'}</h2></div><button onClick={onClose} aria-label="Close"><X/></button></div><div className="form-steps"><button className={step===1?'active':''} onClick={()=>setStep(1)}>1. Details</button><button className={step===2?'active':''} onClick={()=>setStep(2)}>2. Price & stock</button><button className={step===3?'active':''} onClick={()=>setStep(3)}>3. Photos</button></div>
    {step===1&&<div className="form-grid"><label>Product name<input value={name} onChange={event=>setName(event.target.value)} placeholder="e.g. Fresh tomatoes" required/></label><label>Category<select value={category} onChange={event=>setCategory(event.target.value)}>{categories.map(item=><option key={item.name}>{item.name}</option>)}</select></label><label className="full">Description<textarea value={description} onChange={event=>setDescription(event.target.value)} placeholder="Describe freshness, harvest, and quality"/></label></div>}
    {step===2&&<div className="form-grid"><label>Selling price<input type="number" min="0.01" step="0.01" value={price} onChange={event=>setPrice(event.target.value)} placeholder="0.00" required/></label><label>Unit<select value={unit} onChange={event=>setUnit(event.target.value)}><option value="kg">Per kg</option><option value="bunch">Per bunch</option><option value="piece">Per piece</option><option value="litre">Per litre</option><option value="quintal">Per quintal</option></select></label><label>Available quantity<input type="number" min="0" step="0.1" value={quantity} onChange={event=>setQuantity(event.target.value)} placeholder="0" required/></label></div>}
    {step===3&&<div className="upload-zone">{preview?<img className="upload-preview" src={preview} alt="Selected product"/>:<Upload/>}<strong>{preview?'Product photo selected':'Add product photos'}</strong><p>JPG, PNG, or WebP · maximum 5 MB</p><label className="upload-button">{preview?'Choose another photo':'Choose photo'}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={selectImage}/></label></div>}
    {error&&<p className="form-error" role="alert">{error}</p>}<div className="form-actions">{step>1&&<button className="outline-btn" onClick={()=>setStep(step-1)}>Back</button>}{step<3?<button className="checkout-btn" onClick={()=>{if(step===1&&!name.trim()){setError('Enter a product name first.');return;}if(step===2&&(!Number(price)||Number(price)<=0||quantity===''||Number(quantity)<0)){setError('Enter a valid price and available quantity.');return;}setError('');setStep(step+1);}}>Continue<ArrowRight/></button>:<button className="checkout-btn" disabled={saving} onClick={publish}>{saving?'Saving...':product?'Save changes':'Publish product'}<ArrowRight/></button>}</div></section></div>;
}

function BusinessWorkspace({ user, onLogout, onProfile }) {
  const [active,setActive]=useState('Dashboard');
  const [cart,setCart]=useState([]);
  const add=product=>setCart(previous=>{const found=previous.find(item=>item.id===product.id);return found?previous.map(item=>item.id===product.id?{...item,count:item.count+1}:item):[...previous,{...product,count:1}];});
  const change=(id,delta)=>setCart(previous=>previous.map(item=>item.id===id?{...item,count:Math.max(1,item.count+delta)}:item));
  const remove=id=>setCart(previous=>previous.filter(item=>item.id!==id));
  const nav=[['Dashboard',LayoutGrid],['Marketplace',Store],['Bulk orders',ShoppingBag],['Suppliers',Users],['Order history',ClipboardList],['Invoices',FileText],['Profile',User]];
  return <div className="portal business-portal"><aside className="portal-sidebar"><Logo/><nav>{nav.map(([name,Icon])=><button key={name} className={active===name?'active':''} onClick={()=>setActive(name)}><Icon/><span>{name}</span></button>)}</nav><button className="support-link" onClick={()=>{window.location.href='mailto:support@apnadaam.in?subject=ApnaDaam%20business%20support';}}><Headphones/> Support</button></aside><main className="portal-main"><PortalHeader title={active==='Dashboard'?'Business overview':active} subtitle={user?.email||'Business buyer'} user={user} onLogout={onLogout} onProfile={onProfile} onSearch={()=>setActive('Marketplace')}/><div className="portal-content">
    {active==='Dashboard'&&<><div className="welcome-banner business-banner"><div><span className="eyebrow">PROCUREMENT</span><h1>Welcome, {user?.name||'Business buyer'}</h1><p>Find local suppliers and prepare your next bulk requirement.</p></div><button onClick={()=>setActive('Marketplace')}><Store/> Browse marketplace</button></div><div className="kpi-grid"><Kpi icon={ShoppingBag} label="Items in bulk cart" value={String(cart.reduce((sum,item)=>sum+item.count,0))} trend="Review before submitting"/><Kpi icon={Store} label="Marketplace" value="Browse" trend="Local suppliers"/><Kpi icon={User} label="Account" value={user?.name||'Business'} trend="Profile settings"/><Kpi icon={Headphones} label="Support" value="Contact us" trend="We’re here to help"/></div><section className="panel farmer-shortcuts"><div className="panel-head"><div><span className="eyebrow">Quick actions</span><h2>Manage purchasing</h2></div></div><button className="outline-btn" onClick={()=>setActive('Marketplace')}><Search/> Find products</button><button className="outline-btn" onClick={()=>setActive('Bulk orders')}><ShoppingBag/> Review bulk cart ({cart.length})</button><button className="outline-btn" onClick={onProfile}><Settings/> Profile & settings</button></section></>}
    {active==='Marketplace'&&<BusinessMarket add={add}/>}
    {active==='Bulk orders'&&<BusinessBulkOrders user={user} cart={cart} change={change} remove={remove} onShop={()=>setActive('Marketplace')}/>}
    {active==='Profile'&&<ProfileScreen user={user} onLogout={onLogout}/>}
    {['Suppliers','Order history','Invoices'].includes(active)&&<EmptyWorkspace title={active}/>}
  </div></main></div>;
}

function BusinessMarket({add}) {
  const [products,setProducts]=useState([]);
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('All');
  const [distance,setDistance]=useState('10');
  useEffect(()=>{fetch('/api/products').then(response=>readApiResponse(response,'Unable to load marketplace.')).then(setProducts).catch(()=>setProducts([]))},[]);
  const visible=products.filter(product=>(category==='All'||product.category===category)&&product.name.toLowerCase().includes(query.toLowerCase().trim())&&Number(product.distance||0)<=Number(distance));
  return <><div className="screen-heading"><div><span className="eyebrow">Compare suppliers</span><h1>Bulk marketplace</h1></div></div><div className="data-toolbar"><div className="search-wrap small"><Search/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search produce or suppliers"/></div><label className="filter-select">Category<select value={category} onChange={event=>setCategory(event.target.value)}><option>All</option>{categories.map(item=><option key={item.name}>{item.name}</option>)}</select></label><label className="filter-select">Within<select value={distance} onChange={event=>setDistance(event.target.value)}><option value="5">5 km</option><option value="10">10 km</option><option value="50">50 km</option><option value="10000">Any distance</option></select></label></div>{visible.length?<div className="business-table"><div className="table-header"><span>Product</span><span>Supplier</span><span>Price</span><span>Available</span><span>Rating</span><span></span></div>{visible.map(product=><div className="table-row" key={product.id}><span className="table-product"><img src={product.image||'/assets/logo.png'} alt={product.name}/><strong>{product.name}</strong></span><span>{product.farmer}<small>{product.distance} km away</small></span><strong>₹{product.price}/{product.unit}</strong><span>{product.qty} {product.unit}</span><span className="table-rating"><Star fill="currentColor"/> {product.rating}</span><button className="primary-action" onClick={()=>add(product)}><Plus/> Add</button></div>)}</div>:<EmptyState title="No matching listings" text="Try a different search, category, or distance."/>}</>;
}

function BusinessBulkOrders({user,cart,change,remove,onShop}) {
  const [saving,setSaving]=useState(false);
  const [message,setMessage]=useState('');
  const subtotal=cart.reduce((sum,item)=>sum+item.price*10*item.count,0);
  const submit=async()=>{
    if(!cart.length)return;
    setSaving(true);setMessage('');
    try{
      for(const item of cart){const response=await fetch('/api/bulk-requirements',{method:'POST',headers:apiHeaders(),body:JSON.stringify({businessName:user?.name||'Business buyer',productName:item.name,quantity:item.count*10,unit:item.unit,targetPrice:item.price,deliveryLocation:'Add delivery location in your saved addresses'})});await readApiResponse(response,'Unable to submit this requirement.');}
      setMessage('Your bulk requirements were submitted. Farmers can now respond with offers.');
    }catch(error){setMessage(error.message)}finally{setSaving(false)}
  };
  return <><div className="screen-heading"><div><span className="eyebrow">Procurement</span><h1>Bulk orders</h1></div><button className="outline-btn" onClick={onShop}><Plus/> Add products</button></div>{cart.length?<div className="bulk-layout"><section className="panel"><div className="panel-head"><h2>Current requirement</h2></div>{cart.map(item=><div className="bulk-row" key={item.id}><img src={item.image||'/assets/logo.png'} alt={item.name}/><div><strong>{item.name}</strong><p>{item.farmer}</p></div><div className="qty"><button onClick={()=>change(item.id,-1)} aria-label={`Decrease ${item.name}`}><Minus/></button><span>{item.count*10}</span><button onClick={()=>change(item.id,1)} aria-label={`Increase ${item.name}`}><Plus/></button></div><strong>₹{item.price*10*item.count}</strong><button onClick={()=>remove(item.id)} aria-label={`Remove ${item.name}`}><Trash2/></button></div>)}</section><aside className="checkout-summary"><h3>Order estimate</h3><div className="price-summary"><div><span>Estimated subtotal</span><strong>₹{subtotal}</strong></div><div><span>Delivery</span><strong>Calculated later</strong></div><div className="total"><span>Estimated total</span><strong>₹{subtotal}</strong></div></div><button className="checkout-btn" disabled={saving} onClick={submit}>{saving?'Submitting...':'Submit bulk requirement'}<ArrowRight/></button>{message&&<p className="profile-message" role="status">{message}</p>}</aside></div>:<EmptyState title="No bulk products selected" text="Browse the marketplace and add products to create a requirement."/>}</>;
}

function Kpi({icon:Icon,label,value,trend}){return <article className="kpi"><div className="kpi-icon"><Icon/></div><div><p>{label}</p><strong>{value}</strong><span>{trend}</span></div></article>}
function OrderRow({name,id,items,amount,status,tone}){return <div className="order-row"><div className="buyer-avatar">{name.charAt(0)}</div><div className="order-row-main"><strong>{name}</strong><p>{id} · {items}</p></div><strong>{amount}</strong><StatusBadge tone={tone}>{status}</StatusBadge><button><MoreHorizontal/></button></div>}

function FarmerProducts({onAdd}) {
  const [products,setProducts]=useState([]);
  useEffect(()=>{fetch('/api/products').then(r=>r.ok?r.json():[]).then(setProducts).catch(()=>setProducts([]))},[]);
  return <><div className="screen-heading"><div><span className="eyebrow">Inventory</span><h1>My products</h1></div><button className="primary-action" onClick={onAdd}><Plus/> Add product</button></div>{products.length?<><div className="data-toolbar"><div className="search-wrap small"><Search/><input placeholder="Search your products"/></div><button className="outline-btn"><SlidersHorizontal/> Filters</button></div><div className="farmer-product-grid">{products.map(p=><article className="farmer-product" key={p.id}><img src={p.image||'/assets/logo.png'} alt={p.name}/><div><div className="product-meta"><StatusBadge>{p.qty>20?'Active':'Low stock'}</StatusBadge><button><MoreHorizontal/></button></div><h3>{p.name}</h3><p>₹{p.price} / {p.unit}</p><div className="stock-bar"><span style={{width:`${Math.min(p.qty,100)}%`}}/></div><small>{p.qty} {p.unit} available</small><div className="farmer-product-actions"><button>Edit</button><button>Update stock</button></div></div></article>)}</div></>:<EmptyState title="No product listings" text="Add your first product to start receiving orders."/>}</>;
}

function FarmerOrders(){
  const [tab,setTab]=useState('New');
  const [orders,setOrders]=useState([]);
  const [message,setMessage]=useState('');
  const refresh=()=>fetch('/api/orders').then(response=>readApiResponse(response,'Unable to load orders.')).then(setOrders).catch(error=>setMessage(error.message));
  useEffect(()=>{refresh()},[]);
  const updateOrder=async(order,status)=>{
    setMessage('');
    try{const response=await fetch(`/api/orders/${order.id}/status`,{method:'PATCH',headers:apiHeaders(),body:JSON.stringify({status})});await readApiResponse(response,'Unable to update order status.');await refresh();setMessage(`Order ${order.orderNumber} marked ${status.toLowerCase().replaceAll('_',' ')}.`)}catch(error){setMessage(error.message)}
  };
  const visible=orders.filter(order=>tab==='New'?order.orderStatus==='PLACED':tab==='Accepted'?order.orderStatus==='ACCEPTED':tab==='Preparing'?['PREPARING','READY','PICKED_UP','OUT_FOR_DELIVERY'].includes(order.orderStatus):order.orderStatus==='DELIVERED');
  return <><div className="screen-heading"><div><span className="eyebrow">Fulfilment</span><h1>Orders</h1></div><button className="outline-btn" onClick={refresh}><Settings/> Refresh</button></div><div className="tabs">{['New','Accepted','Preparing','Completed'].map(item=><button key={item} className={tab===item?'active':''} onClick={()=>setTab(item)}>{item}</button>)}</div>{message&&<p className="profile-message" role="status">{message}</p>}{visible.length?<div className="panel order-management">{visible.map(order=><OrderManage key={order.id} order={order} onUpdate={updateOrder}/>)}</div>:<EmptyState title={`No ${tab.toLowerCase()} orders`} text="Orders placed by buyers will appear here."/>}</>;
}
function OrderManage({order,onUpdate}){const canAccept=order.orderStatus==='PLACED';const nextStatus=order.orderStatus==='ACCEPTED'?'PREPARING':order.orderStatus==='PREPARING'?'READY':order.orderStatus==='READY'?'PICKED_UP':order.orderStatus==='PICKED_UP'?'OUT_FOR_DELIVERY':'DELIVERED';return <div className="order-manage"><div className="buyer-avatar">{String(order.customerName||'B').charAt(0)}</div><div><strong>{order.customerName}</strong><p>#{order.orderNumber} · {order.createdAt}</p></div><strong>₹{order.totalAmount}</strong>{canAccept&&<button className="outline-btn" onClick={()=>onUpdate(order,'CANCELLED')}>Reject</button>}<button className="primary-action" onClick={()=>onUpdate(order,canAccept?'ACCEPTED':nextStatus)}>{canAccept?'Accept order':`Mark ${nextStatus.toLowerCase().replaceAll('_',' ')}`}</button></div>}

function FarmerEarnings(){return <><div className="screen-heading"><div><span className="eyebrow">Payments</span><h1>Earnings</h1></div><button className="outline-btn">November <ChevronDown/></button></div><div className="kpi-grid earnings-kpis"><Kpi icon={CircleDollarSign} label="Gross sales" value="₹84,560" trend="This month"/><Kpi icon={IndianRupee} label="Platform charges" value="₹4,228" trend="5% commission"/><Kpi icon={Wallet} label="Net earnings" value="₹80,332" trend="Available"/></div><section className="panel"><div className="panel-head"><h2>Transaction history</h2></div>{[['#AD-20481','22 Nov','Ananya Kapoor','₹284','Completed'],['#AD-20479','21 Nov','Metro Fresh','₹2,080','Pending'],['#AD-20476','21 Nov','Priya Sharma','₹900','Completed']].map(r=><div className="table-row" key={r[0]}>{r.map((v,i)=><span key={i} className={i===3?'earnings-amount':''}>{i===4?<StatusBadge tone={v==='Completed'?'green':'yellow'}>{v}</StatusBadge>:v}</span>)}</div>)}</section></>}

function FarmerProfile(){return <><div className="screen-heading"><div><span className="eyebrow">Account</span><h1>Farm profile</h1></div></div><div className="profile-layout"><div className="profile-card"><div className="farm-mark"><Sprout/></div><h2>Sharma Green Farms</h2><p>Lucknow, Uttar Pradesh</p><StatusBadge><ShieldCheck/> Verified farmer</StatusBadge></div><div className="settings-card">{['Farm information','Identity documents','Bank & payout account','Delivery settings','Notification preferences','Support & disputes'].map((item,i)=><button key={item}>{i<2?<ShieldCheck/>:<Settings/>}<span>{item}</span><ChevronRight/></button>)}</div></div></>}

function AddProductModal({onClose,onSave}) {
  const [step,setStep]=useState(1);
  return <div className="overlay modal-overlay" onMouseDown={onClose}><div className="add-modal" onMouseDown={e=>e.stopPropagation()}><div className="drawer-head"><div><span className="eyebrow">New listing</span><h2>Add product</h2></div><button onClick={onClose}><X/></button></div><div className="form-steps"><span className={step>=1?'active':''}>1. Details</span><span className={step>=2?'active':''}>2. Price & stock</span><span className={step>=3?'active':''}>3. Photos</span></div>{step===1?<div className="form-grid"><label>Product name<input defaultValue="Fresh Lady Finger"/></label><label>Category<select><option>Vegetables</option><option>Fruits</option><option>Grains</option></select></label><label className="full">Description<textarea defaultValue="Fresh, tender lady finger harvested this morning."/></label></div>:step===2?<div className="form-grid"><label>Selling price<input type="number" defaultValue="45"/></label><label>Unit<select><option>Per kg</option><option>Per bunch</option><option>Per piece</option></select></label><label>Available quantity<input type="number" defaultValue="40"/></label><label>Minimum order<input type="number" defaultValue="1"/></label></div>:<div className="upload-zone"><Upload/><strong>Add product photos</strong><p>PNG or JPG, at least 800 × 800 px</p><button>Choose files</button></div>}<div className="form-actions">{step>1&&<button className="outline-btn" onClick={()=>setStep(step-1)}>Back</button>}<button className="checkout-btn" onClick={()=>step<3?setStep(step+1):onSave()}>{step<3?'Continue':'Publish product'}<ArrowRight/></button></div></div></div>;
}

function BusinessApp({ setRole }) {
  const [active,setActive]=useState('Dashboard');
  const [cart,setCart]=useState([]);
  const nav=[['Dashboard',LayoutGrid],['Marketplace',Store],['Bulk orders',ShoppingBag],['Suppliers',Users],['Order history',ClipboardList],['Invoices',FileText],['Team members',User],['Reports',BarChart3]];
  const add=(p)=>setCart(prev=>[...prev,p]);
  return <div className="portal business-portal"><aside className="portal-sidebar"><Logo/><nav>{nav.map(([name,Icon])=><button key={name} className={active===name?'active':''} onClick={()=>setActive(name)}><Icon/><span>{name}</span></button>)}</nav><button className="support-link"><Settings/> Account settings</button></aside><main className="portal-main"><header className="portal-header"><div><span className="portal-title">{active==='Dashboard'?'Business overview':active}</span></div><div className="header-actions"><button className="icon-btn"><Bell/><span className="notify-dot"/></button><button className="cart-btn" onClick={()=>setActive('Bulk orders')}><ShoppingBag/><span>{cart.length}</span></button><button className="portal-profile"><div className="avatar">MV</div><div><strong>Metro Fresh</strong><small>Hotel & restaurant</small></div><ChevronDown/></button></div></header><div className="portal-content">{active==='Dashboard'&&<><div className="welcome-banner business-banner"><div><span className="eyebrow">PROCUREMENT OVERVIEW</span><h1>Good morning, Metro Fresh</h1><p>Prepare your weekly order and compare nearby suppliers.</p></div><button onClick={()=>setActive('Marketplace')}><Store/> Browse marketplace</button></div><div className="kpi-grid"><Kpi icon={ShoppingBag} label="Active orders" value="8" trend="2 arriving today"/><Kpi icon={CircleDollarSign} label="Monthly spend" value="₹2.84L" trend="+8.2%" /><Kpi icon={Users} label="Saved suppliers" value="12" trend="4 preferred"/><Kpi icon={IndianRupee} label="Outstanding" value="₹18,420" trend="Due 28 Nov"/></div><div className="farmer-grid"><section className="panel"><div className="panel-head"><div><span className="eyebrow">Frequently purchased</span><h2>Quick reorder</h2></div><button onClick={()=>setActive('Marketplace')}>View marketplace</button></div>  <div className="quick-reorder">{[]}</div></section><section className="panel"><div className="panel-head"><div><span className="eyebrow">Deliveries</span><h2>Upcoming</h2></div></div><div className="delivery-card"><div><Truck/><strong>Tomorrow, 7:00 AM</strong></div><p>Ramesh Farms · Tomatoes & Spinach</p><StatusBadge>Confirmed</StatusBadge></div><div className="delivery-card"><div><Truck/><strong>24 Nov, 6:30 AM</strong></div><p>Patil Orchards · Alphonso Mangoes</p><StatusBadge tone="yellow">Pending</StatusBadge></div></section></div></>}{active==='Marketplace'&&<BusinessMarketplace cart={cart} add={add}/>}{active==='Bulk orders'&&<BulkOrderCart cart={cart} setCart={setCart}/>} {['Suppliers','Order history','Invoices','Team members','Reports'].includes(active)&&<EmptyWorkspace title={active}/>}</div></main></div>;
}

function BusinessMarketplace({cart,add}) {
  const [filter,setFilter]=useState('All');
  const [products,setProducts]=useState([]);
  useEffect(()=>{fetch('/api/products').then(r=>r.ok?r.json():[]).then(setProducts).catch(()=>setProducts([]))},[]);
  return <><div className="screen-heading"><div><span className="eyebrow">Compare suppliers</span><h1>Bulk marketplace</h1></div><button className="primary-action"><ShoppingBag/> Bulk cart <b>{cart.length}</b></button></div>{products.length?<><div className="data-toolbar"><div className="search-wrap small"><Search/><input placeholder="Search produce or suppliers"/></div><button className="outline-btn"><MapPin/> Within 10 km</button><button className="outline-btn"><SlidersHorizontal/> Filters</button></div><div className="business-table"><div className="table-header"><span>Product</span><span>Supplier</span><span>Price</span><span>Available</span><span>Rating</span><span></span></div>{products.map(p=><div className="table-row" key={p.id}><span className="table-product"><img src={p.image||'/assets/logo.png'} alt={p.name}/><strong>{p.name}</strong></span><span>{p.farmer}<small>{p.distance} km away</small></span><strong>₹{p.price}/{p.unit}</strong><span>{p.qty} {p.unit}</span><span className="table-rating"><Star fill="currentColor"/> {p.rating}</span><button className="primary-action" onClick={()=>add(p)}><Plus/> Add</button></div>)}</div></>:<EmptyState title="No marketplace listings" text="Listings will appear once farmers publish products."/>}</>;
}

function BulkOrderCart({cart,setCart}) {
  const [submitted,setSubmitted]=useState(false);
  const submit=async()=> {
    if (!cart.length) return;
    const first=cart[0];
    const response=await fetch('/api/bulk-requirements',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({businessName:'Metro Fresh',productName:first.name,quantity:cart.length*10,unit:first.unit,targetPrice:first.price,deliveryLocation:'Metro Fresh, Lucknow'})});
    if(response.ok){setSubmitted(true);setCart([]);}
  };
  if(submitted) return <EmptyState title="Requirement submitted" text="Nearby farmers can now send offers for this bulk requirement."/>;
  return <><div className="screen-heading"><div><span className="eyebrow">Procurement</span><h1>Bulk orders</h1></div><button className="primary-action"><Plus/> Create requirement</button></div>{cart.length?<div className="bulk-layout"><section className="panel"><div className="panel-head"><h2>Current order</h2></div>{cart.map((p,i)=><div className="bulk-row" key={i}><img src={p.image}/><div><strong>{p.name}</strong><p>{p.farmer}</p></div><div className="qty"><button><Minus/></button><span>10</span><button><Plus/></button></div><strong>₹{p.price*10}</strong><button onClick={()=>setCart(prev=>prev.filter((_,j)=>j!==i))}><Trash2/></button></div>)}</section><aside className="checkout-summary"><h3>Order summary</h3><div className="price-summary"><div><span>Estimated subtotal</span><strong>₹{cart.reduce((s,p)=>s+p.price*10,0)}</strong></div><div><span>Delivery</span><strong>Calculated later</strong></div><div className="total"><span>Estimated total</span><strong>₹{cart.reduce((s,p)=>s+p.price*10,0)}</strong></div></div><button className="checkout-btn" onClick={submit}>Submit bulk requirement</button></aside></div>:<EmptyState title="No bulk products selected" text="Browse the marketplace and add products to create a requirement."/>}</>;
}

function EmptyWorkspace({title}){return <><div className="screen-heading"><div><span className="eyebrow">Workspace</span><h1>{title}</h1></div></div><EmptyState title={`${title} is ready`} text="This workspace is populated as soon as real account data is available."/></>}

function AdminApp({ user, onLogout, onProfile }) {
  const [active,setActive]=useState('Overview');
  const [overview,setOverview]=useState(null);
  const [overviewError,setOverviewError]=useState('');
  const nav=[['Overview',LayoutGrid],['Customers',Users],['Farmers',Sprout],['Businesses',Store],['Products',Package],['Categories',Boxes],['Orders',ClipboardList],['Payments',Wallet],['Payouts',IndianRupee],['Support tickets',Headphones],['Reports',BarChart3],['Audit logs',ShieldCheck]];
  useEffect(()=>{fetch('/api/stats').then(response=>readApiResponse(response,'Unable to load platform metrics.')).then(setOverview).catch(error=>setOverviewError(error.message))},[]);
  const view = active==='Overview' ? <>
    <div className="admin-heading"><div><span className="eyebrow">Live marketplace data</span><h1>Platform overview</h1></div><button className="outline-btn" onClick={()=>fetch('/api/stats').then(response=>readApiResponse(response,'Unable to refresh platform metrics.')).then(setOverview).catch(error=>setOverviewError(error.message))}><Settings/> Refresh</button></div>
    {overviewError&&<p className="profile-message">{overviewError}</p>}
    <div className="kpi-grid admin-kpis"><Kpi icon={Package} label="Active listings" value={String(overview?.activeListings??'—')} trend="Live product catalog"/><Kpi icon={ClipboardList} label="Total orders" value={String(overview?.totalOrders??'—')} trend="All order statuses"/><Kpi icon={IndianRupee} label="Gross merchandise value" value={`₹${Number(overview?.gmv||0).toLocaleString('en-IN')}`} trend="From recorded orders"/><Kpi icon={Wallet} label="Pending payouts" value={`₹${Number(overview?.pendingPayouts||0).toLocaleString('en-IN')}`} trend={`${overview?.pendingPayoutCount||0} awaiting payout`}/></div>
    <section className="panel admin-shortcuts"><div className="panel-head"><div><span className="eyebrow">Operations</span><h2>Manage marketplace</h2></div></div>{[['Products',Package],['Categories',Boxes],['Orders',ClipboardList],['Payments',Wallet],['Payouts',IndianRupee]].map(([name,Icon])=><button className="outline-btn" key={name} onClick={()=>setActive(name)}><Icon/>{name}<ChevronRight/></button>)}</section>
    <div className="admin-grid lower"><section className="panel"><div className="panel-head"><div><span className="eyebrow">Recent activity</span><h2>Latest orders</h2></div><button onClick={()=>setActive('Orders')}>View all</button></div><AdminRecentOrders/></section><section className="panel"><div className="panel-head"><div><span className="eyebrow">Catalog health</span><h2>Product controls</h2></div></div><div className="pending-row admin-action-row" onClick={()=>setActive('Products')}><div><Package/><span><strong>Review listings</strong><small>Moderate availability and product info</small></span></div><ChevronRight/></div><div className="pending-row admin-action-row" onClick={()=>setActive('Categories')}><div><Boxes/><span><strong>Manage categories</strong><small>Update the live marketplace catalog</small></span></div><ChevronRight/></div><div className="pending-row admin-action-row" onClick={()=>setActive('Payouts')}><div><Wallet/><span><strong>Review payouts</strong><small>Track seller settlements</small></span></div><ChevronRight/></div></section></div>
  </> : ['Products','Categories','Orders','Payments','Payouts'].includes(active) ? <AdminDataSection title={active}/> : <><div className="screen-heading"><div><span className="eyebrow">Administration</span><h1>{active}</h1></div></div><AdminTable title={active}/></>;
  return <div className="portal admin-portal"><aside className="portal-sidebar"><Logo/><nav>{nav.map(([name,Icon])=><button key={name} className={active===name?'active':''} onClick={()=>setActive(name)}><Icon/><span>{name}</span></button>)}</nav><div className="sidebar-bottom"><button onClick={onProfile}><Settings/><span>Profile</span></button><button onClick={onLogout}><LogOut/><span>Sign out</span></button></div></aside><main className="portal-main"><PortalHeader title={active==='Overview'?'Platform overview':active} subtitle="ApnaDaam administration" user={user} onLogout={onLogout} onProfile={onProfile} onSearch={()=>setActive('Products')}/><div className="portal-content">{view}</div></main></div>;
}

function AdminRecentOrders(){
  const [orders,setOrders]=useState([]);
  useEffect(()=>{fetch('/api/admin/orders').then(response=>readApiResponse(response,'Unable to load recent orders.')).then(data=>setOrders(data.slice(0,5))).catch(()=>setOrders([]))},[]);
  return orders.length?orders.map(order=><div className="table-row admin-row" key={order.id}><span>#{order.orderNumber}</span><span>{order.customerName}</span><span>₹{order.totalAmount.toLocaleString('en-IN')}</span><StatusBadge tone={order.orderStatus==='DELIVERED'?'green':order.orderStatus==='CANCELLED'?'red':'blue'}>{order.orderStatus.replaceAll('_',' ').toLowerCase()}</StatusBadge></div>):<EmptyState title="No orders yet" text="New marketplace orders will appear here."/>;
}

function AdminDataSection({title}){
  const [refreshKey,setRefreshKey]=useState(0);
  const [query,setQuery]=useState('');
  const [message,setMessage]=useState('');
  const refresh=()=>setRefreshKey(value=>value+1);
  const sections={
    Products:<AdminProducts key={refreshKey} query={query} setMessage={setMessage} onRefresh={refresh}/>,
    Categories:<AdminCategories key={refreshKey} query={query} setMessage={setMessage} onRefresh={refresh}/>,
    Orders:<AdminOrders key={refreshKey} query={query} setMessage={setMessage} onRefresh={refresh}/>,
    Payments:<AdminPayments key={refreshKey} query={query} setMessage={setMessage} onRefresh={refresh}/>,
    Payouts:<AdminPayouts key={refreshKey} query={query} setMessage={setMessage} onRefresh={refresh}/>,
  };
  return <><div className="screen-heading"><div><span className="eyebrow">Live administration</span><h1>{title}</h1></div><button className="outline-btn" onClick={refresh}><Settings/> Refresh</button></div><div className="data-toolbar admin-toolbar"><div className="search-wrap small"><Search/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder={`Search ${title.toLowerCase()}`}/></div>{title==='Products'&&<select className="admin-filter" aria-label="Filter by product status" onChange={event=>{window.dispatchEvent(new CustomEvent('admin-product-status-filter',{detail:event.target.value}));}}><option value="ALL">All statuses</option><option value="ACTIVE">Active</option><option value="INACTIVE">Inactive</option></select>}</div>{message&&<p className="profile-message" role="status">{message}</p>}{sections[title]}</>;
}

function AdminProducts({query,setMessage,onRefresh}){
  const [products,setProducts]=useState([]);
  const [status,setStatus]=useState('ALL');
  const load=()=>fetch(`/api/admin/products?search=${encodeURIComponent(query)}&status=${status}`).then(response=>readApiResponse(response,'Unable to load products.')).then(setProducts).catch(error=>setMessage(error.message));
  useEffect(()=>{load()},[query,status]);
  useEffect(()=>{const handler=event=>setStatus(event.detail);window.addEventListener('admin-product-status-filter',handler);return()=>window.removeEventListener('admin-product-status-filter',handler)},[]);
  const update=async(product,nextStatus)=>{try{const response=await fetch(`/api/admin/products/${product.id}`,{method:'PATCH',headers:apiHeaders(),body:JSON.stringify({status:nextStatus})});await readApiResponse(response,'Unable to update product.');setMessage(`${product.name} is now ${nextStatus.toLowerCase()}.`);onRefresh()}catch(error){setMessage(error.message)}};
  return products.length?<div className="business-table admin-data-table"><div className="table-header admin-products-head"><span>Product</span><span>Farmer</span><span>Category</span><span>Price</span><span>Stock</span><span>Status / action</span></div>{products.map(product=><div className="table-row admin-products-row" key={product.id}><span className="table-product"><img src={product.image||'/assets/logo.png'} alt=""/><strong>{product.name}</strong></span><span>{product.farmer}</span><span>{product.category}</span><strong>₹{product.price}/{product.unit}</strong><span>{product.qty} {product.unit}</span><span className="admin-row-actions"><StatusBadge tone={product.status==='ACTIVE'?'green':'yellow'}>{product.status.toLowerCase()}</StatusBadge><button className="outline-btn" onClick={()=>update(product,product.status==='ACTIVE'?'INACTIVE':'ACTIVE')}>{product.status==='ACTIVE'?'Pause':'Activate'}</button></span></div>)}</div>:<EmptyState title="No products match" text="Try another search or status filter."/>;
}

function AdminCategories({query,setMessage,onRefresh}){
  const [categories,setCategories]=useState([]);
  const [name,setName]=useState('');
  const load=()=>fetch('/api/admin/categories').then(response=>readApiResponse(response,'Unable to load categories.')).then(setCategories).catch(error=>setMessage(error.message));
  useEffect(()=>{load()},[]);
  const add=async event=>{event.preventDefault();try{const response=await fetch('/api/admin/categories',{method:'POST',headers:apiHeaders(),body:JSON.stringify({name})});await readApiResponse(response,'Unable to add category.');setName('');setMessage('Category added to the catalog.');onRefresh()}catch(error){setMessage(error.message)}};
  const toggle=async(category)=>{try{const response=await fetch(`/api/admin/categories/${category.id}`,{method:'PATCH',headers:apiHeaders(),body:JSON.stringify({active:!category.active})});await readApiResponse(response,'Unable to update category.');setMessage(`${category.name} ${category.active?'hidden from':'visible in'} marketplace.`);onRefresh()}catch(error){setMessage(error.message)}};
  const visible=categories.filter(category=>category.name.toLowerCase().includes(query.toLowerCase().trim()));
  return <><form className="admin-add-category" onSubmit={add}><label htmlFor="admin-category-name">Add category</label><input id="admin-category-name" value={name} onChange={event=>setName(event.target.value)} placeholder="e.g. Honey" required minLength={2} maxLength={60}/><button className="primary-action"><Plus/> Add category</button></form>{visible.length?<div className="business-table admin-data-table"><div className="table-header admin-categories-head"><span>Category</span><span>Product listings</span><span>Created</span><span>Status</span><span>Action</span></div>{visible.map(category=><div className="table-row admin-categories-row" key={category.id}><strong>{category.name}</strong><span>{category.productCount}</span><span>{new Date(category.createdAt).toLocaleDateString()}</span><StatusBadge tone={category.active?'green':'yellow'}>{category.active?'active':'hidden'}</StatusBadge><button className="outline-btn" onClick={()=>toggle(category)}>{category.active?'Hide':'Show'}</button></div>)}</div>:<EmptyState title="No categories match" text="Add a category above or adjust your search."/>}</>;
}

function AdminOrders({query,setMessage,onRefresh}){
  const [orders,setOrders]=useState([]);
  const load=()=>fetch('/api/admin/orders').then(response=>readApiResponse(response,'Unable to load orders.')).then(setOrders).catch(error=>setMessage(error.message));
  useEffect(()=>{load()},[]);
  const update=async(order,status)=>{try{const response=await fetch(`/api/orders/${order.id}/status`,{method:'PATCH',headers:apiHeaders(),body:JSON.stringify({status})});await readApiResponse(response,'Unable to update order.');setMessage(`Order ${order.orderNumber} updated.`);onRefresh()}catch(error){setMessage(error.message)}};
  const visible=orders.filter(order=>`${order.orderNumber} ${order.customerName} ${order.orderStatus}`.toLowerCase().includes(query.toLowerCase().trim()));
  return visible.length?<div className="business-table admin-data-table"><div className="table-header admin-orders-head"><span>Order</span><span>Customer</span><span>Items</span><span>Total</span><span>Payment</span><span>Order status</span><span>Update</span></div>{visible.map(order=><div className="table-row admin-orders-row" key={order.id}><strong>#{order.orderNumber}<small>{new Date(order.createdAt).toLocaleString()}</small></strong><span>{order.customerName}</span><span>{order.items.map(item=>`${item.name} × ${item.quantity}`).join(', ')||'—'}</span><strong>₹{order.totalAmount.toLocaleString('en-IN')}</strong><span>{order.paymentStatus.toLowerCase()}</span><StatusBadge tone={order.orderStatus==='DELIVERED'?'green':order.orderStatus==='CANCELLED'?'red':'blue'}>{order.orderStatus.replaceAll('_',' ').toLowerCase()}</StatusBadge><select aria-label={`Update order ${order.orderNumber}`} value={order.orderStatus} onChange={event=>update(order,event.target.value)}>{['PLACED','ACCEPTED','PREPARING','READY','PICKED_UP','OUT_FOR_DELIVERY','DELIVERED','CANCELLED','REFUNDED'].map(status=><option key={status} value={status}>{status.replaceAll('_',' ')}</option>)}</select></div>)}</div>:<EmptyState title="No orders match" text="There are no orders for this search."/>;
}

function AdminPayments({query,setMessage,onRefresh}){
  const [payments,setPayments]=useState([]);
  const load=()=>fetch('/api/admin/payments').then(response=>readApiResponse(response,'Unable to load payments.')).then(setPayments).catch(error=>setMessage(error.message));
  useEffect(()=>{load()},[]);
  const update=async(payment,status)=>{try{const response=await fetch(`/api/admin/payments/${payment.id}`,{method:'PATCH',headers:apiHeaders(),body:JSON.stringify({status})});await readApiResponse(response,'Unable to update payment.');setMessage(`Payment for ${payment.orderNumber} marked ${status.toLowerCase()}.`);onRefresh()}catch(error){setMessage(error.message)}};
  const visible=payments.filter(payment=>`${payment.orderNumber} ${payment.customerName} ${payment.method} ${payment.status}`.toLowerCase().includes(query.toLowerCase().trim()));
  return visible.length?<div className="business-table admin-data-table"><div className="table-header admin-payments-head"><span>Order / transaction</span><span>Customer</span><span>Method</span><span>Amount</span><span>Payment status</span><span>Update</span></div>{visible.map(payment=><div className="table-row admin-payments-row" key={payment.id}><strong>#{payment.orderNumber}<small>{new Date(payment.createdAt).toLocaleString()}</small></strong><span>{payment.customerName}</span><span>{payment.method}</span><strong>₹{payment.amount.toLocaleString('en-IN')}</strong><StatusBadge tone={payment.status==='PAID'?'green':payment.status==='FAILED'||payment.status==='REFUNDED'?'red':'yellow'}>{payment.status.toLowerCase()}</StatusBadge><select aria-label={`Update payment ${payment.orderNumber}`} value={payment.status} onChange={event=>update(payment,event.target.value)}>{['PENDING','PAID','FAILED','REFUNDED'].map(status=><option key={status}>{status}</option>)}</select></div>)}</div>:<EmptyState title="No payment records" text="Payment records are created when customers place orders."/>;
}

function AdminPayouts({query,setMessage,onRefresh}){
  const [payouts,setPayouts]=useState([]);
  const load=()=>fetch('/api/admin/payouts').then(response=>readApiResponse(response,'Unable to load payouts.')).then(setPayouts).catch(error=>setMessage(error.message));
  useEffect(()=>{load()},[]);
  const pay=async(payout)=>{try{const response=await fetch(`/api/admin/payouts/${payout.id}`,{method:'PATCH',headers:apiHeaders(),body:JSON.stringify({status:'PAID'})});await readApiResponse(response,'Unable to mark this payout as paid.');setMessage(`Payout ${payout.orderNumber} recorded as paid.`);onRefresh()}catch(error){setMessage(error.message)}};
  const visible=payouts.filter(payout=>`${payout.orderNumber} ${payout.farmerName} ${payout.status}`.toLowerCase().includes(query.toLowerCase().trim()));
  return visible.length?<div className="business-table admin-data-table"><div className="table-header admin-payouts-head"><span>Payout / order</span><span>Farmer</span><span>Net amount</span><span>Eligible date</span><span>Status</span><span>Action</span></div>{visible.map(payout=><div className="table-row admin-payouts-row" key={payout.id}><strong>#{payout.orderNumber}<small>Order #{payout.orderId}</small></strong><span>{payout.farmerName}</span><strong>₹{payout.amount.toLocaleString('en-IN')}</strong><span>{new Date(payout.createdAt).toLocaleDateString()}</span><StatusBadge tone={payout.status==='PAID'?'green':'yellow'}>{payout.status.toLowerCase()}</StatusBadge>{payout.status==='PENDING'?<button className="primary-action" onClick={()=>pay(payout)}>Mark paid</button>:<span>Paid {new Date(payout.paidAt).toLocaleDateString()}</span>}</div>)}</div>:<EmptyState title="No payouts match" text="Payouts are generated when an order is delivered."/>;
}

function SalesChart(){return <div className="chart"><div className="y-labels"><span>₹10L</span><span>₹8L</span><span>₹6L</span><span>₹4L</span><span>₹2L</span><span>0</span></div><div className="bars">{[42,58,48,72,64,82,76,92,84,108,98,118].map((h,i)=><div key={i}><span style={{height:`${h/1.2}px`}}/><small>{['Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'][i]}</small></div>)}</div></div>}
function CategoryChart(){const data=[['Vegetables','42%'],['Fruits','28%'],['Grains','18%'],['Other','12%']];return <div className="category-chart"><div className="donut"><span><strong>₹48.6L</strong><small>GMV</small></span></div><div>{data.map((d,i)=><div key={d[0]}><i className={`cat-${i}`}/><span>{d[0]}</span><strong>{d[1]}</strong></div>)}</div></div>}
function AdminTable({title}){const rows=title==='Farmers'||title==='Customers'?[['Asha Patel','+91 98765 43210','Lucknow','Verified','18 Nov'],['Ramesh Singh','+91 98221 10452','Sitapur','Verified','16 Nov'],['Pawan Kumar','+91 98771 62031','Barabanki','Pending','15 Nov']]:[['AD-20481','Ananya Kapoor','Ramesh Farms','₹284','Delivered'],['AD-20479','Metro Fresh','Sharma Farms','₹2,080','Preparing'],['AD-20476','Priya Sharma','Patil Orchards','₹900','Out for delivery']];return <section className="panel admin-table"><div className="data-toolbar"><div className="search-wrap small"><Search/><input placeholder={`Search ${title.toLowerCase()}`}/></div><button className="outline-btn"><SlidersHorizontal/> Filters</button></div><div className="table-header admin-table-head">{(title==='Farmers'||title==='Customers'?['Name','Mobile','Location','Status','Registered','']:['Order','Customer','Farmer','Amount','Status','']).map(h=><span key={h}>{h}</span>)}</div>{rows.map((r,i)=><div className="table-row admin-table-row" key={i}>{r.map((v,j)=><span key={j}>{j===3?<StatusBadge tone={v==='Verified'||v==='Delivered'?'green':v==='Pending'?'yellow':'blue'}>{v}</StatusBadge>:v}</span>)}<button><MoreHorizontal/></button></div>)}</section>}

const rootElement = document.getElementById('root');
window.__apnadaamRoot ||= createRoot(rootElement);
window.__apnadaamRoot.render(<App />);
