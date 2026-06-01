import { PageHeader } from "@/components/page-header";
import { PlaceholderPanel } from "@/components/placeholder-panel";

export default function PhaseTwoContractCheckerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contract validation"
        title="Phase 2 Contract Checker"
        description="Evaluate a candidate's contract details before a trade decision."
        badge="Ready for input"
      />
      <section className="grid gap-5 xl:grid-cols-[1fr_1.3fr]">
        <PlaceholderPanel title="Contract input" description="Ticker, expiration, strike, and option type inputs will live here." emptyLabel="No contract selected" actionLabel="Choose candidate" />
        <PlaceholderPanel title="Rule checks" description="Your Phase 2 checklist and validation results will appear here." emptyLabel="Run a contract check to see results" />
      </section>
    </>
  );
}
