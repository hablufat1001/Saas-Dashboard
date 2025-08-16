// Centralized config for Overview layout/density

export type CardId =
  | "activeUsers"
  | "monthlyRevenue"
  | "growthRate"
  | "serverUptime"
  | "newSignups"
  | "customerChurn"
  | "avgSessionTime"
  | "supportTickets"
  | "customerSatisfaction"
  | "bounceRate"
  | "conversionRate"
  | "dailyActiveUsers";

export const CARD_IDS: CardId[] = [
  "activeUsers",
  "monthlyRevenue",
  "growthRate",
  "serverUptime",
  "newSignups",
  "customerChurn",
  "avgSessionTime",
  "supportTickets",
  "customerSatisfaction",
  "bounceRate",
  "conversionRate",
  "dailyActiveUsers",
];

export const DEFAULT_ORDER: CardId[] = [...CARD_IDS];

export const LS_KEY = "overviewOrder";
export const DENSITY_KEY = "overviewDensity";

export type Density = "compact" | "cozy" | "comfortable";

export function isCardId(x: unknown): x is CardId {
  return typeof x === "string" && (CARD_IDS as string[]).includes(x as string);
}

export function sanitizeOrder(orderLike: unknown): CardId[] {
  const arr = Array.isArray(orderLike) ? orderLike.filter(isCardId) : [];
  const missing = CARD_IDS.filter((id) => !(arr as CardId[]).includes(id));
  return [...(arr as CardId[]), ...missing];
}
