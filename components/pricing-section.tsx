import { Button } from "@/components/ui/button"
import { Check, Zap } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "29",
    description: "Perfect for small businesses getting started",
    features: [
      "Up to 1,000 messages/month",
      "Basic automation workflows",
      "2 team members",
      "Email support",
      "Basic analytics",
      "WhatsApp integration",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Professional",
    price: "79",
    description: "For growing businesses with higher volume",
    features: [
      "Up to 10,000 messages/month",
      "Advanced automation workflows",
      "10 team members",
      "Priority support",
      "Advanced analytics & reports",
      "WhatsApp + Multi-channel",
      "Custom integrations",
      "AI-powered responses",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations with custom needs",
    features: [
      "Unlimited messages",
      "Enterprise automation suite",
      "Unlimited team members",
      "24/7 dedicated support",
      "Custom analytics dashboard",
      "All integrations included",
      "Dedicated account manager",
      "Custom AI training",
      "SLA guarantees",
    ],
    cta: "Contact Sales",
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section className="px-4 py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--dark-surface)_0%,var(--dark-bg)_100%)]" />

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="mb-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary mb-6 border border-primary/20">
            <Zap className="h-4 w-4" />
            <span>Simple Pricing</span>
          </div>
          <h2 className="mb-6 text-balance text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Choose Your Growth Plan
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-xl text-muted-foreground">
            Start free, scale as you grow. All plans include 14-day trial with full features.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 lg:gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl border p-10 transition-all duration-300 ${
                plan.popular
                  ? "border-accent bg-card shadow-2xl shadow-accent/20 lg:scale-105 lg:-mt-4 lg:mb-4"
                  : "border-border bg-card/40 hover:border-accent/30 hover:bg-card/60"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 -right-3">
                  <div className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-accent px-5 py-2 text-sm font-bold text-white shadow-lg">
                    <Zap className="h-4 w-4 fill-current" />
                    Best Value
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-8">
                <h3 className="mb-3 text-2xl font-bold text-foreground">{plan.name}</h3>
                <p className="text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-8">
                {plan.price === "Custom" ? (
                  <div className="text-5xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Custom
                  </div>
                ) : (
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-extrabold text-foreground">${plan.price}</span>
                    <span className="text-lg text-muted-foreground">/month</span>
                  </div>
                )}
              </div>

              <Button
                className={`mb-10 w-full h-12 text-base font-semibold transition-all ${
                  plan.popular
                    ? "bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg hover:shadow-accent/30"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {plan.cta}
              </Button>

              {/* Features List */}
              <ul className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span className="text-foreground/90">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            All plans include SSL encryption, automatic backups, and 99.9% uptime guarantee.
          </p>
        </div>
      </div>
    </section>
  )
}
