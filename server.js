const express = require('express');
const path = require('path');
const fs = require('fs');
const { resolvePhotos } = require('./photos');
const Database = require('better-sqlite3');

const crypto = require('crypto');
try { process.loadEnvFile(path.join(__dirname, '.env')); } catch (e) {}
const nodemailer = require('nodemailer');
const app = express();
const PORT = process.env.PORT || 3000;

// =================== DATABASE SETUP ===================
// Render এ DB_PATH দিয়ে স্থায়ী disk ব্যবহার হয়
const dbPath = process.env.DB_PATH || path.join(__dirname, 'biterush.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });
const db = new Database(dbPath);
console.log(`[DB] SQLite database connected: ${dbPath}`);

// Tables তৈরি করো (প্রথমবার run করলে auto-create হবে)
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    identifier TEXT UNIQUE NOT NULL,
    type TEXT NOT NULL,
    password TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    identifier TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS orders (
    order_id TEXT PRIMARY KEY,
    items TEXT NOT NULL,
    customer TEXT,
    subtotal REAL NOT NULL,
    total REAL NOT NULL,
    status TEXT DEFAULT 'confirmed',
    user_id TEXT,
    user_identifier TEXT,
    timestamp TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS otp_store (
    identifier TEXT PRIMARY KEY,
    otp TEXT NOT NULL,
    expires_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS reset_tokens (
    token TEXT PRIMARY KEY,
    identifier TEXT NOT NULL,
    expires_at INTEGER NOT NULL
  );
`);


// =================== HELPERS ===================
if (process.stdout.isTTY) {
  try { process.stdout.setEncoding('utf8'); } catch(e) {}
}

function log(msg) {
  try { process.stdout.write(msg + '\n'); } catch(e) { console.log(msg); }
}

app.use(express.json({ limit: '100kb' }));
app.use((req, _res, next) => { req.body = req.body || {}; next(); });
function hashPw(p, salt = crypto.randomBytes(16).toString('hex')) {
  return 's$' + salt + '$' + crypto.scryptSync(String(p), salt, 32).toString('hex');
}
function checkPw(p, stored) {
  if (!stored.startsWith('s$')) return stored === p; // পুরনো একাউন্ট
  return hashPw(p, stored.split('$')[1]) === stored;
}
const otpTries = new Map();
const otpSent = new Map();

// পুরনো খোলা পাসওয়ার্ড সব hash করো, তারপর ফাইল থেকে পুরনো অংশ মুছে ফেলো
const plain = db.prepare("SELECT id, password FROM users WHERE password NOT LIKE 's$%'").all();
if (plain.length) {
  db.pragma('secure_delete = ON');
  for (const u of plain) db.prepare('UPDATE users SET password = ? WHERE id = ?').run(hashPw(u.password), u.id);
  db.exec('VACUUM');
  console.log(`[DB] ${plain.length} password(s) hashed`);
}

async function deliverOtp(to, otp) {
  const text = `BiteRUSH OTP: ${otp} (valid 10 minutes)`;
  const e = process.env;
  if (to.includes('@') && e.BREVO_API_KEY && e.MAIL_FROM) {
    // HTTPS দিয়ে পাঠায়, তাই Render ফ্রি প্ল্যানেও চলে
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': e.BREVO_API_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({ sender: { name: 'BiteRUSH', email: e.MAIL_FROM }, to: [{ email: to }], subject: 'BiteRUSH OTP', textContent: text }),
      signal: AbortSignal.timeout(10000)
    });
    if (!r.ok) throw new Error('Brevo HTTP ' + r.status + ' ' + (await r.text()).slice(0, 200));
  } else if (to.includes('@') && e.SMTP_USER && e.SMTP_PASS) {
    const port = Number(e.SMTP_PORT || 465);
    await nodemailer.createTransport({ host: e.SMTP_HOST || 'smtp.gmail.com', port, secure: port === 465, auth: { user: e.SMTP_USER, pass: e.SMTP_PASS }, connectionTimeout: 10000 })
      .sendMail({ from: `BiteRUSH <${e.SMTP_USER}>`, to, subject: 'BiteRUSH OTP', text });
  } else if (!to.includes('@') && e.SMS_API_URL) {
    const url = e.SMS_API_URL.replace('{phone}', '88' + to).replace('{message}', encodeURIComponent(text));
    const r = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!r.ok) throw new Error('SMS HTTP ' + r.status);
  } else if (e.OTP_DEV === '1') {
    console.log(`[DEV OTP] ${to}: ${otp}`);
  } else {
    throw new Error('OTP sending is not configured (.env)');
  }
}
// Render health check
app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));

app.use(express.static(path.join(__dirname, 'public')));

// =================== FOOD DATA (unchanged) ===================
function art(e) {
  return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#ffd9a8"/><stop offset="1" stop-color="#ff7a59"/></linearGradient></defs><rect width="400" height="260" fill="url(#g)"/><circle cx="200" cy="130" r="88" fill="#fff" opacity=".35"/><text x="200" y="164" font-size="96" text-anchor="middle">${e}</text></svg>`);
}
const foods = [
  { id:1, img:'https://images.unsplash.com/photo-1563379091339-03246963d4b8?w=400&q=80', cat:'rice', price:180, rating:'4.8', veg:false, spicy:true, bn:{name:'চিকেন বিরিয়ানি',desc:'মসলাদার চিকেন ও বাসমতি চাল'}, en:{name:'Chicken Biryani',desc:'Spiced chicken with basmati rice'}, options:{size:['হাফ/Half','ফুল/Full'],extra:['বোনলেস/Boneless','সালাদ/Salad']}},
  { id:2, img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&q=80', cat:'rice', price:200, rating:'4.6', veg:false, spicy:true, bn:{name:'বিফ কারি + ভাত',desc:'মসলাদার গরুর মাংস, সাদা ভাত'}, en:{name:'Beef Curry + Rice',desc:'Spiced beef with steamed rice'}, options:{size:['হাফ/Half','ফুল/Full'],extra:['সালাদ/Salad','পাপড়/Papad']}},
  { id:3, img:'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80', cat:'rice', price:150, rating:'4.5', veg:false, spicy:false, bn:{name:'ফ্রাইড রাইস + চিকেন',desc:'চাইনিজ স্টাইল ভাজা ভাত'}, en:{name:'Fried Rice + Chicken',desc:'Chinese style fried rice'}, options:{protein:['চিকেন/Chicken','সবজি/Veg'],extra:['সয়া সস/Soy Sauce','এগ/Egg']}},
  { id:4, img:'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80', cat:'rice', price:190, rating:'4.7', veg:false, spicy:false, bn:{name:'চাইনিজ সেট মেনু',desc:'নুডলস + চিকেন কম্বো'}, en:{name:'Chinese Set Menu',desc:'Noodles + chicken combo'}, options:{noodle:['চাউমিন/Chowmein','হাক্কা/Hakka'],extra:['এক্সট্রা চিকেন/Extra Chicken','সুপ/Soup']}},
  { id:5, img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', cat:'burger', price:250, rating:'4.9', veg:false, spicy:false, bn:{name:'রেস্টুরেন্ট বার্গার + ফ্রাই',desc:'প্রিমিয়াম বার্গার ক্রিসপি ফ্রাইজ সহ'}, en:{name:'Burger + Fries',desc:'Premium burger with crispy fries'}, options:{size:['সিঙ্গেল/Single','ডাবল/Double'],sauce:['বারবিকিউ/BBQ','মেয়নেজ/Mayo']}},
  { id:6, img:'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80', cat:'burger', price:170, rating:'4.6', veg:false, spicy:false, bn:{name:'চিজ বার্গার',desc:'বিফ প্যাটি, ডাবল চিজ'}, en:{name:'Cheese Burger',desc:'Beef patty, double cheese'}, options:{size:['সিঙ্গেল/Single','ডাবল/Double']}},
  { id:7, img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80', cat:'healthy', price:220, rating:'4.7', veg:false, spicy:false, bn:{name:'গ্রিলড চিকেন + সালাদ',desc:'তাজা সালাদ ও গ্রিলড চিকেন'}, en:{name:'Grilled Chicken + Salad',desc:'Fresh greens with grilled chicken'}, options:{sauce:['হানি মাস্টার্ড/Honey Mustard','লেমন/Lemon'],extra:['অ্যাভোকাডো/Avocado','ফেটা চিজ/Feta']}},
  { id:8, img:'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&q=80', cat:'healthy', price:120, rating:'4.5', veg:true, spicy:false, bn:{name:'ডিমের পদ',desc:'অমলেট বা সিদ্ধ ডিম মিল'}, en:{name:'Egg Dishes',desc:'Omelette or boiled egg meal'}, options:{style:['অমলেট/Omelette','সিদ্ধ/Boiled'],extra:['ব্রেড/Bread','সালাদ/Salad']}},
  { id:9, img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80', cat:'healthy', price:100, rating:'4.4', veg:true, spicy:false, bn:{name:'ডাল + ভাত',desc:'মসুর ডাল ও সাদা ভাত'}, en:{name:'Dal + Rice',desc:'Lentils & steamed rice'}, options:{dal:['মসুর/Masoor','মুগ/Moog'],extra:['ভাজা পেঁয়াজ/Fried Onion','আচার/Pickle']}},
  { id:10, img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80', cat:'pizza', price:280, rating:'4.6', veg:true, spicy:false, bn:{name:'পিৎজা (মিডিয়াম)',desc:'টমেটো সস, মোজারেলা চিজ'}, en:{name:'Pizza (Medium)',desc:'Tomato sauce, mozzarella'}, options:{size:['স্মল/Small','মিডিয়াম/Medium','লার্জ/Large'],topping:['চিজ/Extra Cheese','মাশরুম/Mushroom']}},
  { id:11, img:'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&q=80', cat:'chicken', price:140, rating:'4.9', veg:false, spicy:true, bn:{name:'ফ্রাইড চিকেন',desc:'ক্রিসপি, গোল্ডেন ব্রাউন'}, en:{name:'Fried Chicken',desc:'Crispy golden brown'}, options:{piece:['২/2','৪/4','৬/6'],sauce:['বারবিকিউ/BBQ','মেয়নেজ/Mayo']}},
  { id:12, img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&q=80', cat:'chicken', price:160, rating:'4.7', veg:false, spicy:true, bn:{name:'চিকেন উইংস',desc:'স্পাইসি বাফালো সস'}, en:{name:'Chicken Wings',desc:'Spicy buffalo sauce wings'}, options:{piece:['৬/6','১২/12'],sauce:['বাফালো/Buffalo','হানি/Honey']}},
  { id:13, img:'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&q=80', cat:'snacks', price:130, rating:'4.5', veg:false, spicy:false, bn:{name:'স্যান্ডউইচ / শাওয়ারমা',desc:'ফ্রেশ ব্রেড, চিকেন, ভেজি'}, en:{name:'Sandwich / Shawarma',desc:'Fresh bread, chicken, veggies'}, options:{type:['স্যান্ডউইচ/Sandwich','শাওয়ারমা/Shawarma'],sauce:['গার্লিক/Garlic','চিলি/Chilli']}},
  { id:14, img:'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&q=80', cat:'snacks', price:50, rating:'4.2', veg:true, spicy:false, bn:{name:'প্যাকেজড স্ন্যাকস',desc:'চিপস, বিস্কিট, নুডলস'}, en:{name:'Packaged Snacks',desc:'Chips, biscuits, noodles'}, options:{type:['চিপস/Chips','নুডলস/Noodles','বিস্কিট/Biscuit']}},
  { id:15, img:'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80', cat:'premium', price:650, rating:'4.9', veg:false, spicy:false, bn:{name:'বিফ স্টেক / টি-বোন',desc:'প্রিমিয়াম গরুর স্টেক'}, en:{name:'Beef Steak (T-Bone)',desc:'Premium cut beef steak'}, options:{doneness:['মিডিয়াম/Medium','ওয়েল ডান/Well Done','রেয়ার/Rare'],sauce:['পেপার/Pepper','মাশরুম/Mushroom']}},
  { id:16, img:'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=400&q=80', cat:'premium', price:1200, rating:'4.9', veg:false, spicy:false, bn:{name:'সিফুড প্লেটার',desc:'লবস্টার, চিংড়ি, কাঁকড়া'}, en:{name:'Seafood Platter',desc:'Lobster, prawn, crab'}, options:{size:['সিঙ্গেল/Single','শেয়ার/Sharing'],extra:['গার্লিক বাটার/Garlic Butter','লেমন/Lemon']}},
  { id:17, img:'https://images.unsplash.com/photo-1529694157872-4e0c0f3b238b?w=400&q=80', cat:'premium', price:480, rating:'4.8', veg:false, spicy:true, bn:{name:'মাটন কাবাব / স্পেশাল গ্রিল',desc:'টেন্ডার মাটন কাবাব'}, en:{name:'Mutton Kebab / Special Grill',desc:'Tender mutton kebab'}, options:{piece:['৪/4','৬/6','৮/8'],extra:['নান/Naan','চাটনি/Chutney']}},
  { id:18, img:'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80', cat:'premium', price:800, rating:'4.7', veg:false, spicy:false, bn:{name:'সুশি / জাপানি ফুড',desc:'ফ্রেশ সুশি রোল'}, en:{name:'Sushi / Japanese Food',desc:'Fresh sushi rolls'}, options:{type:['স্যালমন/Salmon','টুনা/Tuna','ভেজ/Veg'],piece:['৬/6','১২/12']}},
  { id:19, img:'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=400&q=80', cat:'gourmet', price:550, rating:'4.8', veg:true, spicy:false, bn:{name:'চিজ প্লেটার',desc:'ইম্পোর্টেড চিজ কালেকশন'}, en:{name:'Cheese Platter',desc:'Imported cheese collection'}, options:{type:['ক্লাসিক/Classic','প্রিমিয়াম/Premium'],cracker:['ক্র্যাকার/Crackers','ব্রেড/Bread']}},
  { id:20, img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80', cat:'gourmet', price:380, rating:'4.7', veg:true, spicy:false, bn:{name:'অ্যাভোকাডো ডিশ',desc:'অলিভ অয়েল ও অ্যাভোকাডো'}, en:{name:'Avocado / Olive Dish',desc:'Olive oil & avocado'}, options:{style:['টোস্ট/Toast','সালাদ/Salad'],extra:['পোচড এগ/Poached Egg','ফেটা/Feta']}},
  { id:21, img:'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&q=80', cat:'gourmet', price:300, rating:'4.9', veg:true, spicy:false, bn:{name:'অর্গানিক মধু / ম্যাপেল সিরাপ',desc:'প্রিমিয়াম অর্গানিক মধু'}, en:{name:'Organic Honey / Maple Syrup',desc:'Premium organic honey'}, options:{type:['মধু/Honey','ম্যাপেল/Maple'],size:['ছোট/Small','বড়/Large']}},
  { id:22, img:'https://images.unsplash.com/photo-1464349095431-e9a21285b19c?w=400&q=80', cat:'dessert', price:180, rating:'4.9', veg:true, spicy:false, bn:{name:'প্রিমিয়াম কেক ও পেস্ট্রি',desc:'ফ্রেশ বেকড কেক'}, en:{name:'Premium Cakes & Pastries',desc:'Freshly baked cakes'}, options:{flavor:['চকলেট/Chocolate','ভ্যানিলা/Vanilla','রেড ভেলভেট/Red Velvet'],size:['স্লাইস/Slice','হোল/Whole']}},
  { id:23, img:'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&q=80', cat:'dessert', price:120, rating:'4.7', veg:true, spicy:false, bn:{name:'আইসক্রিম (ইম্পোর্টেড)',desc:'প্রিমিয়াম ব্র্যান্ড আইসক্রিম'}, en:{name:'Ice Cream (Imported)',desc:'Premium brand ice cream'}, options:{flavor:['ভ্যানিলা/Vanilla','চকলেট/Choco','স্ট্রবেরি/Strawberry'],size:['সিঙ্গেল/Single','ডাবল/Double']}},
  { id:24, img:art('🍡'), cat:'dessert', price:50, rating:'4.9', veg:true, spicy:false, bn:{name:'রসগোল্লা',desc:'নরম ছানার মিষ্টি'}, en:{name:'Rasgolla',desc:'Soft cottage cheese sweets'}, options:{qty:['২/2','৪/4','৬/6']}},
  { id:25, img:'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&q=80', cat:'drinks', price:40, rating:'5.0', veg:true, spicy:false, bn:{name:'কোলা ড্রিংক',desc:'ঠান্ডা কোলড্রিংকস'}, en:{name:'Cola Drink',desc:'Chilled cola refreshment'}, options:{size:['ছোট/Small','মাঝারি/Medium','বড়/Large']}},
  { id:26, img:'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80', cat:'drinks', price:60, rating:'4.8', veg:true, spicy:false, bn:{name:'লাচ্ছি',desc:'তাজা দই থেকে তৈরি'}, en:{name:'Lassi',desc:'Fresh yogurt drink'}, options:{flavor:['মিষ্টি/Sweet','আম/Mango','নোনতা/Salty']}},
  { id:27, img:'https://images.unsplash.com/photo-1546173159-315724a31696?w=400&q=80', cat:'drinks', price:160, rating:'4.8', veg:true, spicy:false, bn:{name:'মকটেইল / স্পেশালটি ড্রিংক',desc:'ফ্রেশ ফ্রুট মকটেইল'}, en:{name:'Mocktails / Specialty Drinks',desc:'Fresh fruit mocktails'}, options:{flavor:['মিন্ট লেমন/Mint Lemon','ট্রপিক্যাল/Tropical','বেরি/Berry'],size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:28, img:art('🍋'), cat:'drinks', price:45, rating:'4.6', veg:true, spicy:false, bn:{name:'লেমন সোডা',desc:'তাজা পরিবেশন'}, en:{name:'Lemon Soda',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:29, img:art('🍊'), cat:'drinks', price:45, rating:'4.6', veg:true, spicy:false, bn:{name:'অরেঞ্জ সফট ড্রিংক',desc:'তাজা পরিবেশন'}, en:{name:'Orange Soft Drink',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:30, img:art('💧'), cat:'drinks', price:20, rating:'4.6', veg:true, spicy:false, bn:{name:'মিনারেল ওয়াটার',desc:'তাজা পরিবেশন'}, en:{name:'Mineral Water',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:31, img:art('☕'), cat:'drinks', price:120, rating:'4.6', veg:true, spicy:false, bn:{name:'কোল্ড কফি',desc:'তাজা পরিবেশন'}, en:{name:'Cold Coffee',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:32, img:art('🥛'), cat:'drinks', price:60, rating:'4.6', veg:true, spicy:false, bn:{name:'বোরহানি',desc:'তাজা পরিবেশন'}, en:{name:'Borhani',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:33, img:art('🥭'), cat:'drinks', price:90, rating:'4.6', veg:true, spicy:false, bn:{name:'ম্যাংগো জুস',desc:'তাজা পরিবেশন'}, en:{name:'Mango Juice',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:34, img:art('🥤'), cat:'drinks', price:150, rating:'4.6', veg:true, spicy:false, bn:{name:'চকলেট মিল্কশেক',desc:'তাজা পরিবেশন'}, en:{name:'Chocolate Milkshake',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:35, img:art('🍹'), cat:'drinks', price:70, rating:'4.6', veg:true, spicy:false, bn:{name:'লেবু পুদিনা শরবত',desc:'তাজা পরিবেশন'}, en:{name:'Lemon Mint Cooler',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:36, img:art('🍛'), cat:'rice', price:320, rating:'4.6', veg:false, spicy:false, bn:{name:'কাচ্চি বিরিয়ানি',desc:'তাজা পরিবেশন'}, en:{name:'Kacchi Biryani',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:37, img:art('🍚'), cat:'rice', price:220, rating:'4.6', veg:false, spicy:false, bn:{name:'বিফ তেহারি',desc:'তাজা পরিবেশন'}, en:{name:'Beef Tehari',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:38, img:art('🥙'), cat:'snacks', price:80, rating:'4.6', veg:true, spicy:true, bn:{name:'ফুচকা',desc:'তাজা পরিবেশন'}, en:{name:'Fuchka',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:39, img:art('🥣'), cat:'snacks', price:70, rating:'4.6', veg:true, spicy:true, bn:{name:'চটপটি',desc:'তাজা পরিবেশন'}, en:{name:'Chotpoti',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:40, img:art('🍟'), cat:'snacks', price:100, rating:'4.6', veg:true, spicy:false, bn:{name:'ফ্রেঞ্চ ফ্রাই',desc:'তাজা পরিবেশন'}, en:{name:'French Fries',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:41, img:art('🥟'), cat:'snacks', price:160, rating:'4.6', veg:false, spicy:false, bn:{name:'চিকেন মোমো',desc:'তাজা পরিবেশন'}, en:{name:'Chicken Momo',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:42, img:art('🍮'), cat:'dessert', price:90, rating:'4.6', veg:true, spicy:false, bn:{name:'মিষ্টি দই',desc:'তাজা পরিবেশন'}, en:{name:'Mishti Doi',desc:'Served fresh'}, options:{size:['রেগুলার/Regular','লার্জ/Large']}},
  { id:43, cat:'dessert', price:120, rating:'4.7', veg:true, spicy:false, bn:{name:'রসমালাই',desc:'তাজা পরিবেশন'}, en:{name:'Rasmalai',desc:'Served fresh'}, options:{} },
  { id:44, cat:'dessert', price:60, rating:'4.7', veg:true, spicy:false, bn:{name:'গোলাপ জামুন',desc:'তাজা পরিবেশন'}, en:{name:'Gulab Jamun',desc:'Served fresh'}, options:{} },
  { id:45, cat:'dessert', price:60, rating:'4.7', veg:true, spicy:false, bn:{name:'চমচম',desc:'তাজা পরিবেশন'}, en:{name:'Chomchom',desc:'Served fresh'}, options:{} },
  { id:46, cat:'dessert', price:70, rating:'4.7', veg:true, spicy:false, bn:{name:'সন্দেশ',desc:'তাজা পরিবেশন'}, en:{name:'Sandesh',desc:'Served fresh'}, options:{} },
  { id:47, cat:'dessert', price:60, rating:'4.7', veg:true, spicy:false, bn:{name:'কালোজাম',desc:'তাজা পরিবেশন'}, en:{name:'Kalo Jam',desc:'Served fresh'}, options:{} },
  { id:48, cat:'dessert', price:50, rating:'4.7', veg:true, spicy:false, bn:{name:'জিলাপি',desc:'তাজা পরিবেশন'}, en:{name:'Jilapi',desc:'Served fresh'}, options:{} },
  { id:49, cat:'dessert', price:80, rating:'4.7', veg:true, spicy:false, bn:{name:'পায়েস',desc:'তাজা পরিবেশন'}, en:{name:'Payesh',desc:'Served fresh'}, options:{} },
  { id:50, cat:'dessert', price:80, rating:'4.7', veg:true, spicy:false, bn:{name:'ফিরনি',desc:'তাজা পরিবেশন'}, en:{name:'Firni',desc:'Served fresh'}, options:{} },
  { id:51, cat:'dessert', price:60, rating:'4.7', veg:true, spicy:false, bn:{name:'লাড্ডু',desc:'তাজা পরিবেশন'}, en:{name:'Laddu',desc:'Served fresh'}, options:{} },
  { id:52, cat:'dessert', price:100, rating:'4.7', veg:true, spicy:false, bn:{name:'গাজরের হালুয়া',desc:'তাজা পরিবেশন'}, en:{name:'Carrot Halwa',desc:'Served fresh'}, options:{} },
  { id:53, cat:'dessert', price:140, rating:'4.7', veg:true, spicy:false, bn:{name:'চকলেট ব্রাউনি',desc:'তাজা পরিবেশন'}, en:{name:'Chocolate Brownie',desc:'Served fresh'}, options:{} },
  { id:54, cat:'dessert', price:90, rating:'4.7', veg:true, spicy:false, bn:{name:'ডোনাট',desc:'তাজা পরিবেশন'}, en:{name:'Doughnut',desc:'Served fresh'}, options:{} },
  { id:55, cat:'dessert', price:160, rating:'4.7', veg:true, spicy:false, bn:{name:'ওয়াফল',desc:'তাজা পরিবেশন'}, en:{name:'Waffle',desc:'Served fresh'}, options:{} },
  { id:56, cat:'dessert', price:150, rating:'4.7', veg:true, spicy:false, bn:{name:'প্যানকেক',desc:'তাজা পরিবেশন'}, en:{name:'Pancake',desc:'Served fresh'}, options:{} },
  { id:57, cat:'dessert', price:90, rating:'4.7', veg:true, spicy:false, bn:{name:'ক্যারামেল পুডিং',desc:'তাজা পরিবেশন'}, en:{name:'Caramel Pudding',desc:'Served fresh'}, options:{} },
  { id:58, cat:'snacks', price:30, rating:'4.7', veg:true, spicy:false, bn:{name:'পরোটা',desc:'তাজা পরিবেশন'}, en:{name:'Paratha',desc:'Served fresh'}, options:{} },
  { id:59, cat:'snacks', price:40, rating:'4.7', veg:true, spicy:false, bn:{name:'নান রুটি',desc:'তাজা পরিবেশন'}, en:{name:'Naan',desc:'Served fresh'}, options:{} },
  { id:60, cat:'rice', price:140, rating:'4.7', veg:true, spicy:false, bn:{name:'খিচুড়ি',desc:'তাজা পরিবেশন'}, en:{name:'Khichuri',desc:'Served fresh'}, options:{} },
  { id:61, cat:'premium', price:450, rating:'4.7', veg:false, spicy:false, bn:{name:'ইলিশ মাছ',desc:'তাজা পরিবেশন'}, en:{name:'Hilsa Fish',desc:'Served fresh'}, options:{} },
  { id:62, cat:'chicken', price:220, rating:'4.7', veg:false, spicy:false, bn:{name:'চিকেন টিক্কা',desc:'তাজা পরিবেশন'}, en:{name:'Chicken Tikka',desc:'Served fresh'}, options:{} },
  { id:63, cat:'chicken', price:200, rating:'4.7', veg:false, spicy:false, bn:{name:'শিক কাবাব',desc:'তাজা পরিবেশন'}, en:{name:'Seekh Kebab',desc:'Served fresh'}, options:{} },
  { id:64, cat:'snacks', price:180, rating:'4.7', veg:true, spicy:false, bn:{name:'পাস্তা',desc:'তাজা পরিবেশন'}, en:{name:'Pasta',desc:'Served fresh'}, options:{} },
  { id:65, cat:'snacks', price:40, rating:'4.7', veg:true, spicy:false, bn:{name:'সমুচা',desc:'তাজা পরিবেশন'}, en:{name:'Samosa',desc:'Served fresh'}, options:{} },
  { id:66, cat:'snacks', price:20, rating:'4.7', veg:true, spicy:false, bn:{name:'সিঙ্গারা',desc:'তাজা পরিবেশন'}, en:{name:'Singara',desc:'Served fresh'}, options:{} },
  { id:67, cat:'snacks', price:90, rating:'4.7', veg:true, spicy:false, bn:{name:'স্প্রিং রোল',desc:'তাজা পরিবেশন'}, en:{name:'Spring Roll',desc:'Served fresh'}, options:{} },
  { id:68, cat:'snacks', price:150, rating:'4.7', veg:false, spicy:false, bn:{name:'হালিম',desc:'তাজা পরিবেশন'}, en:{name:'Haleem',desc:'Served fresh'}, options:{} },
  { id:69, cat:'chicken', price:260, rating:'4.7', veg:false, spicy:false, bn:{name:'বাটার চিকেন',desc:'তাজা পরিবেশন'}, en:{name:'Butter Chicken',desc:'Served fresh'}, options:{} },
];

// =================== DISCOUNT ===================
// ধরন অনুযায়ী ছাড় (%)
const CAT_OFF = { rice:12, burger:20, pizza:25, chicken:18, healthy:10, snacks:15, premium:8, gourmet:10, drinks:10, dessert:15 };
// আলাদা কোনো খাবারে অন্য ছাড় দিতে এখানে লিখুন  id: শতাংশ  (0 = ছাড় নেই)
const ITEM_OFF = {
  36:10, 37:15, 43:20, 44:20, 45:18, 46:18, 52:12, 53:22, 54:25,   // কাচ্চি, তেহারি, মিষ্টি, ব্রাউনি, ডোনাট
  11:22, 12:20, 38:10, 39:10, 40:20, 41:18,                        // চিকেন ও স্ন্যাকস
  16:12, 15:10, 61:5,                                              // প্রিমিয়াম
  30:0, 25:5, 29:5, 34:18, 31:15                                   // ড্রিংকস
};
for (const f of foods) {
  const off = ITEM_OFF[f.id] ?? CAT_OFF[f.cat] ?? 0;
  f.oldPrice = f.price;
  f.price = Math.round(f.price * (1 - off / 100));
  f.off = off;
}

// =================== REAL FOOD PHOTOS ===================
// public/img/<id>.jpg থাকলে সেটা, না থাকলে উইকিপিডিয়া/Commons এর ফটো
const noPhoto = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><rect width="400" height="260" fill="#eee4df"/></svg>');
const fallbackImg = new Map();
for (const f of foods) { fallbackImg.set(f.id, f.img && !f.img.startsWith('data:') ? f.img : null); f.img = '/img/' + f.id; }
let photoJob = null;
const loadPhotos = () => photoJob || (photoJob = resolvePhotos([...fallbackImg.keys()])
  .catch(e => { log('[IMG] ' + e.message); setTimeout(() => { photoJob = null; }, 30000); return {}; }));

app.get('/img/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!fallbackImg.has(id)) return res.status(404).end();
  const local = ['jpg', 'jpeg', 'png', 'webp'].map(x => path.join(__dirname, 'public', 'img', `${id}.${x}`)).find(p => fs.existsSync(p));
  if (local) return res.sendFile(local);
  const url = (await loadPhotos())[id] || fallbackImg.get(id);
  if (url) return res.redirect(302, url);
  res.setHeader('Content-Type', 'image/svg+xml');
  res.end(decodeURIComponent(noPhoto.split(',')[1]));
});

// =================== AUTH ===================

// ইমেইল ছোট হাতের অক্ষরে, ফোন 01XXXXXXXXX আকারে
function normId(v) {
  if (typeof v !== 'string') return '';
  const s = v.trim().replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d));
  if (s.includes('@')) return s.toLowerCase();
  return s.replace(/[\s-]/g, '').replace(/^\+?88(?=01)/, '');
}
const findUser = id => db.prepare('SELECT * FROM users WHERE lower(identifier) = ? ORDER BY identifier = ? DESC').get(id.toLowerCase(), id);

const pending = new Map(); // OTP যাচাই না হওয়া পর্যন্ত একাউন্ট তৈরি হয় না

app.post('/api/auth/signup', async (req, res) => {
  const { password } = req.body;
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const identifier = normId(req.body.identifier);
  if (!name || !identifier || !password) return res.status(400).json({ error: 'সব তথ্য দিন' });
  if (typeof password !== 'string') return res.status(400).json({ error: 'ভুল তথ্য' });
  if (password.length < 6) return res.status(400).json({ error: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষর হতে হবে' });
  const isEmail = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(identifier);
  if (!isEmail && !/^01[3-9]\d{8}$/.test(identifier)) return res.status(400).json({ error: 'সঠিক ইমেইল বা মোবাইল নম্বর দিন' });
  if (findUser(identifier)) return res.status(409).json({ error: 'এই ইমেইল/ফোন দিয়ে আগেই একাউন্ট আছে' });
  if (Date.now() - (otpSent.get(identifier) || 0) < 60000) return res.status(429).json({ error: '১ মিনিট পর আবার চেষ্টা করুন' });

  otpSent.set(identifier, Date.now());
  const otp = crypto.randomInt(100000, 1000000).toString();
  pending.set(identifier, { name, hash: hashPw(password), otp, type: isEmail ? 'email' : 'phone', expires: Date.now() + 10 * 60 * 1000, tries: 0 });
  try {
    await deliverOtp(identifier, otp);
  } catch (e) {
    console.error('[OTP]', e.message);
    pending.delete(identifier);
    otpSent.delete(identifier);
    return res.status(502).json({ error: 'OTP পাঠানো যায়নি' });
  }
  res.json({ success: true, otpRequired: true, identifier });
});

app.post('/api/auth/signup/verify', (req, res) => {
  const identifier = normId(req.body.identifier);
  const p = pending.get(identifier);
  if (!p || Date.now() > p.expires) return res.status(400).json({ error: 'OTP পাঠানো হয়নি বা মেয়াদ শেষ' });
  if (++p.tries > 5) return res.status(429).json({ error: 'অনেকবার ভুল হয়েছে, নতুন OTP নিন' });
  if (p.otp !== String(req.body.otp || '').trim()) return res.status(400).json({ error: 'ভুল OTP কোড' });
  pending.delete(identifier);
  if (findUser(identifier)) return res.status(409).json({ error: 'এই ইমেইল/ফোন দিয়ে আগেই একাউন্ট আছে' });

  const userId = 'USR-' + Date.now();
  db.prepare('INSERT INTO users (id, name, identifier, type, password) VALUES (?, ?, ?, ?, ?)')
    .run(userId, p.name, identifier, p.type, p.hash);
  const token = 'tok_' + crypto.randomBytes(24).toString('hex');
  db.prepare('INSERT INTO sessions (token, identifier) VALUES (?, ?)').run(token, identifier);
  log(`\n[NEW ACCOUNT] ${p.name} | ${identifier}`);
  res.json({ success: true, token, user: { id: userId, name: p.name, identifier } });
});

app.post('/api/auth/login', (req, res) => {
  const identifier = normId(req.body.identifier);
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  if (!identifier || !password) return res.status(400).json({ error: 'তথ্য দিন' });

  const user = findUser(identifier);
  // পুরনো একাউন্টের পাসওয়ার্ড trim করে সেভ হয়েছিল, তাই দুটোই চেক
  if (!user || !(checkPw(password, user.password) || checkPw(password.trim(), user.password))) return res.status(401).json({ error: 'ভুল ইমেইল/ফোন বা পাসওয়ার্ড' });

  if (!user.password.startsWith('s$')) db.prepare('UPDATE users SET password = ? WHERE id = ?').run(hashPw(password), user.id);
  const token = 'tok_' + crypto.randomBytes(24).toString('hex');
  db.prepare('INSERT INTO sessions (token, identifier) VALUES (?, ?)').run(token, user.identifier);

  log(`\n✅ লগইন: ${user.name} | ${identifier}`);
  res.json({ success: true, token, user: { id: user.id, name: user.name, identifier: user.identifier } });
});

app.post('/api/auth/logout', (req, res) => {
  const token = req.headers['authorization']?.replace('Bearer ', '');
  if (token) db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  res.json({ success: true });
});

// =================== FORGOT PASSWORD / OTP ===================

app.post('/api/auth/forgot-password', async (req, res) => {
  let identifier = normId(req.body.identifier);
  if (!identifier) return res.status(400).json({ error: 'ইমেইল বা মোবাইল নম্বর দিন' });

  const user = findUser(identifier);
  if (!user) return res.status(404).json({ error: 'এই ইমেইল/মোবাইল দিয়ে কোনো একাউন্ট নেই' });
  identifier = user.identifier;

  if (Date.now() - (otpSent.get(identifier) || 0) < 60000) return res.status(429).json({ error: '১ মিনিট পর আবার চেষ্টা করুন' });
  otpSent.set(identifier, Date.now());
  const otp = crypto.randomInt(100000, 1000000).toString();
  db.prepare('INSERT OR REPLACE INTO otp_store (identifier, otp, expires_at) VALUES (?, ?, ?)')
    .run(identifier, otp, Date.now() + 10 * 60 * 1000);
  otpTries.delete(identifier);
  try {
    await deliverOtp(identifier, otp);
  } catch (e) {
    console.error('[OTP]', e.message);
    otpSent.delete(identifier);
    return res.status(502).json({ error: 'OTP পাঠানো যায়নি' });
  }
  res.json({ success: true });
});

app.post('/api/auth/verify-otp', (req, res) => {
  const identifier = findUser(normId(req.body.identifier))?.identifier;
  const otp = String(req.body.otp || '').trim();
  if (!identifier || !otp) return res.status(400).json({ error: 'তথ্য অসম্পূর্ণ' });

  const stored = db.prepare('SELECT * FROM otp_store WHERE identifier = ?').get(identifier);
  if (!stored) return res.status(400).json({ error: 'OTP পাঠানো হয়নি বা মেয়াদ শেষ' });
  if (Date.now() > stored.expires_at) {
    db.prepare('DELETE FROM otp_store WHERE identifier = ?').run(identifier);
    return res.status(400).json({ error: 'OTP এর মেয়াদ শেষ হয়ে গেছে, আবার চেষ্টা করুন' });
  }
  const tries = (otpTries.get(identifier) || 0) + 1;
  otpTries.set(identifier, tries);
  if (tries > 5) return res.status(429).json({ error: 'অনেকবার ভুল হয়েছে, নতুন OTP নিন' });
  if (stored.otp !== otp) return res.status(400).json({ error: 'ভুল OTP কোড' });

  db.prepare('DELETE FROM otp_store WHERE identifier = ?').run(identifier);
  const resetToken = 'rst_' + crypto.randomBytes(24).toString('hex');
  db.prepare('INSERT INTO reset_tokens (token, identifier, expires_at) VALUES (?, ?, ?)')
    .run(resetToken, identifier, Date.now() + 5 * 60 * 1000);

  log(`\n✅ OTP যাচাই সফল: ${identifier}`);
  res.json({ success: true, resetToken });
});

app.post('/api/auth/reset-password', (req, res) => {
  const identifier = findUser(normId(req.body.identifier))?.identifier;
  const { resetToken, newPassword } = req.body;
  if (!identifier || typeof resetToken !== 'string' || typeof newPassword !== 'string') return res.status(400).json({ error: 'তথ্য অসম্পূর্ণ' });
  if (newPassword.length < 6) return res.status(400).json({ error: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষর হতে হবে' });

  const tokenData = db.prepare('SELECT * FROM reset_tokens WHERE token = ?').get(resetToken);
  if (!tokenData || tokenData.identifier !== identifier) return res.status(400).json({ error: 'অবৈধ রিসেট টোকেন' });
  if (Date.now() > tokenData.expires_at) {
    db.prepare('DELETE FROM reset_tokens WHERE token = ?').run(resetToken);
    return res.status(400).json({ error: 'রিসেট সেশনের মেয়াদ শেষ, আবার চেষ্টা করুন' });
  }

  db.prepare('UPDATE users SET password = ? WHERE identifier = ?').run(hashPw(newPassword), identifier);
  db.prepare('DELETE FROM sessions WHERE identifier = ?').run(identifier);
  db.prepare('DELETE FROM reset_tokens WHERE token = ?').run(resetToken);
  log(`\n🔐 পাসওয়ার্ড পরিবর্তন সফল: ${identifier}`);

  res.json({ success: true, message: 'পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে' });
});

// =================== HELPER ===================

function getUser(req) {
  const token = req.headers['authorization']?.replace('Bearer ', '');
  if (!token) return null;
  const session = db.prepare('SELECT identifier FROM sessions WHERE token = ?').get(token);
  if (!session) return null;
  return db.prepare('SELECT * FROM users WHERE identifier = ?').get(session.identifier) || null;
}

app.get('/api/auth/me', (req, res) => {
  const user = getUser(req);
  if (!user) return res.status(401).json({ error: 'লগইন করুন' });
  res.json({ id: user.id, name: user.name, identifier: user.identifier });
});

// =================== FOODS ===================

app.get('/api/foods', (req, res) => {
  const { cat, search } = req.query;
  let result = foods;
  if (cat && cat !== 'all') result = result.filter(f => f.cat === cat);
  if (search) result = result.filter(f =>
    f.en.name.toLowerCase().includes(search.toLowerCase()) || f.bn.name.includes(search)
  );
  res.json(result);
});

app.get('/api/foods/:id', (req, res) => {
  const food = foods.find(f => f.id === parseInt(req.params.id));
  if (!food) return res.status(404).json({ error: 'Not found' });
  res.json(food);
});

// =================== ORDERS ===================

app.post('/api/order', (req, res) => {
  const { customer } = req.body;
  if (!Array.isArray(req.body.items) || !req.body.items.length) return res.status(400).json({ error: 'No items' });
  const items = [];
  for (const i of req.body.items) {
    const f = foods.find(x => x.id === Number(i && i.id));
    const qty = Number(i && i.qty);
    if (!f || !Number.isInteger(qty) || qty < 1 || qty > 99) return res.status(400).json({ error: 'ভুল আইটেম' });
    items.push({ id: f.id, name: f.en.name, price: f.price, qty, opts: i.opts || {} });
  }
  if (!customer || !String(customer.name || '').trim() || !String(customer.address || '').trim() || !/^01[3-9]\d{8}$/.test(customer.phone))
    return res.status(400).json({ error: 'ডেলিভারি তথ্য সঠিক নয়' });

  const user = getUser(req);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = subtotal + 40;
  const orderId = 'ORD-' + Date.now();
  const timestamp = new Date().toISOString();

  // DB তে order সেভ করো
  db.prepare(`
    INSERT INTO orders (order_id, items, customer, subtotal, total, user_id, user_identifier, timestamp)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    orderId,
    JSON.stringify(items),
    customer ? JSON.stringify(customer) : null,
    subtotal,
    total,
    user ? user.id : null,
    user ? user.identifier : null,
    timestamp
  );

  const line = '='.repeat(50);
  const out = [
    '',
    line,
    `[ORDER] ${orderId}`,
    `[TIME]  ${new Date(timestamp).toLocaleString('bn-BD')}`,
    customer ? `[NAME]  ${customer.name}` : '',
    customer ? `[PHONE] ${customer.phone}` : '',
    customer ? `[ADDR]  ${customer.address}` : '',
    customer && customer.note ? `[NOTE]  ${customer.note}` : '',
    user ? `[USER]  ${user.name} (${user.identifier})` : '',
    '',
    '[ITEMS]',
    ...items.map(item => `   * ${item.name} x${item.qty} = ${item.price * item.qty} BDT`),
    '',
    `[SUB]   ${subtotal} BDT`,
    `[DEL]   40 BDT`,
    `[TOTAL] ${total} BDT`,
    line,
    ''
  ].filter(l => l !== null);

  process.stdout.write(Buffer.from(out.join('\n'), 'utf8'));

  res.json({ success: true, orderId, total, timestamp });
});

app.get('/api/orders/my', (req, res) => {
  const user = getUser(req);
  if (!user) return res.status(401).json({ error: 'লগইন করুন' });

  const rows = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY timestamp DESC').all(user.id);
  const myOrders = rows.map(row => ({
    ...row,
    orderId: row.order_id,
    items: JSON.parse(row.items),
    customer: row.customer ? JSON.parse(row.customer) : null
  }));

  res.json(myOrders);
});

app.get('/api/orders/:orderId', (req, res) => {
  const user = getUser(req);
  if (!user) return res.status(401).json({ error: 'লগইন করুন' });
  const row = db.prepare('SELECT * FROM orders WHERE order_id = ?').get(req.params.orderId);
  if (!row || row.user_id !== user.id) return res.status(404).json({ error: 'অর্ডার পাওয়া যায়নি' });

  res.json({
    ...row,
    orderId: row.order_id,
    items: JSON.parse(row.items),
    customer: row.customer ? JSON.parse(row.customer) : null
  });
});

// Cancel order
app.post('/api/orders/:orderId/cancel', (req, res) => {
  const user = getUser(req);
  if (!user) return res.status(401).json({ error: 'লগইন করুন' });

  const row = db.prepare('SELECT * FROM orders WHERE order_id = ?').get(req.params.orderId);
  if (!row) return res.status(404).json({ error: 'অর্ডার পাওয়া যায়নি' });
  if (row.user_id !== user.id) return res.status(403).json({ error: 'অনুমতি নেই' });
  if (row.status === 'cancelled') return res.status(400).json({ error: 'ইতোমধ্যে বাতিল হয়েছে' });
  if (row.status === 'delivered') return res.status(400).json({ error: 'ডেলিভারি হয়ে গেছে, বাতিল সম্ভব নয়' });
  if (row.status === 'out_for_delivery') return res.status(400).json({ error: 'ডেলিভারিতে আছে, বাতিল সম্ভব নয়' });

  db.prepare('UPDATE orders SET status = ? WHERE order_id = ?').run('cancelled', req.params.orderId);
  res.json({ success: true });
});

// =================== AI AGENT ===================
const chatHits = new Map();
// বাংলিশ (ইংরেজি অক্ষরে বাংলা) চেনার শব্দ
const BANGLISH = /\b(ki|kiki|koto|koi|kothay|ache|ase|achhe|nai|pawa|paoa|pabo|paben|jai|jay|jabe|khabo|khete|khabar|chai|lagbe|dam|daam|taka|takar|moddhe|vitore|bhitore|kom|amar|ami|apni|apnar|apnader|tomader|ekhane|aikhane|akhane|kemon|kivabe|kibhabe|hobe|den|dao|din|bolo|bolen|vai|bhai|kono|konta|gula|gulo|jhal|misti|mishti|thanda|nasta|batil|korbo|korte|valo|bhalo|sosta|assalamu|salam)\b/;

// ইংলিশ বাক্য চেনার শব্দ
const ENGLISH = /\b(what|whats|how|much|many|where|when|which|who|why|can|could|do|does|is|are|am|the|have|has|i|my|me|you|your|please|show|want|need|give|tell|price|cost|under|below|within|cheap|cheapest|spicy|available|order|cancel|delivery|contact|offers?|discounts?|hi|hello|hey|thanks?|any|some|of|for|with)\b/;

// শব্দ মেলানো: ইংরেজি শব্দ পুরো মিলতে হবে ("price" এর ভেতরের "rice" ধরবে না)
const hasWord = (q, words) => words.some(w => /^[a-z ]+$/.test(w) ? new RegExp(`\\b${w}s?\\b`).test(q) : q.includes(w));

const CATS = {
  drinks: ['drink', 'juice', 'thanda', 'paniyo', 'ড্রিংক', 'ঠান্ডা', 'পানীয়', 'জুস'],
  rice: ['biryani', 'rice', 'vat', 'bhat', 'বিরিয়ানি', 'রাইস', 'ভাত'],
  burger: ['burger', 'বার্গার'],
  pizza: ['pizza', 'পিৎজা', 'পিজা'],
  chicken: ['chicken', 'murgi', 'চিকেন', 'মুরগি'],
  dessert: ['dessert', 'sweet', 'misti', 'mishti', 'মিষ্টি'],
  snacks: ['snack', 'nasta', 'স্ন্যাক', 'নাস্তা']
};
const CAT_BN = { rice: 'ভাত ও বিরিয়ানি', burger: 'বার্গার', pizza: 'পিৎজা', chicken: 'চিকেন', healthy: 'হেলদি খাবার', snacks: 'নাস্তা', premium: 'প্রিমিয়াম', gourmet: 'গুরমে', drinks: 'ড্রিংকস', dessert: 'মিষ্টি ও ডেজার্ট' };
const CAT_EN = { rice: 'Rice & Biryani', burger: 'Burger', pizza: 'Pizza', chicken: 'Chicken', healthy: 'Healthy', snacks: 'Snacks', premium: 'Premium', gourmet: 'Gourmet', drinks: 'Drinks', dessert: 'Dessert' };

function localReply(text, bn) {
  const q = text
    .replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d))
    .replace(/\b(chiken|chikken|cicken)\b/g, 'chicken')
    .replace(/\b(biriyani|biriani|briyani)\b/g, 'biryani')
    .replace(/\b(bargar|berger)\b/g, 'burger')
    .replace(/\b(piza|pizja)\b/g, 'pizza')
    .replace(/\b(fuska|phuchka|fuchka)\b/g, 'fuchka');
  const has = (...w) => hasWord(q, w);
  const list = a => a.slice(0, 8).map(f => `${bn ? f.bn.name : f.en.name} ৳${f.price}`).join('\n');

  if (has('cancel', 'batil', 'বাতিল')) return bn ? 'লগইন করে "অর্ডার" থেকে বাতিল করতে পারবেন, ডেলিভারিতে বের হওয়ার আগে পর্যন্ত।' : 'Log in and open Orders to cancel before it goes out for delivery.';
  if (has('delivery', 'charge', 'ডেলিভারি', 'চার্জ')) return bn ? 'ডেলিভারি চার্জ ৪০ টাকা।' : 'Delivery charge is ৳40.';
  if (has('contact', 'phone', 'number', 'whatsapp', 'jogajog', 'যোগাযোগ', 'নম্বর')) return 'WhatsApp: 01829451260';

  const amount = q.match(/\d+/);
  const budget = amount ? Number(amount[0]) : 0;
  const cat = Object.keys(CATS).find(c => has(...CATS[c]));

  // নির্দিষ্ট খাবারের নাম লিখলে (যেমন "kacchi koto", "fuchka ache?")
  const words = q.split(/[^a-z\u0980-\u09ff]+/).filter(w => w.length > 2);
  const generic = ['set', 'meal', 'dish', 'food', 'special', 'with', 'and', 'egg', 'soft', 'drink', 'মিল', 'সেট', 'স্পেশাল', 'ড্রিংক'];
  const scored = foods.map(f => {
    const names = `${f.en.name} ${f.bn.name}`.toLowerCase().split(/[^a-z\u0980-\u09ff]+/);
    return { f, n: words.filter(w => !generic.includes(w) && names.includes(w)).length };
  });
  const best = Math.max(...scored.map(x => x.n));
  let found = best ? scored.filter(x => x.n === best).map(x => x.f) : cat ? foods.filter(f => f.cat === cat) : null;

  if (found) {
    if (budget) found = found.filter(f => f.price <= budget);
    return found.length ? list(found) : (bn ? 'এই বাজেটে কিছু নেই।' : 'Nothing within that budget.');
  }
  if (budget) {
    const fit = foods.filter(f => f.price <= budget).sort((a, b) => b.price - a.price);
    return fit.length ? list(fit) : (bn ? 'এই বাজেটে কিছু নেই।' : 'Nothing within that budget.');
  }
  if (has('veg', 'vegetable', 'niramish', 'ভেজ', 'নিরামিষ')) return list(foods.filter(f => f.veg));
  if (has('spicy', 'jhal', 'ঝাল')) return list(foods.filter(f => f.spicy));
  if (has('offer', 'discount', 'chhar', 'ছাড়', 'অফার')) return list([...foods].sort((a, b) => b.off - a.off));
  if (has('sosta', 'cheap', 'kom dam', 'kom dame', 'সস্তা', 'কম দাম')) return list([...foods].sort((a, b) => a.price - b.price));

  // "kiki pawa jai", "menu", "ki ki ache"
  if (has('menu', 'kiki', 'ki ki', 'khabar', 'ki ache', 'ki ase', 'ki pawa', 'food', 'available', 'what do you have', 'মেনু', 'কী কী', 'কি কি', 'খাবার', 'কী আছে', 'কি আছে', 'পাওয়া যায়')) {
    const rows = Object.entries(bn ? CAT_BN : CAT_EN).map(([c, name]) => {
      const min = Math.min(...foods.filter(f => f.cat === c).map(f => f.price));
      return bn ? `• ${name} (৳${min} থেকে)` : `• ${name} (from ৳${min})`;
    });
    return (bn ? 'আমাদের এখানে পাবেন:\n' : 'We serve:\n') + rows.join('\n') + (bn ? '\nকোনটা দেখতে চান? যেমন লিখুন: "burger" বা "200 takar moddhe"' : '\nWhich would you like? Try "burger" or "under 200".');
  }
  if (has('hi', 'hello', 'hey', 'salam', 'assalamu', 'হাই', 'হ্যালো', 'সালাম')) return bn ? 'ওয়ালাইকুম আসসালাম! কী খেতে চান?' : 'Hello! What would you like to eat?';

  return bn ? 'মেনু, দাম, বাজেট, ডেলিভারি বা অর্ডার বাতিল নিয়ে জিজ্ঞেস করুন।' : 'Ask me about the menu, prices, budget, delivery or cancelling.';
}
app.post('/api/chat', async (req, res) => {
  const msg = String(req.body.message || '').slice(0, 300).trim();
  if (!msg) return res.status(400).json({ error: 'empty' });
  const low = msg.toLowerCase();
  // যে ভাষায় লিখবে সেই ভাষায় উত্তর: বাংলা/বাংলিশ হলে বাংলা, ইংলিশ হলে ইংলিশ।
  // শুধু খাবারের নাম বা সংখ্যা লিখলে সাইটের ভাষা অনুযায়ী।
  const bn = /[\u0980-\u09ff]/.test(msg) || BANGLISH.test(low) || (!ENGLISH.test(low) && req.body.lang !== 'en');
  const key = process.env.ANTHROPIC_API_KEY;
  const now = Date.now(), hits = (chatHits.get(req.ip) || []).filter(t => now - t < 60000);
  if (key && hits.length < 10) {
    chatHits.set(req.ip, [...hits, now]);
    try {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 400,
          system: `You are BiteRUSH's food assistant. Reply briefly in ${bn ? 'Bangla script' : 'English'}. Users often type Bangla in English letters (Banglish), e.g. "ki ki pawa jay"; understand it and answer in Bangla script. Delivery ৳40. WhatsApp 01829451260. Only use this menu: ` + foods.map(f => `${f.en.name} ৳${f.price}`).join('; '),
          messages: [{ role: 'user', content: msg }] }),
        signal: AbortSignal.timeout(15000)
      });
      const d = await r.json();
      const text = (d.content || []).map(c => c.text || '').join('');
      if (text) return res.json({ reply: text });
    } catch (e) { log('[CHAT] ' + e.message); }
  }
  res.json({ reply: localReply(low, bn) });
});

// =================== START ===================

app.listen(PORT, () => {
  console.log(`\n[OK] BiteRUSH started with SQLite!`);
  console.log(`[DB] Database file: ${dbPath}`);
  console.log(`[>>] Browser: http://localhost:${PORT}`);
  console.log(`[>>] Features: Signup/Login, Order Tracking, Terminal Logs\n`);
});
