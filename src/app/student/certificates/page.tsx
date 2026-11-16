import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getCertificatesForStudent } from "@/lib/mock-data";
import { CertificateGalleryClient } from "@/components/certificates/certificate-gallery-client";

const STUDENT_USER = { name: "Ahmed Raza", email: "ahmed.raza@example.com" };

export default async function CertificatesPage() {
  const certificates = getCertificatesForStudent("std-1");

  return (
    <DashboardShell
      role="student"
      userName={STUDENT_USER.name}
      userEmail={STUDENT_USER.email}
     
      pageTitle="Academic Certificates"
      pageDescription="Verify, preview, and download your course completion credentials"
      breadcrumbs={[
        { label: "Dashboard", href: "/student" },
        { label: "Certificates", href: "/student/certificates" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Earned Credentials</h1>
          <p className="text-sm text-muted-foreground">
            Official certificates awarded upon successful curriculum mastery and assessment completion.
          </p>
        </div>

        <CertificateGalleryClient
          certificates={certificates}
          studentName={STUDENT_USER.name}
        />
      </div>
    </DashboardShell>
  );
}
