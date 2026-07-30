import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const plans = [
  {
    name: "Starter",
    price: "$0",
    description: "Perfect for individuals exploring market insights.",
    button: "Get Started",
    highlighted: false,
    features: [
      "5 AI reports / month",
      "Basic sentiment analysis",
      "1 Workspace",
      "Community support",
    ],
  },
  {
    name: "Pro",
    price: "$29",
    description: "Built for startups and growing product teams.",
    button: "Start Free Trial",
    highlighted: true,
    features: [
      "Unlimited AI reports",
      "Competitor analysis",
      "AI Search (RAG)",
      "Real-time monitoring",
      "Export PDF & CSV",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Advanced security and collaboration for large teams.",
    button: "Contact Sales",
    highlighted: false,
    features: [
      "Unlimited workspaces",
      "Dedicated infrastructure",
      "Custom integrations",
      "SSO Authentication",
      "Role-based permissions",
      "Dedicated success manager",
    ],
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="border-b py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Pricing
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Simple Pricing for Every Team
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Start for free, scale as your team grows, and unlock powerful
            AI-driven market intelligence without hidden fees.
          </p>

        </div>

        {/* Pricing Cards */}

        <div className="mt-16 grid gap-8 lg:grid-cols-3">

          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`rounded-3xl ${
                plan.highlighted
                  ? "border-primary shadow-xl"
                  : ""
              }`}
            >
              <CardContent className="flex h-full flex-col p-8">

                {plan.highlighted && (
                  <div className="mb-6 inline-flex w-fit rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-bold">
                  {plan.name}
                </h3>

                <div className="mt-4 flex items-end gap-2">

                  <span className="text-5xl font-bold">
                    {plan.price}
                  </span>

                  {plan.price !== "Custom" && (
                    <span className="pb-2 text-muted-foreground">
                      /month
                    </span>
                  )}

                </div>

                <p className="mt-4 text-muted-foreground">
                  {plan.description}
                </p>

                <ul className="mt-8 flex-1 space-y-4">

                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3"
                    >
                      <span className="text-primary">
                        ✓
                      </span>

                      <span className="text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}

                </ul>

                <Button
                  className="mt-10 w-full"
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  {plan.button}
                </Button>

              </CardContent>
            </Card>
          ))}

        </div>

      </div>
    </section>
  );
}