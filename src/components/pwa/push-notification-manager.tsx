'use client';

import { useState, useEffect, useCallback } from "react";
import { subscribeUser, unsubscribeUser, sendNotification } from "@/app/actions";

/**
 * urlBase64ToUint8Array — utility for VAPID key conversion.
 * Per Next.js PWA guide.
 */
function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

/**
 * PushNotificationManager — manages push notification subscription.
 * Per Next.js PWA guide.
 */
export function PushNotificationManager() {
  const [isSupported] = useState(() => {
    if (typeof window === "undefined") return false;
    return "serviceWorker" in navigator && "PushManager" in window;
  });
  const [subscription, setSubscription] = useState<PushSubscription | null>(
    null
  );
  const [message, setMessage] = useState("");

  // Load existing subscription on mount
  useEffect(() => {
    if (!isSupported) return;
    const loadSubscription = async () => {
      try {
        const registration = await navigator.serviceWorker.ready;
        const sub = await registration.pushManager.getSubscription();
        setSubscription(sub);
      } catch (error) {
        console.error("Failed to load subscription:", error);
      }
    };
    loadSubscription();
  }, [isSupported]);

  const subscribeToPush = useCallback(async () => {
    try {
      const registration = await navigator.serviceWorker.ready;
      const sub = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(
          process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!
        ),
      });
      setSubscription(sub);
      const serializedSub = JSON.parse(JSON.stringify(sub));
      void subscribeUser(serializedSub);
    } catch (error) {
      console.error("Failed to subscribe to push notifications:", error);
    }
  }, []);

  const unsubscribeFromPush = useCallback(async () => {
    try {
      await subscription?.unsubscribe();
      setSubscription(null);
      void unsubscribeUser();
    } catch (error) {
      console.error("Failed to unsubscribe from push notifications:", error);
    }
  }, [subscription]);

  const sendTestNotification = useCallback(async () => {
    if (subscription) {
      void sendNotification(message);
      setMessage("");
    }
  }, [subscription, message]);

  if (!isSupported) {
    return (
      <p className="text-sm text-muted-foreground">
        Push notifications are not supported in this browser.
      </p>
    );
  }

  return (
    <div className="p-4 border rounded-lg bg-muted">
      <h3 className="font-semibold mb-2">Push Notifications</h3>
      {subscription ? (
        <>
          <p className="text-sm mb-2">
            You are subscribed to push notifications.
          </p>
          <button
            onClick={unsubscribeFromPush}
            className="text-sm text-destructive hover:underline"
          >
            Unsubscribe
          </button>
          <div className="mt-2 flex gap-2">
            <input
              type="text"
              placeholder="Enter notification message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 border rounded px-2 py-1 text-sm"
            />
            <button
              onClick={sendTestNotification}
              className="px-3 py-1 bg-primary text-primary-foreground rounded text-sm hover:bg-primary/90"
            >
              Send Test
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="text-sm mb-2">
            You are not subscribed to push notifications.
          </p>
          <button
            onClick={subscribeToPush}
            className="px-3 py-1 bg-primary text-primary-foreground rounded text-sm hover:bg-primary/90"
          >
            Subscribe
          </button>
        </>
      )}
    </div>
  );
}

/**
 * InstallPrompt — shows install prompt for iOS and standalone mode.
 * Per Next.js PWA guide.
 */
export function InstallPrompt() {
  const [isIOS] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      /iPad|iPhone|iPod/.test(navigator.userAgent) &&
      !(window as unknown as { MSStream?: unknown }).MSStream
    );
  });
  const [isStandalone] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(display-mode: standalone)").matches;
  });

  if (isStandalone) {
    return null;
  }

  return (
    <div className="p-4 border rounded-lg bg-muted">
      <h3 className="font-semibold mb-2">Install App</h3>
      <button className="px-3 py-1 bg-primary text-primary-foreground rounded text-sm hover:bg-primary/90">
        Add to Home Screen
      </button>
      {isIOS && (
        <p className="text-sm mt-2 text-muted-foreground">
          To install this app on your iOS device, tap the share button
          <span role="img" aria-label="share icon"> &#9885; </span>
          and then &quot;Add to Home Screen&quot;
          <span role="img" aria-label="plus icon"> &#10133; </span>
          .
        </p>
      )}
    </div>
  );
}
