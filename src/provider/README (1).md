# 🎉 Eventoria – লোকাল ইভেন্ট খোঁজার সহজ সমাধান

**Eventoria** হল একটি আধুনিক ও রেসপন্সিভ ওয়েব অ্যাপ্লিকেশন, যেখানে ব্যবহারকারীরা লোকাল ইভেন্ট খুঁজে পেতে, বিস্তারিত জানতে ও বুক করতে পারবেন সহজেই। এটি তৈরি করা হয়েছে React 19, Firebase, Vite এবং Tailwind CSS ব্যবহার করে।

---

## 🔗 লাইভ লিংক

🌐 [Live Site দেখুন](https://your-live-link.netlify.app)

---

## ✨ ফিচারসমূহ

- 🔐 Firebase Authentication (লগইন, রেজিস্ট্রেশন, পাসওয়ার্ড রিসেট)
- 🗂️ ইভেন্ট লিস্টিং (ডেটা JSON ফাইলে সংরক্ষিত)
- 📝 রেজার্ভেশন ফর্ম
- 🧑 প্রোফাইল এডিট (নাম ও ছবি)
- 📊 রিসপন্সিভ ও SEO ফ্রেন্ডলি পেজ (React Helmet)
- 📈 Success Stats এবং চার্ট (অপশনাল)
- 🧭 React Router v7 ভিত্তিক রাউটিং
- 💬 Toast Notification (react-toastify)
- 🎠 ইভেন্ট স্লাইডার (Swiper.js)
- ❌ 404 পেজ
- 🧩 DaisyUI কম্পোনেন্ট

---

## ⚙️ ইন্সটলেশন গাইড

1. **প্রোজেক্ট ক্লোন করুন**
   ```bash
   git clone https://github.com/your-username/eventoria.git
   cd eventoria
   ```

2. **ডিপেন্ডেন্সি ইন্সটল করুন**
   ```bash
   npm install
   ```

3. **ডেভেলপমেন্ট সার্ভার চালু করুন**
   ```bash
   npm run dev
   ```

4. **প্রোডাকশন বিল্ড তৈরি করুন**
   ```bash
   npm run build
   ```

---

## 🔐 Firebase কনফিগারেশন

1. [Firebase Console](https://console.firebase.google.com/) এ যান
2. একটি প্রোজেক্ট তৈরি করুন এবং **Email/Password Auth** চালু করুন
3. নিচের মতো করে `firebase.config.js` ফাইলে আপনার কনফিগারেশন যুক্ত করুন:

```js
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-app-id",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

---

## 🗃️ প্রোজেক্ট স্ট্রাকচার

```
src/
├── assets/
├── components/
├── context/
├── hooks/
├── layout/
├── pages/
├── routes/
├── App.jsx
└── main.jsx
```

---

## 🧰 ব্যবহৃত টেকনোলজি

| টুল/লাইব্রেরি          | ব্যবহার                             |
|------------------------|-------------------------------------|
| **React 19**           | ফ্রন্টএন্ড লাইব্রেরি                |
| **React Router v7**    | ক্লায়েন্ট-সাইড রাউটিং              |
| **Firebase v11**       | Authentication ও ডেটা ম্যানেজমেন্ট |
| **Tailwind CSS 4.1**   | ইউটিলিটি ফার্স্ট CSS ফ্রেমওয়ার্ক   |
| **DaisyUI**            | UI কম্পোনেন্ট লাইব্রেরি            |
| **Swiper.js**          | স্লাইডার ও ক্যারোসেল               |
| **React Toastify**     | Toast Notification                  |
| **React Helmet**       | ডাইনামিক পেজ টাইটেল               |
| **Vite**               | দ্রুত SPA বিল্ড টুল                |

---

## 🧑‍💻 ডেভেলপার

- **তোমার নাম**  
- 📧 Email: your@email.com  
- 🌐 [GitHub](https://github.com/your-username)

---

## 📃 লাইসেন্স

এই প্রোজেক্টটি [MIT License](LICENSE) এর অধীনে মুক্তভাবে ব্যবহারযোগ্য।

---

## ⭐ সাপোর্ট করতে চাইলে

- এই রেপোজিটরিটি ⭐ দিয়ে সাপোর্ট করুন
- অন্যদের সঙ্গে শেয়ার করুন