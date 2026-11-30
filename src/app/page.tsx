import PortfolioExperience from "@/components/PortfolioExperience";

export default function HomePage() {
  return (
    <>
      <noscript>
        <style>{`.preloader-overlay { display: none !important; } [data-swarm-active="true"] [data-swarm] { opacity: 1 !important; visibility: visible !important; pointer-events: auto !important; }`}</style>
      </noscript>
      <PortfolioExperience />
    </>
  );
}
