// ============================================================
// Firebase Messaging Service Worker
// Handles push notifications for Vantage Predict
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getMessaging, onBackgroundMessage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js";

const firebaseConfig = {
  apiKey: "AIzaSyBxFaGhCmaFjRQObUSIwGpiOip9iAUugEU",
  authDomain: "virtualvantage-e06b2.firebaseapp.com",
  projectId: "virtualvantage-e06b2",
  storageBucket: "virtualvantage-e06b2.firebasestorage.app",
  messagingSenderId: "427441284118",
  appId: "1:427441284118:web:92899bd279af6b72f44137",
  measurementId: "G-XSES51R3YJ"
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

// ============================================================
// FOREGROUND MESSAGE HANDLER
// (handled in the main app, not here)
// ============================================================
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'FOREGROUND_MESSAGE') {
    // Post to the main app window if needed
    self.clients.matchAll().then((clients) => {
      clients.forEach((client) => {
        client.postMessage(event.data);
      });
    });
  }
});

// ============================================================
// BACKGROUND MESSAGE HANDLER
// Shows a notification when app is in background
// ============================================================
onBackgroundMessage(messaging, (payload) => {
  console.log('[FCM SW] Background message received:', payload);

  const notificationTitle = payload.notification?.title || 'Vantage Predict';
  const notificationOptions = {
    body: payload.notification?.body || 'New prediction update available',
    icon: payload.notification?.icon || '/favicon.ico',
    badge: '/favicon.ico',
    tag: payload.data?.tag || 'vantage-notification',
    data: payload.data,
    actions: payload.notification?.actions || [],
    requireInteraction: payload.data?.requireInteraction === 'true',
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});

// ============================================================
// NOTIFICATION CLICK HANDLER
// Opens the app when notification is clicked
// ============================================================
self.addEventListener('notificationclick', (event) => {
  console.log('[FCM SW] Notification click:', event.notification.tag);

  event.notification.close();

  const urlToOpen = event.notification.data?.url || '/';
  const focusAction = event.action;

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // If app is already open, focus it
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          client.navigate(urlToOpen);
          return client.focus();
        }
      }
      // Otherwise open a new window
      if (self.clients.openWindow) {
        return self.clients.openWindow(urlToOpen);
      }
    })
  );
});

// ============================================================
// PUSH SUBSCRIPTION MANAGEMENT
// ============================================================
self.addEventListener('push', (event) => {
  if (!event.data) return;

  const data = event.data.json();
  console.log('[FCM SW] Push data:', data);

  // Handle custom events from the app
  if (data.event === 'PREDICTION_READY') {
    // Don't show notification for prediction ready - it's foreground only
    return;
  }
});