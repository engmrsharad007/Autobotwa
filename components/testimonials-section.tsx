import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "E-commerce Manager",
    company: "Fashion Boutique Co.",
    content:
      "AutoBotWa transformed how we handle customer inquiries. We've seen a 70% reduction in response time and our team can focus on complex issues while the bot handles FAQs seamlessly.",
    rating: 5,
    image: "/professional-woman-smiling.png",
  },
  {
    name: "Raj Patel",
    role: "Operations Director",
    company: "TechServe Solutions",
    content:
      "The automation capabilities are incredible. We're now handling 3x more customer conversations with the same team size. The ROI was clear within the first month.",
    rating: 5,
    image: "/professional-man-confident.jpg",
  },
  {
    name: "Maria Garcia",
    role: "Marketing Head",
    company: "GrowthLab Agency",
    content:
      "Best investment we made this year. The WhatsApp campaigns we run through AutoBotWa have 10x better engagement than email. Our clients are seeing real results.",
    rating: 5,
    image: "/professional-woman-headshot.png",
  },
]

export function TestimonialsSection() {
  return (
    <section className="px-4 py-20 md:py-32 relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--dark-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--dark-border)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="mb-20 grid md:grid-cols-2 gap-8 items-end">
          <div>
            <h2 className="text-balance text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Loved by Teams Worldwide
            </h2>
          </div>
          <div>
            <p className="text-pretty text-xl text-muted-foreground">
              Join thousands of businesses automating WhatsApp and achieving remarkable results
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group relative rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-accent/50 hover:shadow-xl ${
                index === 1 ? "lg:translate-y-8" : ""
              }`}
            >
              <Quote className="absolute top-6 right-6 h-12 w-12 text-accent/10 transition-all duration-300 group-hover:text-accent/20" />

              {/* Rating Stars */}
              <div className="mb-6 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>

              <p className="mb-8 text-pretty text-lg text-foreground/90 leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-accent/20"
                />
                <div>
                  <div className="font-bold text-foreground text-lg">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  <div className="text-sm text-accent">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
