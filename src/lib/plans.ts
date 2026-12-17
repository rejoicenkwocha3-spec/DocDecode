export type PlanId = "free" | "starter" | "growth" | "scale";

export interface Plan {
  id: PlanId; name: string; price: number; credits: number; blurb: string; link?: string; features: string[]; popular?: boolean;
}

export const PLANS: Plan[] = [
  { id: "free", name: "Free", price: 0, credits: 50, blurb: "Try every tool on your own documents",
    features: ["50 page credits on sign-up", "Parse, Extract, Split, Classify and Fill", "PDF, image and text files", "Job history and JSON export", "Community support"] },
  { id: "starter", name: "Starter", price: 47, credits: 1000, blurb: "For individuals and early projects",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER,
    features: ["1,000 page credits per month", "Everything in Free", "Files up to 15 MB", "Email support"] },
  { id: "growth", name: "Growth", price: 57, credits: 2500, blurb: "For teams processing documents weekly", popular: true,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH,
    features: ["2,500 page credits per month", "Everything in Starter", "Priority processing", "Priority email support"] },
  { id: "scale", name: "Scale", price: 97, credits: 6000, blurb: "For high-volume document workflows",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE,
    features: ["6,000 page credits per month", "Everything in Growth", "Highest priority processing", "Dedicated onboarding help"] },
];

export const planById = (id: string) => PLANS.find((p) => p.id === id) ?? PLANS[0];
// Stripe amount (cents) -> plan, used to verify webhook payments.
export const planByAmount = (cents: number) => PLANS.find((p) => p.price * 100 === cents && p.id !== "free");
