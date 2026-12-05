# KundaFresh – Production Starter (Firebase)

ಈ ಪ್ಯಾಕೇಜ್‌ನಲ್ಲಿ Customer, Admin, Shop ಮತ್ತು Rider ಗಾಗಿ ಪ್ರತ್ಯೇಕ HTML ಪುಟಗಳು ಹಾಗೂ CSS/JS ಫೋಲ್ಡರ್‌ಗಳಿವೆ.

## Folder structure
```
KundaFresh_Production_Starter/
├── index.html
├── login.html
├── admin.html
├── shop.html
├── rider.html
├── manifest.json
├── firestore.rules
├── README_KN.md
├── css/
│   └── style.css
└── js/
    ├── firebase-config.js
    ├── common.js
    ├── customer.js
    ├── login.js
    ├── staff.js
    ├── admin.js
    ├── shop.js
    └── rider.js
```

## Setup – ಕ್ರಮವಾಗಿ ಮಾಡಿ

1. Firebase Console ನಲ್ಲಿ **KundaFresh ಗಾಗಿ ಹೊಸ project** ರಚಿಸಿ. HUDKO Reels project ಬಳಸಬೇಡಿ.
2. Project settings → Your apps → Web app ರಚಿಸಿ. ಅಲ್ಲಿ ಸಿಗುವ config ಅನ್ನು `js/firebase-config.js` ಒಳಗೆ ಹಾಕಿ.
3. Authentication → Sign-in method ನಲ್ಲಿ **Email/Password** ಮತ್ತು **Anonymous** enable ಮಾಡಿ.
4. Firestore Database ರಚಿಸಿ.
5. Firestore → Rules ನಲ್ಲಿ `firestore.rules` ಫೈಲ್‌ನ ಸಂಪೂರ್ಣ ನಿಯಮಗಳನ್ನು paste ಮಾಡಿ → Publish.
6. Authentication → Users ನಲ್ಲಿ Admin, Shop, Rider ಗಾಗಿ ಮೂರು Email/Password users ರಚಿಸಿ.
7. ಪ್ರತಿ user ರಚಿಸಿದ ನಂತರ ಅದರ UID copy ಮಾಡಿ. Firestore ನಲ್ಲಿ `users` collection ರಚಿಸಿ; Document ID ಆಗಿ UID ಬಳಸಿ. Document field:
   - Admin user: `role` (string) = `admin`
   - Shop user: `role` (string) = `shop`
   - Rider user: `role` (string) = `rider`
   ಈ role document ಅನ್ನು Admin SDK/Console ಮೂಲಕ ಮಾತ್ರ ಸೃಷ್ಟಿಸಿ. App ಮೂಲಕ role ಬದಲಾಯಿಸಲು ಅವಕಾಶ ಇಲ್ಲ.
8. `js/common.js` ಒಳಗಿನ `ADMIN_WHATSAPP` ಅನ್ನು ನಿಮ್ಮ WhatsApp Business ಸಂಖ್ಯೆಗೆ ಬದಲಿಸಿ. ಉದಾ: `91` + 10 digit; `+`, space ಬೇಡ.
9. ಎಲ್ಲಾ ಫೈಲ್‌ಗಳನ್ನು ಒಂದೇ project folder ನಲ್ಲಿ ಇಟ್ಟು Firebase Hosting / GitHub Pages ಮುಂತಾದ HTTPS hosting ಗೆ deploy ಮಾಡಿ. Firebase config ಮತ್ತು Auth authorized domain ಹೊಂದಿಸಿ.
10. ಮೊದಲು test accounts ಮತ್ತು test orders ಮೂಲಕ ಪರೀಕ್ಷಿಸಿ; ನಂತರ ನಿಜವಾದ ಗ್ರಾಹಕರಿಗೆ ತೆರೆಯಿರಿ.

## Important limitations / production hardening

- Customer order history ಈ browser/device‌ನ anonymous Firebase session‌ಗೆ ಜೋಡಿಸಲಾಗಿದೆ. Browser data clear ಮಾಡಿದರೆ customer ಹಳೆಯ order history ಕಳೆದುಕೊಳ್ಳಬಹುದು. Cross-device phone OTP tracking ಇದರಲ್ಲಿ ಸೇರಿಲ್ಲ.
- Online payment gateway, SMS/WhatsApp Business API notifications, product photos, delivery fee by distance, inventory deduction, cancellation/refund workflow ಈ starter‌ನಲ್ಲಿ ಇಲ್ಲ.
- Firestore Rules ಮೂಲ role-based protection ನೀಡುತ್ತವೆ. ಆದರೆ price/total/item validation ಅನ್ನು productionಗೆ ಮುನ್ನ Cloud Functions/server-side transaction ಮೂಲಕ ಮರುಪರಿಶೀಲಿಸಿ; browser code ಅನ್ನು ನಂಬಿ ಹಣಕಾಸಿನ ಲೆಕ್ಕ ಮಾಡಬೇಡಿ.
- Admin/Shop/Rider user ಗಳನ್ನು ಸಾರ್ವಜನಿಕವಾಗಿ register ಮಾಡಲು ಯಾವುದೇ signup page ಇಲ್ಲ.
- Firebase API key ಸಾಮಾನ್ಯವಾಗಿ client config ಆಗಿರುತ್ತದೆ; ನಿಜವಾದ ರಕ್ಷಣೆ Firestore Rules, Auth, App Check ಮತ್ತು server-side validation. Rules publish ಮಾಡದೆ deploy ಮಾಡಬೇಡಿ.
- WhatsApp ತೆರೆಯಲು browser popup ಅನುಮತಿ ಬೇಕಾಗಬಹುದು. WhatsApp order notification ಸ್ವಯಂಚಾಲಿತ server notification ಅಲ್ಲ; ಗ್ರಾಹಕರ device ನಿಂದ WhatsApp ತೆರೆಯುತ್ತದೆ.

## Basic smoke test

1. Customer page ತೆರೆದು Fish/Chicken products ಕಾಣುತ್ತಿವೆಯೇ ನೋಡಿ.
2. Admin login ಮಾಡಿ product add, price update, stock off ಮಾಡಿ.
3. Customer page refresh ಮಾಡಿ stock off product ಅಡಗಿದೆಯೇ ನೋಡಿ.
4. Customer test order ಮಾಡಿ; Admin dashboard ನಲ್ಲಿ order ಕಾಣಬೇಕು.
5. Shop login ಮಾಡಿ order ಅನ್ನು Ready for Pickup ಮಾಡಿ.
6. Rider login ಮಾಡಿ Picked Up → Delivered ಮಾಡಿ.
7. Customer page ನಲ್ಲಿ ಅದೇ browser‌ನ order status ಬದಲಾಗುತ್ತಿದೆಯೇ ನೋಡಿ.
8. ಬೇರೆ browser/incognito ಮೂಲಕ customer order ಕಾಣಬಾರದು; staff pages login ಇಲ್ಲದೆ ತೆರೆಯಬಾರದು.

**ಯಾವುದೇ software ಅನ್ನು “ಎಲ್ಲ ಪರಿಸ್ಥಿತಿಯಲ್ಲೂ bug ಇಲ್ಲ” ಎಂದು ಖಾತರಿ ಕೊಡಲು ಸಾಧ್ಯವಿಲ್ಲ. Live ಮಾಡುವ ಮೊದಲು ಮೇಲಿನ ಪರೀಕ್ಷೆ ಮತ್ತು Firebase Rules ಪರೀಕ್ಷೆ ಕಡ್ಡಾಯ.**
