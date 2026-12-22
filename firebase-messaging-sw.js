// Firebase Cloud Messaging service worker (web push).
// Shows notifications when the Fulbito FC web app is closed or in the
// background. Fill in FIREBASE_CONFIG from:
//   Firebase console → Project settings → Your apps → Web app → SDK setup and
//   configuration → Config
// (the same values flutterfire writes for `web` in lib/firebase_options.dart).

importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

const FIREBASE_CONFIG = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT.firebaseapp.com',
  projectId: 'YOUR_PROJECT',
  storageBucket: 'YOUR_PROJECT.appspot.com',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

firebase.initializeApp(FIREBASE_CONFIG);
const messaging = firebase.messaging();

// Messages that include a `notification` block are displayed automatically
// by the browser. Tapping one opens the app on the Games tab.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ('focus' in c) return c.focus();
      }
      return clients.openWindow('/#/home');
    }),
  );
});
