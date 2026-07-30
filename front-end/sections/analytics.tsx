import { Card, CardContent } from "@/components/ui/card";

const analytics = [
  {
    title: "Customer Sentiment",
    value: "72%",
    subtitle: "Positive discussions",
    description:
      "Understand how customers feel about products through AI-powered sentiment analysis.",
  },
  {
    title: "Trending Topics",
    value: "14",
    subtitle: "Topics discovered",
    description:
      "Automatically identify the subjects customers discuss the most across Reddit.",
  },
  {
    title: "Competitors Tracked",
    value: "28",
    subtitle: "Active products",
    description:
      "Monitor competitors and compare customer opinions side by side.",
  },
  {
    title: "AI Reports",
    value: "148",
    subtitle: "Generated this month",
    description:
      "Receive executive summaries and actionable insights in just a few minutes.",
  },
];

export function AnalyticsSection() {
  return (
    <section
      id="analytics"
      className="border-b py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Analytics
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Insights That Drive Better Decisions
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Transform thousands of Reddit discussions into measurable insights.
            Discover customer sentiment, trending topics, competitor performance,
            and AI-powered recommendations—all in one place.
          </p>

        </div>

        {/* Analytics Cards */}

        <div className="mt-16 grid gap-6 md:grid-cols-2">

          {analytics.map((item) => (
            <Card
              key={item.title}
              className="rounded-2xl"
            >
              <CardContent className="p-8">

                <p className="text-sm font-medium text-muted-foreground">
                  {item.title}
                </p>

                <h3 className="mt-3 text-5xl font-bold">
                  {item.value}
                </h3>

                <p className="mt-2 text-primary font-medium">
                  {item.subtitle}
                </p>

                <p className="mt-6 leading-7 text-muted-foreground">
                  {item.description}
                </p>

              </CardContent>
            </Card>
          ))}

        </div>

        {/* Bottom Summary */}

        <div className="mt-16 rounded-3xl border bg-muted/30 p-10">

          <div className="max-w-4xl">

            <h3 className="text-2xl font-bold">
              AI-Powered Business Intelligence
            </h3>

            <p className="mt-6 leading-8 text-muted-foreground">
              Every report combines Reddit discussions, customer sentiment,
              recurring pain points, feature requests, and competitor analysis
              into a single, easy-to-understand summary—helping product teams
              make faster and smarter decisions.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}