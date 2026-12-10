/**
 * Plans and offers shown on the landing page. Still being worked out, so
 * every number and line lives here to change in one place. Nothing here
 * charges anyone: payments are not built yet.
 */
export const PLANS = {
  free: {
    name: "Free",
    price: "$0",
    period: "",
    blurb: "Enough for most households to start rolling.",
    features: [
      "Up to 3 streaming services",
      "Up to 4 shows per service on your watchlist",
      "Monthly roster, watchlist and reminders",
      "Free services like ABC iview and SBS On Demand tracked too",
    ],
  },
  plus: {
    name: "Plus",
    price: "$9.99",
    period: "a year",
    blurb:
      "About the price of one month of one service, to help you save on the other eleven.",
    features: [
      "Unlimited streaming services",
      "Unlimited shows on your watchlist",
      "Everything in Free",
    ],
  },
} as const;

export const LAUNCH_OFFER = {
  headline: "Launch offer: 3 months of Plus, free",
  detail:
    "Sign up early and Plus is on us for your first 3 months. After launch, every new account gets a 1 month free trial.",
} as const;

/** The worked example in the savings section. Illustrative only. */
export const SAVINGS_EXAMPLE = {
  services: 4,
  monthlyEach: 18,
} as const;
