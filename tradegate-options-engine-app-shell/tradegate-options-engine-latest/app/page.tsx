import { MetricCard } from "@/components/metric-card";
import { PageHeader } from "@/components/page-header";
import { PlaceholderPanel } from "@/components/placeholder-panel";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="Your options workflow at a glance."
        badge="Market closed"
      />
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Market health" value="Pending" detail="Awaiting your criteria" accent="neutral" />
        <MetricCard label="Phase 1 candidates" value="--" detail="Watchlist not configured" accent="green" />
        <MetricCard label="Contracts checked" value="--" detail="No checks recorded" accent="blue" />
        <MetricCard label="Journal entries" value="0" detail="Ready for your first trade" accent="violet" />
      </section>
      <section className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_1fr]">
        <PlaceholderPanel
          title="Today's workflow"
          description="Your guided trading process will live here."
          items={["Review market health", "Build Phase 1 watchlist", "Validate contracts in Phase 2"]}
        />
        <PlaceholderPanel
          title="Recent activity"
          description="Journal entries and engine events will appear here."
          emptyLabel="No recent activity"
        />
      </section>
    </>
  );
}
