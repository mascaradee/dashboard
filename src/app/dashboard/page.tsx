import RightPanel from "@/app/dashboard/components/RightPanel";
import JobScraper from "@/app/dashboard/components/JobScraper";

export default function DashboardPage() {
  return (
    <main className="flex min-h-screen">
      {/* 왼쪽: 잡스크래퍼 */}
      <section className="w-1/2 p-6 bg-base-200 overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4">📋 Job Scraper</h2>
        <JobScraper  />
      </section>

      {/* 오른쪽: 나머지 컴포넌트 (날씨, 시계, TODO 등) */}
      <section className="w-1/2 p-6 bg-base-100">
        <RightPanel />
      </section>
    </main>
  );
}
