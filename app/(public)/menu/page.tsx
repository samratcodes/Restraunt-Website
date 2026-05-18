import { getMenu } from "../../lib/menu";
import MenuExplorer from "../../components/MenuExplorer";
import Reveal from "../../components/Reveal";

export const metadata = {
  title: "Menu · Bites",
  description:
    "Browse our full menu — starters, pasta, pizza, mains, desserts and drinks.",
};

export default async function MenuPage() {
  const menu = await getMenu();

  return (
    <main className="min-h-screen px-4 pt-8 pb-24">
      <div className="container mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-brand font-semibold">
            Our menu
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold mt-3 text-ink leading-tight">
            A taste for <span className="text-gradient">every craving</span>
          </h1>
          <div className="shimmer-bar mx-auto mt-5" />
          <p className="text-ink-soft mt-6">
            From comforting classics to bold new flavors, our menu changes with
            the seasons and the harvest. Build your perfect meal below.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <MenuExplorer items={menu} />
        </Reveal>
      </div>
    </main>
  );
}
