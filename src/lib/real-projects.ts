export type RealProject = { domain: string; platform: "WordPress" | "Wix" | "Shopify" | "Claude-built" };

const wp = (...d: string[]): RealProject[] => d.map((domain) => ({ domain, platform: "WordPress" }));

const sh = (...d: string[]): RealProject[] => d.map((domain) => ({ domain, platform: "Shopify" }));

export const realProjectGroups: { category: string; projects: RealProject[] }[] = [
  {
    category: "E-commerce (WooCommerce)",
    projects: wp("NittoDokan.com"),
  },
  {
    category: "Affiliate E-commerce",
    projects: [{ domain: "GoGifte.com", platform: "Claude-built" }],
  },
  {
    category: "Shopify",
    projects: sh(
      "HeerHouseOfJewellery.com",
      "FabricaFurnishings.com",
    ),
  },
  {
    category: "Wix",
    projects: [
      { domain: "StartupBooted.com", platform: "Wix" },
      { domain: "GrowthNavigate.com", platform: "Wix" },
      { domain: "PedroVazPauloBusinessConsultant.org", platform: "Wix" },
    ],
  },
  {
    category: "Business & Portfolio",
    projects: wp(
      "GrowthScribe.com", "GrowthScribeMarketingAgency.com", "KartikAhuja.com",
      "PedroVazPauloCoachings.com", "HelpDeskMe.com",
      "ThinkEcoEra.com", "TreatmentSouthFlorida.com", "TheLinksGuy.com",
      "OtterHouseWellness.com", "HopesDestiny.com",
    ),
  },
  {
    category: "Tools & Calculators",
    projects: wp("PercentageCalculatorsHub.com", "PercentageCalculatorsHub.net", "InterpolationCalculator.com", "Work-Schedule.net", "ViolinPlot.com"),
  },
  {
    category: "Blogs & Content",
    projects: wp(
      "IGBestCaptions.com", "Parentzia.com", "TheHappyTrunk.com", "MissTechy.com",
      "SnapchatPlanets.net", "SnapchatPlanet.com", "GiftAMelody.com", "Zuhio.com",
      "Blondish.net", "Good-Roasts.com", "Instabul.co", "StoryTellersHats.com",
      "RavexLife.com", "QuoteWhirl.com", "InfluencersGoneWildPro.com", "InfluencersGoneWild.ai",
    ),
  },
];
