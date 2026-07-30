import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    emoji: "🧠",
    title: "AI Reports",
    description:
      "Generate executive summaries from thousands of Reddit discussions in seconds. Instantly understand customer opinions without reading every comment.",
  },
  {
    emoji: "📊",
    title: "Sentiment Analysis",
    description:
      "Track positive, neutral, and negative sentiment to discover how people truly feel about products, competitors, or market trends.",
  },
  {
    emoji: "🎯",
    title: "Competitor Analysis",
    description:
      "Compare competing products side by side and uncover strengths, weaknesses, opportunities, and recurring customer complaints.",
  },
  {
    emoji: "🔍",
    title: "AI Search",
    description:
      "Ask questions in natural language and receive AI-powered answers backed by relevant Reddit discussions using RAG.",
  },
  {
    emoji: "⚡",
    title: "Real-Time Monitoring",
    description:
      "Continuously monitor Reddit for new discussions so you're always aware of emerging trends and customer feedback.",
  },
  {
    emoji: "📄",
    title: "Export Reports",
    description:
      "Download AI-generated reports in multiple formats and easily share insights with your team or stakeholders.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-b py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Features
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Everything You Need to Build Better Products
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            From collecting Reddit discussions to generating AI-powered insights,
            InsightFlow gives your team everything needed to understand customers,
            analyze competitors, and make confident product decisions.
          </p>
        </div>

        {/* Feature Cards */}

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="rounded-2xl transition-all hover:border-primary"
            >
              <CardContent className="p-8">

                <div className="text-4xl">
                  {feature.emoji}
                </div>

                <h3 className="mt-6 text-2xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-muted-foreground">
                  {feature.description}
                </p>

              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}