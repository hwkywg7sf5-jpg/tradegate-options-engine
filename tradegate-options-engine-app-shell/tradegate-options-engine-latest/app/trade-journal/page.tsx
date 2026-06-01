import { PageHeader } from "@/components/page-header";
import { PlaceholderPanel } from "@/components/placeholder-panel";

export default function TradeJournalPage() {
  return (
    <>
      <PageHeader
        eyebrow="Review and improve"
        title="Trade Journal"
        description="Record decisions, outcomes, and lessons from each trade."
        badge="0 entries"
      />
      <PlaceholderPanel title="Journal entries" description="Your logged trades will be organized here." emptyLabel="No trades have been logged" actionLabel="Create journal entry" />
    </>
  );
}
