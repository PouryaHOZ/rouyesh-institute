import { NextResponse } from 'next/server';
import webpush from 'web-push';

const vapidKeys = {
  publicKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || '', // Replace with your actual public key
  privateKey: process.env.VAPID_PRIVATE_KEY || '', // Replace with your actual private key
};

webpush.setVapidDetails(
  'mailto:asnew.d.06@gmail.com', // Your contact email
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

export async function POST(req: Request) {
  const subscription = await req.json();

  try {
    // Send push notification (you can replace payload with actual data)
    const payload = JSON.stringify({
      title: 'Test Push Notification',
      body: 'This is a push notification test.',
    });

    await webpush.sendNotification(subscription, payload);
    return NextResponse.json({ message: 'Push notification sent successfully.' });
  } catch (error) {
    console.error('Error sending push notification:', error);
    return NextResponse.json({ error: 'Failed to send push notification.' }, { status: 500 });
  }
}
