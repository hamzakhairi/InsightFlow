import { Card, CardContent } from "@/components/ui/card";

const workflow = [
  {
    number: "01",
    title: "Search a Keyword",
    description:
      "Enter a product name, competitor, industry, or any topic you want to analyze.",
  },
  {
    number: "02",
    title: "Collect Discussions",
    description:
      "InsightFlow gathers relevant Reddit posts and comments from multiple communities.",
  },
  {
    number: "03",
    title: "AI Analyzes Everything",
    description:
      "Our AI identifies customer sentiment, recurring pain points, feature requests, and market trends.",
  },
  {
    number: "04",
    title: "Receive Actionable Insights",
    description:
      "Get SWOT reports, competitor comparisons, AI summaries, and recommendations—all in one dashboard.",
  },
];

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="border-b py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Workflow
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            From Reddit Discussions to Business Decisions
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            InsightFlow automates market research so you can spend less time
            reading comments and more time building better products.
          </p>

        </div>

        {/* Steps */}

        <div className="mt-20 grid gap-6 lg:grid-cols-4">

          {workflow.map((step, index) => (
            <div
              key={step.number}
              className="relative"
            >
              <Card className="h-full rounded-2xl">

                <CardContent className="p-8">

                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
                    {step.number}
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-4 leading-7 text-muted-foreground">
                    {step.description}
                  </p>

                </CardContent>

              </Card>

              {index < workflow.length - 1 && (
                <div className="absolute left-full top-1/2 hidden h-px w-6 -translate-y-1/2 bg-border lg:block" />
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}