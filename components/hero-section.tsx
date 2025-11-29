import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Users, TrendingUp } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative px-4 pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-primary/10 backdrop-blur-sm px-5 py-2.5 text-sm font-medium text-primary border border-primary/20">
            <Sparkles className="h-4 w-4" />
            <span>Powering 50K+ WhatsApp conversations daily</span>
          </div>

          <h1 className="mb-6 max-w-5xl text-balance text-5xl font-extrabold tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Scale WhatsApp Support with{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
              AI Automation
            </span>
          </h1>

          <p className="mb-10 max-w-2xl text-pretty text-xl text-muted-foreground md:text-2xl leading-relaxed">
            Transform customer conversations into growth. Automate responses, nurture leads, and close deals—all on
            WhatsApp.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row mb-12">
            <Button
              size="lg"
              className="group h-14 px-8 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:shadow-lg hover:shadow-primary/25 transition-all"
            >
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 border-2 border-border hover:bg-card hover:border-accent/50 bg-transparent"
            >
              View Demo
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 w-full max-w-3xl">
            <div className="flex flex-col items-center gap-2 p-6 rounded-2xl bg-card/30 backdrop-blur-sm border border-border/50">
              <Users className="h-8 w-8 text-accent mb-2" />
              <div className="text-3xl font-bold text-foreground">10K+</div>
              <div className="text-sm text-muted-foreground">Active Users</div>
            </div>
            <div className="flex flex-col items-center gap-2 p-6 rounded-2xl bg-card/30 backdrop-blur-sm border border-border/50">
              <TrendingUp className="h-8 w-8 text-accent mb-2" />
              <div className="text-3xl font-bold text-foreground">3.5M+</div>
              <div className="text-sm text-muted-foreground">Messages Sent</div>
            </div>
            <div className="flex flex-col items-center gap-2 p-6 rounded-2xl bg-card/30 backdrop-blur-sm border border-border/50">
              <Sparkles className="h-8 w-8 text-accent mb-2" />
              <div className="text-3xl font-bold text-foreground">98%</div>
              <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
