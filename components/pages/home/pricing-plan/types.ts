export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  id: number;
  name: string;
  subtitle: string;
  monthlyPrice: string;
  yearlyPrice: string;
  monthlyNote?: string;
  yearlyNote?: string;
  features: PricingFeature[];
  isPopular?: boolean;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    name: "Basic Plan",
    subtitle: "Perfect For Startups",
    monthlyPrice: "Free",
    yearlyPrice: "Free",
    monthlyNote: "30 Days Trial",
    yearlyNote: "30 Days Trial",
    features: [
      { text: "24/7 Support at Any Time", included: true },
      { text: "Basic Web Development", included: true },
      { text: "Basic Security Systems", included: true },
      { text: "Advanced UI/UX Design", included: false },
      { text: "Digital Marketing Services", included: false },
    ],
  },
  {
    id: 2,
    name: "Premium Plan",
    subtitle: "For Growing Businesses",
    monthlyPrice: "$499",
    yearlyPrice: "$499",
    monthlyNote: "Per Month",
    yearlyNote: "No Credit Card Required",
    isPopular: true,
    features: [
      { text: "24/7 Support at Any Time", included: true },
      { text: "Full Web Development", included: true },
      { text: "Advanced Security Systems", included: true },
      { text: "Premium UI/UX Design", included: true },
      { text: "Basic Digital Marketing", included: false },
    ],
  },
  {
    id: 3,
    name: "Enterprise Plan",
    subtitle: "For Big Companies",
    monthlyPrice: "$999",
    yearlyPrice: "$999",
    monthlyNote: "Per Month",
    yearlyNote: "No Credit Card Required",
    features: [
      { text: "24/7 Support at Any Time", included: true },
      { text: "Full-Stack Development", included: true },
      { text: "Enterprise Security Systems", included: true },
      { text: "Custom UI/UX Design", included: true },
      { text: "Complete Digital Marketing", included: true },
    ],
  },
];

export type BillingPeriod = "monthly" | "yearly";
