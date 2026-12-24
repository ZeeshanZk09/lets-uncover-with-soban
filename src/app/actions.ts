'use server';

// web-push is a CommonJS module; use require for Turbopack compatibility
const webpush = require("web-push");

// Type for web-push compatible subscription (browser PushSubscription differs)
type WebPushSubscription = {
  endpoint: string;
  keys: { p256dh: string; auth: string };
};

/**
 * Push notification server actions.
 * Per Next.js PWA guide: app/actions.ts
 *
 * VAPID keys must be configured in environment variables:
 *   NEXT_PUBLIC_VAPID_PUBLIC_KEY
 *   VAPID_PRIVATE_KEY
 *
 * Generate keys with: web-push generate-vapid-keys
 */

webpush.setVapidDetails(
  "mailto:admin@letsuncover.pk",
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
);

// In-memory store for demo; production should store subscriptions in the database
let subscription: WebPushSubscription | null = null;

/**
 * Subscribe a user to push notifications.
 */
export async function subscribeUser(sub: PushSubscription) {
  // Convert browser PushSubscription to web-push compatible format
  const webPushSub: WebPushSubscription = {
    endpoint: sub.endpoint,
    keys: {
      p256dh: sub.getKey("p256dh")
        ? Buffer.from(sub.getKey("p256dh") as ArrayBuffer).toString("base64")
        : "",
      auth: sub.getKey("auth")
        ? Buffer.from(sub.getKey("auth") as ArrayBuffer).toString("base64")
        : "",
    },
  };
  subscription = webPushSub;
  // In a production environment, store the subscription in the database:
  // await db.pushSubscriptions.create({ data: sub })
  return { success: true };
}

/**
 * Unsubscribe a user from push notifications.
 */
export async function unsubscribeUser() {
  subscription = null;
  return { success: true };
}

/**
 * Send a push notification to the subscribed user.
 */
export async function sendNotification(message: string) {
  if (!subscription) {
    throw new Error("No subscription available");
  }

  try {
    await webpush.sendNotification(
      subscription,
      JSON.stringify({
        title: "Lets Uncover",
        body: message,
        icon: "/icons/icon-192x192.png",
      })
    );
    return { success: true };
  } catch (error) {
    console.error("Error sending push notification:", error);
    return { success: false, error: "Failed to send notification" };
  }
}
