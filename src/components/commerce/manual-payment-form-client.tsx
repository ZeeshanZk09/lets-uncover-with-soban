"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ROUTES } from "@/lib/constants";
import { Building2, Smartphone, CheckCircle2, Copy, Check, UploadCloud } from "lucide-react";

const manualSchema = z.object({
  reference: z.string().min(4, "Please enter your transaction ID / reference number (at least 4 characters)"),
  senderName: z.string().min(2, "Please enter the account title used to send funds"),
});

type ManualFormValues = z.infer<typeof manualSchema>;

export function ManualPaymentFormClient() {
  const router = useRouter();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [fileUploaded, setFileUploaded] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ManualFormValues>({
    resolver: zodResolver(manualSchema),
    defaultValues: {
      reference: "",
      senderName: "Ahmed Raza",
    },
  });

  const copyToClipboard = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const onSubmit = (_data: ManualFormValues) => {
    router.push(ROUTES.commerce.checkoutPending);
  };

  return (
    <div className="space-y-6">
      {/* Official Bank / Wallet Accounts Information */}
      <div className="rounded-xl border border-input bg-card p-5 space-y-4 shadow-sm">
        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
          Official Deposit Accounts
        </h3>

        <div className="space-y-3">
          {/* Meezan Bank */}
          <div className="p-3.5 rounded-lg border border-border bg-background flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded bg-emerald-50 text-emerald-700 shrink-0 mt-0.5">
                <Building2 className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Meezan Bank Limited</p>
                <p className="text-xs text-muted-foreground">Title: Lets Uncover SMC-Pvt Ltd</p>
                <p className="text-xs font-mono font-medium text-foreground select-all mt-0.5">
                  IBAN: PK65MEZN0001090104882910
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyToClipboard("meezan", "PK65MEZN0001090104882910")}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline shrink-0"
            >
              {copiedKey === "meezan" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedKey === "meezan" ? "Copied" : "Copy IBAN"}
            </button>
          </div>

          {/* EasyPaisa */}
          <div className="p-3.5 rounded-lg border border-border bg-background flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded bg-emerald-50 text-emerald-600 shrink-0 mt-0.5">
                <Smartphone className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">EasyPaisa Account</p>
                <p className="text-xs text-muted-foreground">Title: Soban Tariq</p>
                <p className="text-xs font-mono font-medium text-foreground select-all mt-0.5">
                  0300 000 0000
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyToClipboard("easypaisa", "03000000000")}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline shrink-0"
            >
              {copiedKey === "easypaisa" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedKey === "easypaisa" ? "Copied" : "Copy Number"}
            </button>
          </div>

          {/* JazzCash */}
          <div className="p-3.5 rounded-lg border border-border bg-background flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded bg-amber-50 text-amber-600 shrink-0 mt-0.5">
                <Smartphone className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">JazzCash Account</p>
                <p className="text-xs text-muted-foreground">Title: Soban Tariq</p>
                <p className="text-xs font-mono font-medium text-foreground select-all mt-0.5">
                  0300 000 0000
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyToClipboard("jazzcash", "03000000000")}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline shrink-0"
            >
              {copiedKey === "jazzcash" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedKey === "jazzcash" ? "Copied" : "Copy Number"}
            </button>
          </div>
        </div>

        <p className="text-[11px] text-muted-foreground leading-relaxed pt-1">
          * Transfer the exact invoice amount in PKR. Save the Transaction ID (TID) or screenshot provided by your banking app.
        </p>
      </div>

      {/* Verification Submission Form */}
      <div className="rounded-xl border border-input bg-card p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-foreground">
          Submit Payment Proof & Transaction Details
        </h3>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormField label="Sender Account Name / Title" error={errors.senderName?.message}>
            <Input {...register("senderName")} placeholder="Ahmed Raza" />
          </FormField>

          <FormField label="Transaction ID / Reference Number" error={errors.reference?.message}>
            <Input {...register("reference")} placeholder="e.g. TID-982341 or 12345678" />
          </FormField>

          {/* Mock Screenshot Dropzone */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground block">
              Payment Screenshot / Receipt (Optional)
            </label>
            <div
              onClick={() => setFileUploaded(!fileUploaded)}
              className={`border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors ${
                fileUploaded
                  ? "border-emerald-500 bg-emerald-50/20"
                  : "border-border hover:border-primary/50 bg-background"
              }`}
            >
              <UploadCloud className="h-6 w-6 text-muted-foreground mx-auto mb-1" />
              <p className="text-xs font-medium text-foreground">
                {fileUploaded ? "receipt_screenshot_transfer.png (Attached)" : "Click to attach receipt image (JPG / PNG)"}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">Max size: 5MB</p>
            </div>
          </div>

          <Button type="submit" disabled={isSubmitting} size="lg" className="w-full text-sm font-semibold">
            {isSubmitting ? "Submitting for Verification…" : "Submit Manual Payment for Approval"}
          </Button>
        </form>
      </div>
    </div>
  );
}
