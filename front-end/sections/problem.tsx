import { Card, CardContent } from "@/components/ui/card";

const problems = [
  {
    emoji: "😫",
    title: "Manual Research",
    description:
      "Searching multiple subreddits, opening hundreds of posts, and reading endless comment threads takes valuable time.",
  },
  {
    emoji: "⏳",
    title: "Hours Wasted",
    description:
      "Understanding customer opinions requires reviewing thousands of comments before finding meaningful insights.",
  },
  {
    emoji: "💡",
    title: "Missed Opportunities",
    description:
      "Important feature requests, recurring pain points, and competitor weaknesses are often buried inside discussions.",
  },
];

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="border-b py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            The Problem
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Stop Reading Thousands of Reddit Comments
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Product research shouldn't require hours of scrolling through Reddit.
            Valuable customer feedback is everywhere—but finding the right insights
            is slow, repetitive, and frustrating.
          </p>
        </div>

        {/* Problem Cards */}

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {problems.map((problem) => (
            <Card
              key={problem.title}
              className="rounded-2xl"
            >
              <CardContent className="p-8">
                <div className="text-4xl">
                  {problem.emoji}
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  {problem.title}
                </h3>

                <p className="mt-4 leading-7 text-muted-foreground">
                  {problem.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Solution */}

        <div className="mx-auto mt-20 max-w-4xl rounded-3xl border bg-muted/30 p-10 text-center">

          <h3 className="text-3xl font-bold">
            Let AI Do the Research
          </h3>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            InsightFlow AI automatically collects Reddit discussions,
            analyzes customer sentiment, identifies recurring pain points,
            compares competitors, and delivers clear, actionable reports—
            so you can focus on building better products instead of reading comments.
          </p>

        </div>

      </div>
    </section>
  );
}