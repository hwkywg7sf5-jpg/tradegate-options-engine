import { PageHeader } from "@/components/page-header";
import { PlaceholderPanel } from "@/components/placeholder-panel";

export default function MarketHealthPage() {
  return (
    <>
      <PageHeader
        eyebrow="Market context"
        title="Market Health"
        description="A focused home for the signals that shape your trading posture."
        badge="Placeholder data"
      />
      <section className="grid gap-5 lg:grid-cols-3">
        <PlaceholderPanel title="Primary signals" description="Your broad market signals will be summarized here." emptyLabel="Signals not configured" />
        <PlaceholderPanel title="Risk posture" description="Your engine's current risk posture will appear here." emptyLabel="Posture not calculated" />
        <PlaceholderPanel title="Notes" description="Capture context before you begin scanning setups." emptyLabel="No market notes yet" />
      </section>
    </>
  );
}
