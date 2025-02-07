'use client'; // Mark this as a client-side component

import { useEffect } from 'react';
import { urlBase64ToUint8Array } from '../lib/actions';

const Subscribe = () => {
  useEffect(() => {
    const subscribeUser = async () => {
      if ('serviceWorker' in navigator && 'PushManager' in window) {
        try {
          const registration = await navigator.serviceWorker.ready;
          const subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || ""), // Replace with your actual public key
          });

          console.log('User subscribed:', subscription);

          // Send subscription to the server (backend API)
          await fetch('/api/subscribe', {
            method: 'POST',
            body: JSON.stringify(subscription),
            headers: {
              'Content-Type': 'application/json',
            },
          });
          const userId = document.cookie
            .split('user_id%22%3A%22')[1]
            .split('%22%2C%22')[0];
            
          // Add the user_id to the subscription object
          const subscriptionWithUserId = {
            ...subscription,
            user_id: userId,
          };
          console.log('subscription before change:', subscription)
          console.log('subscription after change:', subscriptionWithUserId)
          await fetch('/api/save-subscription', {
            method: 'POST',
            body: JSON.stringify(subscriptionWithUserId),
            headers: {
              'Content-Type': 'application/json',
            },
          });
        } catch (err) {
          console.error('Push subscription failed:', err);
        }
      }
    };

    subscribeUser();
  }, []);

  return (
    <div>
      <h1>Push Notification Subscription</h1>
      <p>You will start receiving push notifications once subscribed!</p>
    </div>
  );
};



export default Subscribe;
