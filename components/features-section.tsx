"use client"

import { Bot, Workflow, LineChart } from "lucide-react"

const features = [
  {
    id: 1,
    icon: Bot,
    title: "AI-Powered Chatbots",
    description:
      "Deploy intelligent chatbots that understand context, learn from conversations, and deliver human-like responses to your customers 24/7.",
  },
  {
    id: 2,
    icon: Workflow,
    title: "Visual Flow Builder",
    description:
      "Design complex automation workflows with our intuitive drag-and-drop builder. No coding required, just pure automation power.",
  },
  {
    id: 3,
    icon: LineChart,
    title: "Real-Time Insights",
    description:
      "Monitor performance metrics, conversation analytics, and customer behavior patterns with beautiful dashboards and reports.",
  },
]

export function FeaturesSection() {
  return (
    <section className="relative py-20 px-4 sm:py-24 md:py-32 lg:py-40">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,var(--dark-surface)_50%,transparent_100%)] opacity-50" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20">
          <div className="inline-block">
            <h2 className="text-balance text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-4">
              Everything you need
              <br />
              to automate WhatsApp
            </h2>
            <div className="h-1.5 w-32 bg-gradient-to-r from-accent to-primary rounded-full" />
          </div>
          <p className="text-balance text-xl text-muted-foreground max-w-2xl mt-6">
            Powerful features designed to help you engage customers, automate workflows, and drive revenue through
            WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={feature.id} className="group relative" style={{ marginTop: `${index * 2}rem` }}>
                <div className="relative h-full rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-accent/70 hover:shadow-2xl hover:-translate-y-2">
                  {/* Side accent bar */}
                  <div className="absolute left-0 top-8 bottom-8 w-1 bg-gradient-to-b from-primary to-accent rounded-r-full transition-all duration-300 group-hover:w-1.5" />

                  {/* Icon with unique background shape */}
                  <div className="mb-6 inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 text-accent transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="w-8 h-8" />
                  </div>

                  {/* Title with gradient on hover */}
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed text-lg">{feature.description}</p>

                  {/* Animated arrow on hover */}
                  <div className="mt-6 flex items-center gap-2 text-accent font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span>Explore feature</span>
                    <svg
                      className="w-5 h-5 transition-transform group-hover:translate-x-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
