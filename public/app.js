// =================== TRANSLATIONS ===================
const T = {
  bn: {
    search:'খাবার খুঁজুন...', cart:'কার্ট', myCart:'🛒 আমার কার্ট',
    subtotal:'সাবটোটাল', delivery:'ডেলিভারি', total:'মোট', order:'অর্ডার করুন →',
    cancel:'বাতিল', addCart:'কার্টে যোগ করুন', empty:'কার্ট খালি',
    emptyS:'খাবার যোগ করুন', added:'কার্টে যোগ হয়েছে!',
    ordered:'অর্ডার সফল! মোট: ৳', options:'অপশন বেছে নিন',
    noItem:'কোনো আইটেম পাওয়া যায়নি', veg:'ভেজ', spicy:'🌶️ ঝাল',
    custTitle:'📦 ডেলিভারি তথ্য', custName:'👤 আপনার নাম',
    custPhone:'📞 মোবাইল নম্বর', custAddress:'📍 ডেলিভারি ঠিকানা',
    custNote:'📝 বিশেষ নির্দেশনা (ঐচ্ছিক)', custConfirm:'✅ অর্ডার নিশ্চিত করুন',
    custNamePH:'নাম লিখুন...', custPhonePH:'01XXXXXXXXX', custAddrPH:'বাসা/ফ্ল্যাট নং, রাস্তা, এলাকা...', custNotePH:'যেমন: মসলা কম, দ্রুত দরকার...',
    nameRequired:'নাম দিন', phoneRequired:'মোবাইল নম্বর দিন',
    addressRequired:'ঠিকানা দিন', phoneInvalid:'সঠিক মোবাইল নম্বর দিন',
    loginBtn:'👤 লগইন', logoutBtn:'লগআউট', myOrders:'📋 অর্ডার',
    orderSuccess:'অর্ডার সফল হয়েছে!', orderSuccessMsg:'আপনার অর্ডার গ্রহণ করা হয়েছে।',
    orderIdLabel:'অর্ডার নম্বর:',
    tabLogin:'🔑 লগইন', tabSignup:'📝 নতুন একাউন্ট',
    loginTitle:'স্বাগতম! 👋', loginSub:'ইমেইল বা মোবাইল দিয়ে লগইন করুন',
    loginEmailLabel:'📧 ইমেইল বা 📞 মোবাইল', loginEmailPH:'example@email.com বা 01XXXXXXXXX',
    loginPassLabel:'🔒 পাসওয়ার্ড', loginPassPH:'পাসওয়ার্ড লিখুন',
    loginSubmit:'🔑 লগইন করুন', loginSwitch:'একাউন্ট নেই?', loginSwitchLink:'সাইন আপ করুন',
    signupTitle:'নতুন একাউন্ট 🎉', signupSub:'ইমেইল বা মোবাইল দিয়ে রেজিস্ট্রেশন করুন',
    signupNameLabel:'👤 আপনার নাম', signupNamePH:'পূর্ণ নাম লিখুন',
    signupEmailLabel:'📧 ইমেইল বা 📞 মোবাইল', signupEmailPH:'example@email.com বা 01XXXXXXXXX',
    signupPassLabel:'🔒 পাসওয়ার্ড', signupPassPH:'পাসওয়ার্ড তৈরি করুন',
    signupSubmit:'✅ একাউন্ট তৈরি করুন', signupSwitch:'আগেই একাউন্ট আছে?', signupSwitchLink:'লগইন করুন',
    footerTagline:'সেরা খাবার, দ্রুত ডেলিভারি 🚀', footerFollow:'আমাদের ফলো করুন', footerCopy:'© 2026 BiteRUSH — সর্বস্বত্ব সংরক্ষিত।',
    cats:{ all:'সব', rice:'বিরিয়ানি', burger:'বার্গার', pizza:'পিৎজা', chicken:'চিকেন',
      drinks:'ড্রিংকস', dessert:'মিষ্টি', healthy:'হেলদি', snacks:'স্ন্যাকস',
      premium:'প্রিমিয়াম', gourmet:'গুরমেট' },
    opts:{ size:'সাইজ', extra:'এক্সট্রা', piece:'পিস', sauce:'সস', flavor:'ফ্লেভার',
      qty:'পরিমাণ', topping:'টপিং', protein:'প্রোটিন', noodle:'নুডলস টাইপ',
      dal:'ডাল', style:'স্টাইল', doneness:'রান্নার মাত্রা', type:'ধরন',
      cracker:'ক্র্যাকার', size2:'সাইজ' }
  },
  en: {
    search:'Search food...', cart:'Cart', myCart:'🛒 My Cart',
    subtotal:'Subtotal', delivery:'Delivery', total:'Total', order:'Place Order →',
    cancel:'Cancel', addCart:'Add to Cart', empty:'Cart is empty',
    emptyS:'Add items to get started', added:'Added to cart!',
    ordered:'Order placed! Total: ৳', options:'Choose options',
    noItem:'No items found', veg:'Veg', spicy:'🌶️ Spicy',
    custTitle:'📦 Delivery Details', custName:'👤 Your Name',
    custPhone:'📞 Mobile Number', custAddress:'📍 Delivery Address',
    custNote:'📝 Special Instructions (optional)', custConfirm:'✅ Confirm Order',
    custNamePH:'Enter your name...', custPhonePH:'01XXXXXXXXX', custAddrPH:'House/Flat no, Street, Area...', custNotePH:'e.g. Less spicy, urgent delivery...',
    nameRequired:'Please enter your name', phoneRequired:'Please enter mobile number',
    addressRequired:'Please enter address', phoneInvalid:'Enter valid mobile number',
    loginBtn:'👤 Login', logoutBtn:'Logout', myOrders:'📋 Orders',
    orderSuccess:'Order Successful!', orderSuccessMsg:'Your order has been received.',
    orderIdLabel:'Order ID:',
    tabLogin:'🔑 Login', tabSignup:'📝 Sign Up',
    loginTitle:'Welcome! 👋', loginSub:'Login with email or mobile',
    loginEmailLabel:'📧 Email or 📞 Mobile', loginEmailPH:'example@email.com or 01XXXXXXXXX',
    loginPassLabel:'🔒 Password', loginPassPH:'Enter password',
    loginSubmit:'🔑 Login', loginSwitch:"Don't have an account?", loginSwitchLink:'Sign up',
    signupTitle:'Create Account 🎉', signupSub:'Register with email or mobile',
    signupNameLabel:'👤 Your Name', signupNamePH:'Enter full name',
    signupEmailLabel:'📧 Email or 📞 Mobile', signupEmailPH:'example@email.com or 01XXXXXXXXX',
    signupPassLabel:'🔒 Password', signupPassPH:'Create a password',
    signupSubmit:'✅ Create Account', signupSwitch:'Already have an account?', signupSwitchLink:'Login',
    footerTagline:'Best food, fast delivery 🚀', footerFollow:'Follow us', footerCopy:'© 2026 BiteRUSH — All rights reserved.',
    cats:{ all:'All', rice:'Biryani', burger:'Burger', pizza:'Pizza', chicken:'Chicken',
      drinks:'Drinks', dessert:'Dessert', healthy:'Healthy', snacks:'Snacks',
      premium:'Premium', gourmet:'Gourmet' },
    opts:{ size:'Size', extra:'Extra', piece:'Pieces', sauce:'Sauce', flavor:'Flavor',
      qty:'Quantity', topping:'Topping', protein:'Protein', noodle:'Noodle Type',
      dal:'Dal Type', style:'Style', doneness:'Doneness', type:'Type',
      cracker:'Cracker', size2:'Size' }
  }
};

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
let toastTimer;

// =================== English UI text ===================
const EN = {
 'সব তথ্য দিন':'Please fill in all fields','তথ্য দিন':'Please fill in all fields','তথ্য অসম্পূর্ণ':'Information is incomplete','ভুল তথ্য':'Invalid information',
 'সঠিক ইমেইল বা মোবাইল নম্বর দিন':'Enter a valid email or mobile number','এই ইমেইল/ফোন দিয়ে আগেই একাউন্ট আছে':'An account already exists with this email/phone',
 'ভুল ইমেইল/ফোন বা পাসওয়ার্ড':'Wrong email/phone or password','ইমেইল বা মোবাইল নম্বর দিন':'Enter email or mobile number','এই ইমেইল/মোবাইল দিয়ে কোনো একাউন্ট নেই':'No account found with this email/mobile',
 'OTP পাঠানো হয়নি বা মেয়াদ শেষ':'OTP not sent or expired','OTP এর মেয়াদ শেষ হয়ে গেছে, আবার চেষ্টা করুন':'OTP expired, please try again','ভুল OTP কোড':'Wrong OTP code','ভুল OTP':'Wrong OTP',
 'অনেকবার ভুল হয়েছে, নতুন OTP নিন':'Too many wrong attempts, request a new OTP','১ মিনিট পর আবার চেষ্টা করুন':'Please try again after 1 minute','OTP পাঠানো যায়নি':'Could not send the OTP',
 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষর হতে হবে':'Password must be at least 6 characters','অবৈধ রিসেট টোকেন':'Invalid reset token','রিসেট সেশনের মেয়াদ শেষ, আবার চেষ্টা করুন':'Reset session expired, try again',
 'পাসওয়ার্ড দুটো মিলছে না!':'Passwords do not match!','✅ পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!':'✅ Password changed successfully!',
 'লগইন করুন':'Please log in','লগইন ব্যর্থ':'Login failed','রেজিস্ট্রেশন ব্যর্থ':'Registration failed','লগআউট সফল':'Logged out','সমস্যা হয়েছে':'Something went wrong','সমস্যা হয়েছে!':'Something went wrong!',
 '✅ OTP পাঠানো হয়েছে!':'✅ OTP sent!','✅ OTP সঠিক!':'✅ OTP verified!','6 সংখ্যার OTP দিন':'Enter the 6-digit OTP',
 'অর্ডার পাওয়া যায়নি':'Order not found','অনুমতি নেই':'Not allowed','ইতোমধ্যে বাতিল হয়েছে':'Already cancelled','ডেলিভারি হয়ে গেছে, বাতিল সম্ভব নয়':'Already delivered, cannot cancel','ডেলিভারিতে আছে, বাতিল সম্ভব নয়':'Out for delivery, cannot cancel',
 'বাতিল করা সম্ভব হয়নি':'Could not cancel','✅ অর্ডার বাতিল করা হয়েছে':'✅ Order cancelled','এই অর্ডারটি বাতিল করতে চান?':'Cancel this order?','অর্ডার লোড ব্যর্থ!':'Could not load the order!','অর্ডার দিতে সমস্যা হয়েছে!':'Could not place the order!',
 'ভুল আইটেম':'Invalid item','ডেলিভারি তথ্য সঠিক নয়':'Delivery details are not valid','🗑️ কার্ট থেকে বাদ দেওয়া হয়েছে':'🗑️ Removed from cart',
 'লোড হচ্ছে...':'Loading...','লোড ব্যর্থ':'Failed to load','লোড ব্যর্থ হয়েছে। পেজ রিফ্রেশ করুন।':'Failed to load. Refresh the page.','কোনো অর্ডার নেই':'No orders yet','⏳ পাঠানো হচ্ছে...':'⏳ Sending...',
 '📋 আমার অর্ডার':'📋 My Orders','✅ নিশ্চিত':'✅ Confirmed','🍳 তৈরি হচ্ছে':'🍳 Preparing','🚚 ডেলিভারিতে':'🚚 Out for delivery','📦 পৌঁছে গেছে':'📦 Delivered','❌ বাতিল':'❌ Cancelled',
 '🔍 বিস্তারিত':'🔍 Details','❌ বাতিল করুন':'❌ Cancel order','← সব অর্ডার':'← All orders','📦 আইটেমসমূহ':'📦 Items','সাবটোটাল':'Subtotal','ডেলিভারি চার্জ':'Delivery charge','মোট':'Total','👤 ডেলিভারি তথ্য':'👤 Delivery details','নাম':'Name','মোবাইল':'Mobile','ঠিকানা':'Address','নোট':'Note','📅 তারিখ':'📅 Date',
 'অথবা':'or','অথবা সরাসরি সাইনআপ করুন':'or sign up directly','🔑 পাসওয়ার্ড ভুলে গেছেন?':'🔑 Forgot password?','🔑 পাসওয়ার্ড রিসেট':'🔑 Reset password','আপনার ইমেইল বা মোবাইল নম্বর দিন, OTP পাঠানো হবে':'Enter your email or mobile to get an OTP',
 '📧 ইমেইল বা 📞 মোবাইল':'📧 Email or 📞 Mobile','📨 OTP পাঠান':'📨 Send OTP','← লগইনে ফিরুন':'← Back to login','📩 OTP যাচাই':'📩 Verify OTP','🔢 OTP কোড':'🔢 OTP code','✅ OTP যাচাই করুন':'✅ Verify OTP','OTP পাননি?':'No OTP?','পুনরায় পাঠান':'Resend',
 '🔒 নতুন পাসওয়ার্ড':'🔒 New password','আপনার নতুন পাসওয়ার্ড সেট করুন':'Set your new password','🔒 পাসওয়ার্ড নিশ্চিত করুন':'🔒 Confirm password','✅ পাসওয়ার্ড পরিবর্তন করুন':'✅ Change password','ঠিক আছে':'OK','বাতিল':'Cancel',
 'example@email.com বা 01XXXXXXXXX':'example@email.com or 01XXXXXXXXX','6 সংখ্যার OTP দিন':'Enter the 6-digit OTP','নতুন পাসওয়ার্ড লিখুন':'Enter new password','পাসওয়ার্ড আবার লিখুন':'Re-enter password','বিস্তারিত দেখুন':'View details','মুছুন':'Remove'
};
function tr(s) {
  if (typeof lang === 'undefined' || lang !== 'en') return s;
  const k = String(s).trim();
  if (EN[k]) return String(s).replace(k, EN[k]);
  return String(s)
    .replace(/✅ স্বাগতম, (.*)!/, '✅ Welcome, $1!')
    .replace(/🎉 একাউন্ট তৈরি হয়েছে! স্বাগতম (.*)!/, '🎉 Account created! Welcome $1!')
    .replace(/⚙️ (.*) লগইন শীঘ্রই আসছে\.\.\./, '⚙️ $1 login is coming soon...')
    .replace(/(📧|📱) (.*) (ইমেইলে|নম্বরে SMS) OTP পাঠানো হয়েছে/, '$1 OTP sent to $2')
    .replace(/^লোড হচ্ছে\.\.\./, 'Loading...')
    .replace(/টি খাবার পাওয়া গেছে/, 'items found');
}
const originals = new WeakMap();
function swap(obj, key) {
  const now = obj[key];
  if (!now) return;
  const saved = originals.get(obj) || {};
  if (lang === 'en') {
    const out = tr(now);
    if (out !== now) { saved[key] = [now, out]; originals.set(obj, saved); obj[key] = out; }
  } else if (saved[key] && saved[key][1] === now) obj[key] = saved[key][0];
}
function translateUI() {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) if (!n.parentElement.closest('script,#chatLog')) swap(n, 'nodeValue');
  document.querySelectorAll('[placeholder],[title]').forEach(el => { swap(el, 'placeholder'); swap(el, 'title'); });
}
new MutationObserver(() => { if (lang === 'en') translateUI(); }).observe(document.body, { childList: true, subtree: true, characterData: true });
function optT(v) {
  for (const f of allFoods) for (const list of Object.values(f.options)) for (const s of list) {
    const p = s.split('/');
    if (p.includes(v)) return p[lang === 'bn' ? 0 : 1] || v;
  }
  return v;
}

// =================== STATE ===================
let lang = 'bn';
let currentCat = 'all';
let currentSearch = '';
let allFoods = [];
const priceHTML = f => f.oldPrice > f.price
  ? `<del>৳${f.oldPrice}</del> ৳${f.price}` : `৳${f.price}`;
let cart = {};
try { cart = JSON.parse(localStorage.getItem('br_cart')) || {}; } catch (e) {}
let pendingItem = null;
let selectedOpts = {};
let isDark = false;
let authToken = localStorage.getItem('br_token') || null;
let currentUser = null;
try { currentUser = JSON.parse(localStorage.getItem('br_user')); } catch (e) {}

const t  = k => T[lang][k]  || T.en[k]  || k;
const tc = k => T[lang].cats[k] || T.en.cats[k] || k;
const to = k => T[lang].opts[k] || T.en.opts[k] || k;

// =================== DARK MODE ===================
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  document.body.classList.toggle('dark', isDark);
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('biterush_dark', isDark);
});
if (localStorage.getItem('biterush_dark') === 'true') {
  isDark = true;
  document.body.classList.add('dark');
  themeToggle.textContent = '☀️';
}

// =================== AUTH HELPERS ===================
function apiHeaders() {
  const h = { 'Content-Type': 'application/json' };
  if (authToken) h['Authorization'] = 'Bearer ' + authToken;
  return h;
}

function updateAuthUI() {
  const btn = document.getElementById('authBtn');
  const ordersBtn = document.getElementById('myOrdersBtn');
  if (currentUser) {
    btn.textContent = '👤 ' + currentUser.name.split(' ')[0] + ' ▾';
    btn.onclick = showUserMenu;
    ordersBtn.style.display = 'inline-flex';
    ordersBtn.textContent = t('myOrders');
  } else {
    btn.textContent = t('loginBtn');
    btn.onclick = openAuthModal;
    ordersBtn.style.display = 'none';
  }
}

function showUserMenu() {
  // Simple toggle - show logout option
  const existing = document.getElementById('userMenu');
  if (existing) { existing.remove(); return; }
  const menu = document.createElement('div');
  menu.id = 'userMenu';
  menu.className = 'user-menu';
  menu.innerHTML = `
    <div class="user-menu-name">👤 ${esc(currentUser.name)}</div>
    <div class="user-menu-id">${esc(currentUser.identifier)}</div>
    <button onclick="doLogout()" class="user-menu-logout">🚪 ${t('logoutBtn')}</button>
  `;
  document.body.appendChild(menu);
  setTimeout(() => document.addEventListener('click', () => menu.remove(), { once: true }), 10);
}

async function doLogin() {
  const identifier = document.getElementById('loginIdentifier').value.trim();
  const password = document.getElementById('loginPassword').value;
  if (!identifier || !password) { showToast('সব তথ্য দিন'); return; }
  try {
    const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identifier, password }) });
    const data = await res.json();
    if (!res.ok) { showToast(data.error || 'লগইন ব্যর্থ'); return; }
    authToken = data.token;
    currentUser = data.user;
    localStorage.setItem('br_token', authToken);
    localStorage.setItem('br_user', JSON.stringify(currentUser));
    closeAuthModal();
    updateAuthUI();
    clearSearch();
    showToast('✅ স্বাগতম, ' + currentUser.name + '!');
    // Pre-fill name/phone if available
    const _cn1 = document.getElementById('custName');
    if (_cn1 && !_cn1.value) _cn1.value = currentUser.name || '';
  } catch(e) { showToast('সমস্যা হয়েছে!'); }
}

async function doSignup() {
  const name = document.getElementById('signupName').value.trim();
  const identifier = document.getElementById('signupIdentifier').value.trim();
  const password = document.getElementById('signupPassword').value;
  if (!name || !identifier || !password) { showToast('সব তথ্য দিন'); return; }
  try {
    const res = await fetch('/api/auth/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, identifier, password }) });
    const data = await res.json();
    if (!res.ok) { showToast(data.error || 'রেজিস্ট্রেশন ব্যর্থ'); return; }
    signupPendingId = data.identifier;
    document.getElementById('signupOtpInfo').textContent = data.identifier.includes('@')
      ? `📧 ${data.identifier} ইমেইলে OTP পাঠানো হয়েছে` : `📱 ${data.identifier} নম্বরে SMS OTP পাঠানো হয়েছে`;
    document.getElementById('signupOTP').value = '';
    document.getElementById('signupOtpStep').style.display = 'block';
    document.getElementById('signupOTP').focus();
    showToast('✅ OTP পাঠানো হয়েছে!');
  } catch(e) { showToast('সমস্যা হয়েছে!'); }
}

let signupPendingId = '';
async function verifySignup() {
  const otp = document.getElementById('signupOTP').value.trim();
  if (otp.length !== 6) { showToast('6 সংখ্যার OTP দিন'); return; }
  try {
    const res = await fetch('/api/auth/signup/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identifier: signupPendingId, otp }) });
    const data = await res.json();
    if (!res.ok) { showToast(data.error || 'ভুল OTP'); return; }
    authToken = data.token;
    currentUser = data.user;
    localStorage.setItem('br_token', authToken);
    localStorage.setItem('br_user', JSON.stringify(currentUser));
    document.getElementById('signupOtpStep').style.display = 'none';
    document.getElementById('signupPassword').value = '';
    closeAuthModal();
    updateAuthUI();
    clearSearch();
    showToast('🎉 একাউন্ট তৈরি হয়েছে! স্বাগতম ' + currentUser.name + '!');
  } catch(e) { showToast('সমস্যা হয়েছে!'); }
}

async function doLogout() {
  try { await fetch('/api/auth/logout', { method: 'POST', headers: apiHeaders() }); } catch(e) {}
  authToken = null;
  currentUser = null;
  localStorage.removeItem('br_token');
  localStorage.removeItem('br_user');
  ['custName','custPhone','custAddress','custNote'].forEach(id => document.getElementById(id).value = '');
  updateAuthUI();
  showToast('লগআউট সফল');
}

function openAuthModal() { document.getElementById('authModal').classList.add('open'); }

// =================== SOCIAL LOGIN ===================
function socialLogin(provider) {
  const names = { google: "Google", apple: "Apple", huawei: "Huawei" };
  showToast("⚙️ " + names[provider] + " লগইন শীঘ্রই আসছে...");
}

function closeAuthModal() { document.getElementById('authModal').classList.remove('open'); }

// =================== FORGOT PASSWORD ===================
let forgotIdentifierValue = '';
let forgotResetToken = '';

function openForgotPassword() {
  document.getElementById('authModal').classList.remove('open');
  document.getElementById('forgotModal').classList.add('open');
  document.getElementById('forgotStep1').style.display = 'block';
  document.getElementById('forgotStep2').style.display = 'none';
  document.getElementById('forgotStep3').style.display = 'none';
  document.getElementById('forgotIdentifier').value = '';
  document.getElementById('forgotOTP').value = '';
}

function closeForgotModal() {
  document.getElementById('forgotModal').classList.remove('open');
}

async function sendOTP() {
  const identifier = document.getElementById('forgotIdentifier').value.trim();
  if (!identifier) { showToast('ইমেইল বা মোবাইল নম্বর দিন'); return; }
  try {
    const res = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier })
    });
    const data = await res.json();
    if (!res.ok) { showToast(data.error || 'সমস্যা হয়েছে'); return; }
    forgotIdentifierValue = identifier;
    const isEmail = identifier.includes('@');
    document.getElementById('forgotOtpSubtitle').textContent =
      isEmail ? `📧 ${identifier} ইমেইলে OTP পাঠানো হয়েছে`
              : `📱 ${identifier} নম্বরে SMS OTP পাঠানো হয়েছে`;
    document.getElementById('forgotStep1').style.display = 'none';
    document.getElementById('forgotStep2').style.display = 'block';
    showToast('✅ OTP পাঠানো হয়েছে!');
  } catch(e) { showToast('সমস্যা হয়েছে!'); }
}

async function resendOTP() {
  document.getElementById('forgotOTP').value = '';
  document.getElementById('forgotIdentifier').value = forgotIdentifierValue;
  await sendOTP();
}

async function verifyOTP() {
  const otp = document.getElementById('forgotOTP').value.trim();
  if (!otp || otp.length !== 6) { showToast('6 সংখ্যার OTP দিন'); return; }
  try {
    const res = await fetch('/api/auth/verify-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: forgotIdentifierValue, otp })
    });
    const data = await res.json();
    if (!res.ok) { showToast(data.error || 'ভুল OTP'); return; }
    forgotResetToken = data.resetToken;
    document.getElementById('forgotStep2').style.display = 'none';
    document.getElementById('forgotStep3').style.display = 'block';
    showToast('✅ OTP সঠিক!');
  } catch(e) { showToast('সমস্যা হয়েছে!'); }
}

async function resetPassword() {
  const newPass = document.getElementById('newPassword').value;
  const confirmPass = document.getElementById('confirmPassword').value;
  if (!newPass || newPass.length < 6) { showToast('পাসওয়ার্ড কমপক্ষে ৬ অক্ষর হতে হবে'); return; }
  if (newPass !== confirmPass) { showToast('পাসওয়ার্ড দুটো মিলছে না!'); return; }
  try {
    const res = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: forgotIdentifierValue, resetToken: forgotResetToken, newPassword: newPass })
    });
    const data = await res.json();
    if (!res.ok) { showToast(data.error || 'সমস্যা হয়েছে'); return; }
    showToast('✅ পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!');
    closeForgotModal();
    setTimeout(() => openAuthModal(), 500);
  } catch(e) { showToast('সমস্যা হয়েছে!'); }
}


function switchAuthTab(tab) {
  document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('signupForm').style.display = tab === 'signup' ? 'block' : 'none';
  document.getElementById('tabLogin').classList.toggle('active', tab === 'login');
  document.getElementById('tabSignup').classList.toggle('active', tab === 'signup');
}

// =================== MY ORDERS ===================
async function openMyOrders() {
  if (!currentUser) { openAuthModal(); return; }
  document.getElementById('myOrdersModal').classList.add('open');
  document.getElementById('myOrdersList').innerHTML = '<div class="loading">লোড হচ্ছে...</div>';
  try {
    const res = await fetch('/api/orders/my', { headers: apiHeaders() });
    const orders = await res.json();
    if (res.status === 401) { await doLogout(); document.getElementById('myOrdersModal').classList.remove('open'); openAuthModal(); return; }
    if (!Array.isArray(orders)) throw new Error('bad');
    if (!orders.length) {
      document.getElementById('myOrdersList').innerHTML = '<div class="empty-orders">কোনো অর্ডার নেই</div>';
      return;
    }
    document.getElementById('myOrdersList').innerHTML = orders.map(o => {
      const date = new Date(o.timestamp).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-GB');
      const items = o.items.map(i => `${esc(i.name)} ×${i.qty}`).join(', ');
      const statusMap = {
        confirmed: '✅ নিশ্চিত',
        preparing: '🍳 তৈরি হচ্ছে',
        out_for_delivery: '🚚 ডেলিভারিতে',
        delivered: '📦 পৌঁছে গেছে',
        cancelled: '❌ বাতিল'
      };
      const canCancel = ['confirmed', 'preparing'].includes(o.status);
      const statusClass = o.status === 'cancelled' ? 'order-status status-cancelled' :
                          o.status === 'delivered' ? 'order-status status-delivered' : 'order-status';
      return `<div class="order-card" id="oc-${o.orderId}">
        <div class="order-card-top">
          <span class="order-id">${o.orderId}</span>
          <span class="${statusClass}">${statusMap[o.status] || o.status}</span>
        </div>
        <div class="order-items">${esc(items)}</div>
        <div class="order-meta">
          <span>📅 ${date}</span>
          <span class="order-total">৳${o.total}</span>
        </div>
        <div class="order-actions">
          <button class="order-view-btn" onclick="openOrderDetails('${o.orderId}')">🔍 বিস্তারিত</button>
          ${canCancel ? `<button class="order-cancel-btn" onclick="cancelOrder('${o.orderId}')">❌ বাতিল করুন</button>` : ''}
        </div>
      </div>`;
    }).join('');
  } catch(e) {
    document.getElementById('myOrdersList').innerHTML = '<div class="empty-orders">লোড ব্যর্থ</div>';
  }
}

async function cancelOrder(orderId) {
  if (!confirm(tr('এই অর্ডারটি বাতিল করতে চান?'))) return;
  try {
    const res = await fetch(`/api/orders/${orderId}/cancel`, { method: 'POST', headers: apiHeaders() });
    const data = await res.json();
    if (!res.ok) { showToast(data.error || 'বাতিল করা সম্ভব হয়নি'); return; }
    showToast('✅ অর্ডার বাতিল করা হয়েছে');
    openMyOrders(); // Refresh
  } catch(e) { showToast('সমস্যা হয়েছে!'); }
}

async function openOrderDetails(orderId) {
  try {
    const res = await fetch(`/api/orders/${orderId}`, { headers: apiHeaders() });
    const o = await res.json();
    if (!res.ok) { showToast(o.error || 'অর্ডার পাওয়া যায়নি'); return; }

    const statusMap = {
      confirmed: '✅ নিশ্চিত',
      preparing: '🍳 তৈরি হচ্ছে',
      out_for_delivery: '🚚 ডেলিভারিতে',
      delivered: '📦 পৌঁছে গেছে',
      cancelled: '❌ বাতিল'
    };
    const date = new Date(o.timestamp).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-GB');
    const itemsHtml = o.items.map(i =>
      `<div class="od-item-row">
        <span class="od-item-name">${esc(i.name)}</span>
        <span class="od-item-qty">×${i.qty}</span>
        <span class="od-item-price">৳${i.price * i.qty}</span>
      </div>`
    ).join('');

    const detailsHtml = `
      <div class="order-details-view">
        <div class="od-header">
          <span class="od-id">${o.orderId}</span>
          <span class="od-status">${statusMap[o.status] || o.status}</span>
        </div>
        <div class="od-section-title">📦 আইটেমসমূহ</div>
        <div class="od-items">${itemsHtml}</div>
        <div class="od-divider"></div>
        <div class="od-row"><span>সাবটোটাল</span><span>৳${o.subtotal}</span></div>
        <div class="od-row"><span>ডেলিভারি চার্জ</span><span>৳40</span></div>
        <div class="od-row od-total"><span>মোট</span><span>৳${o.total}</span></div>
        ${o.customer ? `
        <div class="od-divider"></div>
        <div class="od-section-title">👤 ডেলিভারি তথ্য</div>
        <div class="od-row"><span>নাম</span><span>${esc(o.customer.name)}</span></div>
        <div class="od-row"><span>মোবাইল</span><span>${esc(o.customer.phone)}</span></div>
        <div class="od-row"><span>ঠিকানা</span><span>${esc(o.customer.address)}</span></div>
        ${o.customer.note ? `<div class="od-row"><span>নোট</span><span>${esc(o.customer.note)}</span></div>` : ''}
        ` : ''}
        <div class="od-divider"></div>
        <div class="od-row"><span>📅 তারিখ</span><span>${date}</span></div>
      </div>`;

    // Show in a sub-modal by replacing myOrdersList temporarily
    document.getElementById('myOrdersList').innerHTML =
      `<button class="back-to-orders-btn" onclick="openMyOrders()">← সব অর্ডার</button>` + detailsHtml;
  } catch(e) { showToast('অর্ডার লোড ব্যর্থ!'); }
}

// =================== FOODS ===================
async function loadFoods(retries) {
  retries = retries || 0;
  try {
    const res = await fetch('/api/foods');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    allFoods = await res.json();
    if (!Array.isArray(allFoods)) throw new Error('Bad data');
    // আগে সেভ করা কার্টে নতুন দাম বসাও
    for (const item of Object.values(cart)) {
      const f = allFoods.find(x => x.id === item.id);
      if (f) Object.assign(item, { price: f.price, oldPrice: f.oldPrice });
    }
    renderCart();
    renderFoods();
  } catch(e) {
    if (retries < 3) {
      setTimeout(() => loadFoods(retries + 1), 1000 * (retries + 1));
      document.getElementById('foodGrid').innerHTML = '<div class="loading">লোড হচ্ছে... (' + (retries+1) + ')</div>';
    } else {
      document.getElementById('foodGrid').innerHTML = '<div class="loading">লোড ব্যর্থ হয়েছে। পেজ রিফ্রেশ করুন।</div>';
    }
  }
}

function renderFoods() {
  const grid = document.getElementById('foodGrid');
  const filtered = allFoods.filter(f => {
    const matchCat = currentCat === 'all' || f.cat === currentCat;
    const n = (f[lang]?.name || f.en.name).toLowerCase();
    const d = (f[lang]?.desc || f.en.desc).toLowerCase();
    const s = currentSearch.toLowerCase();
    return matchCat && (n.includes(s) || d.includes(s));
  });

  document.getElementById('sectionTitle').textContent = tc(currentCat);

  // Show result count in search box
  const searchInput = document.getElementById('searchInput');
  const existingBadge = document.getElementById('searchResultBadge');
  if (existingBadge) existingBadge.remove();
  if (currentSearch.trim()) {
    const badge = document.createElement('span');
    badge.id = 'searchResultBadge';
    badge.className = 'search-result-badge';
    badge.textContent = filtered.length;
    badge.title = filtered.length + ' টি খাবার পাওয়া গেছে';
    // Ensure parent has position relative
    searchInput.parentNode.style.position = 'relative';
    searchInput.parentNode.appendChild(badge);
  }

  if (!filtered.length) {
    grid.innerHTML = `<p style="color:var(--text3);font-size:13px;grid-column:1/-1">${t('noItem')}</p>`;
    return;
  }

  grid.innerHTML = filtered.map(f => {
    const name = f[lang]?.name || f.en.name;
    const desc = f[lang]?.desc || f.en.desc;
    return `
      <div class="food-card" onclick="openDetails(${f.id})">
        ${f.off ? `<span class="off-tag">-${f.off}%</span>` : ''}
        <img class="food-img" src="${f.img}" alt="${name}" loading="lazy" onerror="this.style.background='var(--border)'">
        <div class="food-info">
          <div class="badges">
            ${f.veg ? `<span class="badge bv">${t('veg')}</span>` : ''}
            ${f.spicy ? `<span class="badge bs">${t('spicy')}</span>` : ''}
          </div>
          <div class="food-name">${name}</div>
          <div class="food-desc">${desc}</div>
          <div class="rating">⭐ ${f.rating}</div>
          <div class="food-bot">
            <span class="food-price">${priceHTML(f)}</span>
            <button class="add-btn" onclick="event.stopPropagation();openDetails(${f.id})">+ ${t('addCart')}</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function buildCats() {
  const cats = ['all','rice','burger','pizza','chicken','healthy','snacks','premium','gourmet','drinks','dessert'];
  document.getElementById('catBar').innerHTML = cats.map(c =>
    `<button class="cat-btn${currentCat === c ? ' active' : ''}" onclick="filterCat(this,'${c}')">${tc(c)}</button>`
  ).join('');
}

function filterCat(btn, cat) {
  currentCat = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderFoods();
}

// =================== FOOD DETAILS MODAL ===================
function openDetails(id) {
  pendingItem = allFoods.find(f => f.id === id);
  selectedOpts = {};
  const name = pendingItem[lang]?.name || pendingItem.en.name;
  const desc = pendingItem[lang]?.desc || pendingItem.en.desc;

  document.getElementById('detailsImg').src = pendingItem.img;
  document.getElementById('detailsImg').alt = name;
  document.getElementById('detailsName').textContent = name;
  document.getElementById('detailsDesc').textContent = desc;
  document.getElementById('detailsRating').textContent = '⭐ ' + pendingItem.rating + ' · Popular';
  document.getElementById('detailsPrice').innerHTML = priceHTML(pendingItem);

  const badges = document.getElementById('detailsBadges');
  badges.innerHTML = '';
  if (pendingItem.veg) badges.innerHTML += `<span class="badge bv">${t('veg')}</span>`;
  if (pendingItem.spicy) badges.innerHTML += `<span class="badge bs">${t('spicy')}</span>`;

  const opts = pendingItem.options;
  let html = '';
  Object.keys(opts).forEach(key => {
    const vals = opts[key].map(v => v.split('/')[lang === 'bn' ? 0 : 1] || v.split('/')[0]);
    html += `<div class="opt-group">
      <div class="opt-label">${to(key)}</div>
      <div class="opt-btns">${vals.map((v, i) =>
        `<button class="opt-btn${i === 0 ? ' sel' : ''}" onclick="selOpt(this,'${key}','${v}')">${v}</button>`
      ).join('')}</div>
    </div>`;
    selectedOpts[key] = vals[0];
  });
  document.getElementById('detailsOpts').innerHTML = html;
  document.getElementById('detailsCancel').textContent = t('cancel');
  document.getElementById('detailsAdd').textContent = t('addCart');
  document.getElementById('detailsModal').classList.add('open');
}

function closeDetails() { document.getElementById('detailsModal').classList.remove('open'); }

function selOpt(btn, key, val) {
  btn.closest('.opt-btns').querySelectorAll('.opt-btn').forEach(b => b.classList.remove('sel'));
  btn.classList.add('sel');
  selectedOpts[key] = val;
}

function addFromDetails() {
  if (!pendingItem) return;
  const k = pendingItem.id + '_' + Object.entries(pendingItem.options).map(([key, list]) =>
    list.findIndex(s => s.split('/').includes(selectedOpts[key]))).join('.');
  if (cart[k]) cart[k].qty++;
  else cart[k] = { ...pendingItem, opts: { ...selectedOpts }, qty: 1, key: k };
  closeDetails();
  renderCart();
  showToast((pendingItem[lang]?.name || pendingItem.en.name) + ' ' + t('added'));
}

function changeQty(k, d) {
  if (!cart[k]) return;
  cart[k].qty += d;
  if (cart[k].qty <= 0) delete cart[k];
  renderCart();
}

function removeFromCart(k) {
  if (!cart[k]) return;
  delete cart[k];
  renderCart();
  showToast('🗑️ কার্ট থেকে বাদ দেওয়া হয়েছে');
}

// =================== CART ===================
function renderCart() {
  localStorage.setItem('br_cart', JSON.stringify(cart));
  const items = Object.values(cart);
  const count = items.reduce((a, b) => a + b.qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTitle').textContent = t('myCart');
  const body = document.getElementById('cartBody');

  if (!items.length) {
    body.innerHTML = `<div class="empty-cart"><span class="empty-icon">🛒</span><span>${t('empty')}</span><span style="font-size:11px">${t('emptyS')}</span></div>`;
    document.getElementById('cartFooter').style.display = 'none';
    return;
  }

  const sub = items.reduce((a, b) => a + b.price * b.qty, 0);
  body.innerHTML = items.map((item, idx) => {
    const name = item[lang]?.name || item.en.name;
    const optStr = Object.values(item.opts || {}).map(optT).join(', ');
    const lineTotal = item.price * item.qty;
    return `<div class="cart-item" data-idx="${idx}">
      <img class="ci-img ci-img-clickable" src="${item.img}" alt="${name}" onerror="this.style.background='var(--border)'" data-action="view-detail" data-key="${idx}" title="বিস্তারিত দেখুন">
      <div class="ci-info" style="cursor:pointer" data-action="view-detail" data-key="${idx}">
        <div class="ci-name">${name} <span class="ci-detail-hint">👁</span></div>
        <div class="ci-opts">${optStr ? optStr : ''}</div>
        <div class="ci-line-total">৳${lineTotal}</div>
      </div>
      <div class="ci-right">
        <button class="ci-delete" data-key="${idx}" data-action="delete" title="মুছুন">🗑️</button>
        <div class="ci-qty">
          <button class="qty-btn" data-key="${idx}" data-action="minus">−</button>
          <span class="qty-n">${item.qty}</span>
          <button class="qty-btn" data-key="${idx}" data-action="plus">+</button>
        </div>
      </div>
    </div>`;
  }).join('');

  // ===== Event delegation + Long-press hold for qty =====
  let holdTimer = null;
  let holdInterval = null;

  function doCartAction(btn) {
    const idx = parseInt(btn.dataset.key);
    const itemKey = Object.keys(cart)[idx];
    if (!itemKey) return;
    const action = btn.dataset.action;
    if (action === 'plus') {
      cart[itemKey].qty++;
      renderCart();
    } else if (action === 'minus') {
      cart[itemKey].qty--;
      if (cart[itemKey].qty <= 0) { clearHold(); delete cart[itemKey]; renderCart(); return; }
      renderCart();
    } else if (action === 'delete') {
      delete cart[itemKey];
      renderCart();
      showToast('🗑️ কার্ট থেকে বাদ দেওয়া হয়েছে');
    }
  }

  function clearHold() {
    clearTimeout(holdTimer);
    clearInterval(holdInterval);
    holdTimer = null;
    holdInterval = null;
  }

  // Click
  body.onclick = (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    if (btn.dataset.action === 'view-detail') {
      const idx = parseInt(btn.dataset.key);
      const itemKey = Object.keys(cart)[idx];
      if (!itemKey) return;
      openDetails(cart[itemKey].id);
      return;
    }
    doCartAction(btn);
  };

  // Long-press: hold to rapidly increment/decrement
  function startHold(btn) {
    clearHold();
    holdTimer = setTimeout(() => {
      holdInterval = setInterval(() => doCartAction(btn), 120);
    }, 400);
  }
  if (!body.dataset.bound) {
  body.dataset.bound = '1';
  body.addEventListener('mousedown', (e) => {
    const btn = e.target.closest('[data-action="plus"],[data-action="minus"]');
    if (btn) startHold(btn);
  });
  body.addEventListener('mouseup', clearHold);
  body.addEventListener('mouseleave', clearHold);

  // Touch support for mobile hold
  body.addEventListener('touchstart', (e) => {
    const btn = e.target.closest('[data-action="plus"],[data-action="minus"]');
    if (btn) startHold(btn);
  }, { passive: true });
  body.addEventListener('touchend', clearHold);
  body.addEventListener('touchcancel', clearHold);
  }

  document.getElementById('subtotal').textContent = '৳' + sub;
  document.getElementById('totalPrice').textContent = '৳' + (sub + 40);
  document.getElementById('lSubtotal').textContent = t('subtotal');
  document.getElementById('lDelivery').textContent = t('delivery');
  document.getElementById('lTotal').textContent = t('total');
  document.getElementById('orderBtn').textContent = t('order');
  document.getElementById('cartFooter').style.display = 'block';
}

// =================== CUSTOMER / ORDER MODAL ===================
function openCustomerModal() {
  const items = Object.values(cart);
  if (!items.length) return;

  // Always update all labels & placeholders in current language
  updateCustomerModalLang();

  // Pre-fill from logged in user
  const _custNameEl = document.getElementById('custName');
  const _custPhoneEl = document.getElementById('custPhone');
  if (currentUser) {
    if (_custNameEl && !_custNameEl.value) _custNameEl.value = currentUser.name || '';
    if (_custPhoneEl && !_custPhoneEl.value && currentUser.identifier && !currentUser.identifier.includes('@')) {
      _custPhoneEl.value = currentUser.identifier;
    }
  }

  ['custName','custPhone','custAddress'].forEach(id => {
    document.getElementById(id).classList.remove('error');
  });

  const sub = items.reduce((a, b) => a + b.price * b.qty, 0);
  const total = sub + 40;
  const moreLabel = lang === 'bn' ? `...আরও ${items.length-3}টি আইটেম` : `...and ${items.length-3} more items`;
  const summaryItems = items.slice(0,3).map(i => {
    const name = i[lang]?.name || i.en.name;
    return `<div class="summary-row"><span>${name} x${i.qty}</span><span>৳${i.price * i.qty}</span></div>`;
  }).join('');
  const more = items.length > 3 ? `<div class="summary-row"><span>${moreLabel}</span></div>` : '';
  document.getElementById('custOrderSummary').innerHTML = `
    ${summaryItems}${more}
    <div class="summary-row"><span>${t('delivery')}</span><span>৳40</span></div>
    <div class="summary-total"><span>${t('total')}</span><span>৳${total}</span></div>
  `;

  document.getElementById('customerModal').classList.add('open');
}

function closeCustomerModal() { document.getElementById('customerModal').classList.remove('open'); }

async function confirmOrder() {
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim().replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[\s-]/g, '').replace(/^\+?88(?=01)/, '');
  const address = document.getElementById('custAddress').value.trim();
  const note = document.getElementById('custNote').value.trim();

  let valid = true;
  if (!name) { document.getElementById('custName').classList.add('error'); showToast(t('nameRequired')); valid = false; }
  else document.getElementById('custName').classList.remove('error');
  if (!phone) { document.getElementById('custPhone').classList.add('error'); if(valid) showToast(t('phoneRequired')); valid = false; }
  else if (!/^01[3-9]\d{8}$/.test(phone)) { document.getElementById('custPhone').classList.add('error'); if(valid) showToast(t('phoneInvalid')); valid = false; }
  else document.getElementById('custPhone').classList.remove('error');
  if (!address) { document.getElementById('custAddress').classList.add('error'); if(valid) showToast(t('addressRequired')); valid = false; }
  else document.getElementById('custAddress').classList.remove('error');
  if (!valid) return;

  const items = Object.values(cart).map(i => ({ id: i.id, name: i.en.name, price: i.price, qty: i.qty, opts: i.opts }));
  const customer = { name, phone, address, note };

  // Disable button to prevent double submit
  const btn = document.getElementById('custConfirm');
  btn.disabled = true;
  btn.textContent = '⏳ পাঠানো হচ্ছে...';

  try {
    const res = await fetch('/api/order', {
      method: 'POST',
      headers: apiHeaders(),
      body: JSON.stringify({ items, customer })
    });
    const data = await res.json();
    if (data.success) {
      // Clear cart
      cart = {};
      renderCart();
      closeCustomerModal();

      // Show success modal
      showSuccessModal(data.orderId, data.total);
    } else {
      showToast(data.error || 'অর্ডার দিতে সমস্যা হয়েছে!');
    }
  } catch(e) {
    showToast('অর্ডার দিতে সমস্যা হয়েছে!');
  } finally {
    btn.disabled = false;
    btn.textContent = t('custConfirm');
  }
}

// =================== SUCCESS MODAL ===================
function showSuccessModal(orderId, total) {
  document.getElementById('successTitle').textContent = t('orderSuccess');
  document.getElementById('successMsg').textContent = t('orderSuccessMsg') + ' ' + t('ordered') + total;
  document.getElementById('successId').textContent = t('orderIdLabel') + ' ' + orderId;
  document.getElementById('successModal').classList.add('open');
}

function closeSuccessModal() {
  document.getElementById('successModal').classList.remove('open');
}

// =================== LANGUAGE ===================
function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.body.setAttribute('data-lang', l);
  document.getElementById('searchInput').placeholder = t('search');
  document.getElementById('cartLabel').textContent = t('cart');
  updateAuthUI();
  updateAuthModalLang();
  updateCustomerModalLang();
  updateFooterLang();
  buildCats();
  renderFoods();
  renderCart();
  translateUI();
}

// =================== CUSTOMER MODAL LANGUAGE ===================
function updateCustomerModalLang() {
  document.getElementById('customerTitle').textContent = t('custTitle');
  document.getElementById('lCustName').textContent = t('custName');
  document.getElementById('lCustPhone').textContent = t('custPhone');
  document.getElementById('lCustAddress').textContent = t('custAddress');
  document.getElementById('lCustNote').textContent = t('custNote');
  document.getElementById('custConfirm').textContent = t('custConfirm');
  document.getElementById('custCancel').textContent = t('cancel');
  document.getElementById('custName').placeholder = t('custNamePH');
  document.getElementById('custPhone').placeholder = t('custPhonePH');
  document.getElementById('custAddress').placeholder = t('custAddrPH');
  document.getElementById('custNote').placeholder = t('custNotePH');
}

function updateAuthModalLang() {
  // Tab buttons
  document.getElementById('tabLogin').textContent = t('tabLogin');
  document.getElementById('tabSignup').textContent = t('tabSignup');

  // Login form
  const lf = document.getElementById('loginForm');
  lf.querySelector('.modal-title').textContent = t('loginTitle');
  lf.querySelector('.auth-sub').textContent = t('loginSub');
  const loginLabels = lf.querySelectorAll('label');
  loginLabels[0].textContent = t('loginEmailLabel');
  loginLabels[1].textContent = t('loginPassLabel');
  document.getElementById('loginIdentifier').placeholder = t('loginEmailPH');
  document.getElementById('loginPassword').placeholder = t('loginPassPH');
  lf.querySelector('.m-add.full-btn').textContent = t('loginSubmit');
  lf.querySelector('.auth-switch').innerHTML = t('loginSwitch') + ' <a href="#" onclick="switchAuthTab(\'signup\')">' + t('loginSwitchLink') + '</a>';

  // Signup form
  const sf = document.getElementById('signupForm');
  sf.querySelector('.modal-title').textContent = t('signupTitle');
  sf.querySelector('.auth-sub').textContent = t('signupSub');
  const signupLabels = sf.querySelectorAll('label');
  signupLabels[0].textContent = t('signupNameLabel');
  signupLabels[1].textContent = t('signupEmailLabel');
  signupLabels[2].textContent = t('signupPassLabel');
  document.getElementById('signupName').placeholder = t('signupNamePH');
  document.getElementById('signupIdentifier').placeholder = t('signupEmailPH');
  document.getElementById('signupPassword').placeholder = t('signupPassPH');
  sf.querySelector('.m-add.full-btn').textContent = t('signupSubmit');
  sf.querySelector('.auth-switch').innerHTML = t('signupSwitch') + ' <a href="#" onclick="switchAuthTab(\'login\')">' + t('signupSwitchLink') + '</a>';
}

// =================== FOOTER LANGUAGE ===================
function updateFooterLang() {
  const tg = document.getElementById('footerTagline');
  const fl = document.getElementById('footerFollow');
  const cp = document.getElementById('footerCopy');
  if (tg) tg.textContent = t('footerTagline');
  if (fl) fl.textContent = t('footerFollow');
  if (cp) cp.textContent = t('footerCopy');
}

// =================== TOAST ===================
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = tr(msg);
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

// =================== EVENT LISTENERS ===================
document.getElementById('searchInput').addEventListener('input', e => {
  currentSearch = e.target.value;
  renderFoods();
});
document.getElementById('langSel').addEventListener('change', e => setLang(e.target.value));
document.getElementById('orderBtn')?.addEventListener('click', openCustomerModal);
document.getElementById('myOrdersBtn').addEventListener('click', openMyOrders);

// Details modal
document.getElementById('detailsModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeDetails(); });
document.getElementById('detailsClose').addEventListener('click', closeDetails);
document.getElementById('detailsCancel').addEventListener('click', closeDetails);
document.getElementById('detailsAdd').addEventListener('click', addFromDetails);

// Customer modal
document.getElementById('customerModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeCustomerModal(); });
document.getElementById('custCancel').addEventListener('click', closeCustomerModal);
document.getElementById('custConfirm').addEventListener('click', confirmOrder);

// Auth modal
document.getElementById('authModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeAuthModal(); });
document.getElementById('authClose').addEventListener('click', closeAuthModal);

// My orders modal
document.getElementById('myOrdersModal').addEventListener('click', e => { if (e.target === e.currentTarget) document.getElementById('myOrdersModal').classList.remove('open'); });
document.getElementById('ordersClose').addEventListener('click', () => document.getElementById('myOrdersModal').classList.remove('open'));

// Success modal
document.getElementById('successClose').addEventListener('click', closeSuccessModal);
document.getElementById('successModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeSuccessModal(); });

// Scroll to cart on cart btn
document.getElementById('cartBtn').addEventListener('click', () => {
  document.getElementById('cartPanel').scrollIntoView({ behavior: 'smooth' });
});

// =================== INIT ===================
function clearSearch() {
  currentSearch = '';
  const inp = document.getElementById('searchInput');
  if (inp) inp.value = '';
  renderFoods();
}

updateAuthUI();
updateAuthModalLang();
updateCustomerModalLang();
updateFooterLang();
buildCats();
// Always clear search on page load to avoid stale browser-cached values
currentSearch = '';
document.getElementById('searchInput').value = '';
loadFoods();
renderCart();

// Enter চাপলেই ফর্ম সাবমিট
[['loginIdentifier', doLogin], ['loginPassword', doLogin], ['signupName', doSignup], ['signupIdentifier', doSignup], ['signupPassword', doSignup], ['signupOTP', verifySignup],
 ['forgotIdentifier', sendOTP], ['forgotOTP', verifyOTP], ['newPassword', resetPassword], ['confirmPassword', resetPassword]]
  .forEach(([id, fn]) => document.getElementById(id).addEventListener('keydown', e => { if (e.key === 'Enter' && !e.repeat) fn(); }));

// সেশন বাতিল হয়ে থাকলে ভুল করে "লগইন" দেখাবে না
if (authToken) fetch('/api/auth/me', { headers: apiHeaders() }).then(r => {
  if (r.status !== 401) return;
  authToken = currentUser = null;
  localStorage.removeItem('br_token');
  localStorage.removeItem('br_user');
  updateAuthUI();
}).catch(() => {});
['signupName', 'signupIdentifier', 'signupPassword'].forEach(id => document.getElementById(id)
  .addEventListener('input', () => document.getElementById('signupOtpStep').style.display = 'none'));
