import { PageHeader } from "@/components/page-header";
import { PlaceholderPanel } from "@/components/placeholder-panel";

export default function PhaseOneWatchlistPage() {
  return (
    <>
      <PageHeader
        eyebrow="Opportunity scan"
        title="Phase 1 Watchlist"
        description="Collect and review symbols before evaluating specific contracts."
        badge="0 candidates"
      />
      <PlaceholderPanel
        title="Watchlist candidates"
        description="Symbols that pass your Phase 1 rules will appear in this workspace."
        emptyLabel="Your watchlist is empty"
        actionLabel="Add placeholder symbol"
      />
    </>
  );
}
