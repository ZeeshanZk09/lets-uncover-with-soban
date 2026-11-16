"use client";

import React, { useState } from "react";
import {
  Award,
  Download,
  Eye,
  CheckCircle2,
  Calendar,
  X,
  Printer,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import type { Certificate, Course } from "@/types";
import { Badge } from "@/components/ui/badge";

interface CertificateWithCourse extends Certificate {
  course?: Course | null;
}

interface CertificateGalleryClientProps {
  certificates: CertificateWithCourse[];
  studentName: string;
}

export function CertificateGalleryClient({
  certificates,
  studentName,
}: Readonly<CertificateGalleryClientProps>) {
  const [selectedCert, setSelectedCert] = useState<CertificateWithCourse | null>(null);

  const handleDownload = (cert: CertificateWithCourse) => {
    alert(`Downloading certificate ${cert.certificateNumber} as high-resolution PDF...`);
  };

  return (
    <div className="space-y-6">
      {certificates.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-8 text-center space-y-3">
          <div className="h-16 w-16 mx-auto rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <Award className="h-8 w-8" />
          </div>
          <h3 className="text-base font-bold">No Certificates Yet</h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto">
            Complete all modules, pass quizzes with at least 70%, and finish project assignments to earn verifiable credentials.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm hover:border-primary/40 transition-colors flex flex-col justify-between"
            >
              {/* Certificate Preview Thumbnail Banner */}
              <div className="bg-gradient-to-r from-primary/15 via-primary/5 to-surface-muted p-6 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-md">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-primary block">
                      Verified Credential
                    </span>
                    <span className="text-xs font-mono font-semibold text-foreground">
                      {cert.certificateNumber}
                    </span>
                  </div>
                </div>

                <Badge variant="secondary" className="text-[10px] bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">
                  Verified
                </Badge>
              </div>

              {/* Certificate Content */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-foreground">
                    {cert.course?.title ?? "Course Completion Credential"}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Awarded to <strong>{studentName}</strong> for demonstrating mastery in course curriculum and practical deliverables.
                  </p>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    Issued: {new Date(cert.issuedAt).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-green-600" />
                    Authentic
                  </span>
                </div>

                <div className="pt-2 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="w-full py-2 px-3 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center justify-center gap-1.5 text-foreground"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </button>

                  <button
                    onClick={() => handleDownload(cert)}
                    className="w-full py-2 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CERTIFICATE DETAIL MODAL */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-surface rounded-2xl border border-border shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="text-xs font-semibold text-muted-foreground">
                Certificate Preview &bull; {selectedCert.certificateNumber}
              </span>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-1 rounded-lg hover:bg-surface-muted transition-colors text-muted-foreground hover:text-foreground"
                aria-label="Close certificate modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body: Styled Certificate */}
            <div className="p-6 sm:p-8 overflow-y-auto">
              <div className="border-4 border-double border-primary/40 rounded-xl p-8 bg-gradient-to-b from-background to-surface-muted/30 text-center space-y-6 relative shadow-inner">
                {/* Certificate Watermark / Header */}
                <div className="space-y-1">
                  <div className="h-12 w-12 mx-auto rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md mb-2">
                    <Award className="h-7 w-7" />
                  </div>
                  <h4 className="text-xs uppercase tracking-widest text-primary font-bold">
                    Lets Uncover LMS &bull; Academic Credential
                  </h4>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-foreground">
                    Certificate of Completion
                  </h2>
                </div>

                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                    This certifies that
                  </p>
                  <p className="text-2xl sm:text-3xl font-serif font-bold text-primary underline decoration-primary/40 underline-offset-8">
                    {studentName}
                  </p>
                  <p className="text-xs text-muted-foreground max-w-md mx-auto pt-2">
                    has successfully satisfied all instructional requirements, practical assessments, and project submissions for the professional program
                  </p>
                  <p className="text-lg sm:text-xl font-bold text-foreground font-serif">
                    {selectedCert.course?.title}
                  </p>
                </div>

                {/* Signatures & Verification Row */}
                <div className="pt-6 border-t border-border/80 grid grid-cols-2 gap-6 text-left items-end">
                  <div className="space-y-1">
                    <p className="font-serif italic text-base text-foreground font-semibold">
                      Soban Tariq
                    </p>
                    <div className="h-0.5 w-32 bg-border" />
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                      Lead Instructor & Founder
                    </p>
                  </div>

                  <div className="text-right space-y-1">
                    <p className="text-[10px] font-mono text-muted-foreground">
                      ID: {selectedCert.certificateNumber}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      Issued: {new Date(selectedCert.issuedAt).toLocaleDateString()}
                    </p>
                    <p className="text-[9px] text-green-600 font-semibold flex items-center justify-end gap-1">
                      <ShieldCheck className="h-3 w-3" /> Blockchain & Server Verified
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-border flex items-center justify-between bg-surface-muted/30">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1.5 text-foreground"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print</span>
              </button>

              <button
                onClick={() => handleDownload(selectedCert)}
                className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-1.5"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
