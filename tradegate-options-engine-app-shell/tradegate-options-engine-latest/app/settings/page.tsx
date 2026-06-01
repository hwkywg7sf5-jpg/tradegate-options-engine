import { PageHeader } from "@/components/page-header";
import { PlaceholderPanel } from "@/components/placeholder-panel";

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Configuration"
        title="Settings"
        description="Shape TradeGate around your process as the engine grows."
        badge="Local only"
      />
      <section className="grid gap-5 lg:grid-cols-2">
        <PlaceholderPanel title="Trading preferences" description="Strategy and workflow preferences will live here." emptyLabel="No preferences configured" />
        <PlaceholderPanel title="Appearance" description="TradeGate is currently using its default dark fintech theme." emptyLabel="Theme controls coming later" />
      </section>
    </>
  );
}
