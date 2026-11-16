import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getCoursesByInstructor } from "@/lib/mock-data";
import { EarningsClient } from "@/components/instructor/earnings-client";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

export default async function InstructorEarningsPage() {
  const courses = getCoursesByInstructor("inst-1");

  const instructorCourses = courses.map((c) => {
    const price = c.salePrice ?? c.price;
    const totalRevenue = c.studentCount * price;
    return {
      id: c.id,
      title: c.title,
      studentsCount: c.studentCount,
      price,
      totalRevenue,
    };
  });

  const totalGrossRevenue = instructorCourses.reduce((acc, c) => acc + c.totalRevenue, 0);

  return (
    <DashboardShell
      role="instructor"
      userName={INSTRUCTOR_USER.name}
      userEmail={INSTRUCTOR_USER.email}
     
      pageTitle="Instructor Earnings & Financials"
      pageDescription="Monitor course revenue, payout balances, and disbursement history in PKR"
      breadcrumbs={[
        { label: "Dashboard", href: "/instructor" },
        { label: "Earnings", href: "/instructor/earnings" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Earnings & Payouts</h1>
          <p className="text-sm text-muted-foreground">
            Financial analytics and automated withdrawal requests to your Pakistani bank account or mobile wallet.
          </p>
        </div>

        <EarningsClient
          instructorCourses={instructorCourses}
          totalGrossRevenue={totalGrossRevenue}
        />
      </div>
    </DashboardShell>
  );
}
