import Link from "next/link";

import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="border-b">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col items-center justify-center px-6 text-center">

        {/* Badge */}

        <div className="mb-8 rounded-full border bg-muted px-4 py-1.5 text-sm font-medium">
          🚀 AI-powered Reddit Market Intelligence
        </div>

        {/* Heading */}

        <h1 className="max-w-5xl text-5xl font-extrabold tracking-tight md:text-6xl lg:text-7xl">
          Turn Reddit Conversations Into{" "}
          <span className="text-primary">
            Product Intelligence
          </span>
        </h1>

        {/* Description */}

        <p className="mt-8 max-w-3xl text-lg leading-8 text-muted-foreground md:text-xl">
          Discover what customers really think about your competitors.
          Analyze thousands of Reddit discussions, uncover pain points,
          identify market opportunities, and generate AI-powered reports
          in minutes instead of days.
        </p>

        {/* Buttons */}

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" >
            <Link href="/register">
              Start Free
            </Link>
          </Button>

          <Button size="lg" variant="outline">
            Watch Demo
          </Button>
        </div>

        {/* Social Proof */}

        <p className="mt-10 text-sm text-muted-foreground">
          ⭐ Trusted by founders, startups, and product teams.
        </p>
      </div>
    </section>
  );
}