"use client";

import React, { useState } from "react";
import {
  Bell,
  CheckCircle2,
  Trash2,
  Inbox,
  Filter,
  CheckCheck,
} from "lucide-react";
import type { Notification } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface NotificationsClientProps {
  initialNotifications: Notification[];
}

export function NotificationsClient({
  initialNotifications,
}: Readonly<NotificationsClientProps>) {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const handleToggleRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const displayedNotifications = notifications.filter((n) => {
    if (filter === "unread") return !n.read;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Controls Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-surface p-4 rounded-xl border border-border">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter("all")}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors",
              filter === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-surface-muted text-muted-foreground hover:text-foreground"
            )}
          >
            All Notices ({notifications.length})
          </button>
          <button
            onClick={() => setFilter("unread")}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors",
              filter === "unread"
                ? "bg-primary text-primary-foreground"
                : "bg-surface-muted text-muted-foreground hover:text-foreground"
            )}
          >
            Unread ({unreadCount})
          </button>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1.5"
          >
            <CheckCheck className="h-4 w-4" />
            <span>Mark all as read</span>
          </button>
        )}
      </div>

      {/* Notifications List */}
      {displayedNotifications.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
          <Inbox className="h-10 w-10 mx-auto text-muted-foreground/60" />
          <h3 className="text-sm font-semibold">No notifications to display</h3>
          <p className="text-xs text-muted-foreground">
            {filter === "unread" ? "You have read all your alerts!" : "No notifications yet."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {displayedNotifications.map((n) => (
            <div
              key={n.id}
              className={cn(
                "p-4 rounded-xl border transition-all flex items-start justify-between gap-4 group",
                n.read
                  ? "border-border bg-background"
                  : "border-primary/30 bg-primary/5 shadow-sm"
              )}
            >
              <div className="flex items-start gap-3 flex-1">
                <div
                  className={cn(
                    "h-2.5 w-2.5 rounded-full shrink-0 mt-1.5",
                    n.read ? "bg-muted-foreground/40" : "bg-primary animate-pulse"
                  )}
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-foreground">{n.title}</p>
                    {!n.read && (
                      <Badge variant="secondary" className="text-[9px] px-1.5 py-0 h-4">
                        New
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {n.message}
                  </p>
                  <span className="text-[10px] text-muted-foreground block pt-1">
                    {new Date(n.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleToggleRead(n.id)}
                  className="p-1.5 text-muted-foreground hover:text-foreground text-xs rounded transition-colors"
                  title={n.read ? "Mark as unread" : "Mark as read"}
                  aria-label={n.read ? "Mark as unread" : "Mark as read"}
                >
                  <CheckCircle2 className={cn("h-4 w-4", n.read ? "text-muted-foreground" : "text-primary")} />
                </button>
                <button
                  onClick={() => handleDelete(n.id)}
                  className="p-1.5 text-muted-foreground hover:text-red-500 rounded transition-colors"
                  title="Remove notification"
                  aria-label="Remove notification"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
