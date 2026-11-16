"use client";

import { useToast } from "@/components/ui/use-toast";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastProps = {
  id: string;
  title?: string;
  description?: string;
  variant?: "default" | "destructive" | "success";
  createdAt?: number;
};

// ToastProps is re-exported for consumers who need to type toast payloads.
export type { ToastProps };

export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:p-6 pointer-events-none">
      {toasts.map((toast) => {
        const { id, title, description, variant = "default" } = toast;
        return (
          <div
            key={id}
            className="mx-auto w-full max-w-xs mb-6 pointer-events-auto"
          >
            <div
              className={cn(
                "relative flex items-center gap-3 rounded-xl border p-4 shadow-lg ring-1 backdrop-blur-sm",
                variant === "destructive"
                  ? "border-destructive/50 bg-destructive text-destructive-foreground"
                  : variant === "success"
                    ? "border-green-100 bg-green-50 text-green-900"
                    : "border-black/5 bg-background",
              )}
            >
              <div className="shrink-0 flex items-center justify-center">
                {variant === "default" && <Info className="h-5 w-5" />}
                {variant === "destructive" && (
                  <AlertCircle className="h-5 w-5" />
                )}
                {variant === "success" && (
                  <CheckCircle2 className="h-5 w-5" />
                )}
              </div>
              <div className="flex flex-col leading-tight">
                {title && <h4 className="font-semibold text-sm">{title}</h4>}
                {description && (
                  <p className="text-xs opacity-80">{description}</p>
                )}
              </div>
              <button
                onClick={() => dismiss(id)}
                className="absolute top-2 right-2 opacity-50 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
              >
                <span className="sr-only">Dismiss</span>
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
