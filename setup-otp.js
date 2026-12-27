// Gmail OTP চালু করার সেটআপ: node setup-otp.js
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
const rl = require('readline').createInterface({ input: process.stdin, output: process.stdout });
const ask = q => new Promise(r => rl.question(q, r));
(async () => {
  const user = (await ask('আপনার Gmail ঠিকানা: ')).trim();
  const pass = (await ask('Gmail App Password (১৬ অক্ষর): ')).replace(/\s/g, '');
  rl.close();
  try {
    await nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user, pass } })
      .sendMail({ from: `BiteRUSH <${user}>`, to: user, subject: 'BiteRUSH টেস্ট', text: 'OTP সেটআপ ঠিক আছে।' });
  } catch (e) {
    console.log('হয়নি: ' + e.message);
    process.exitCode = 1;
    return;
  }
  const file = path.join(__dirname, '.env');
  const keep = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split('\n').filter(l => l && !/^SMTP_(USER|PASS)=/.test(l)) : [];
  fs.writeFileSync(file, [...keep, 'SMTP_USER=' + user, 'SMTP_PASS=' + pass, ''].join('\n'));
  console.log('হয়ে গেছে! ইনবক্স দেখুন, তারপর চালান: node server.js');
})();
