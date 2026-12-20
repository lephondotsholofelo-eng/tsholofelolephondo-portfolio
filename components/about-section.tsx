import { MapPin, GraduationCap, Sparkles } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Section Header */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <h2 className="text-sm font-mono text-primary uppercase tracking-wider mb-2">
                About
              </h2>
              <p className="text-2xl font-semibold text-foreground">
                A bit about me
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-2 space-y-6">
            <p className="text-muted-foreground leading-relaxed text-lg">
              I&apos;m a final-year Bachelor of Computing student at{" "}
              <span className="text-foreground font-medium">Belgium Campus iTversity</span>,
              specialising in Software Engineering. I&apos;ve kept an average above 70% for
              three years. I like the parts of software most people avoid: database design,
              wiring code to hardware, and getting something from &ldquo;works on my
              machine&rdquo; to actually live.
            </p>

            <p className="text-muted-foreground leading-relaxed text-lg">
              The project I&apos;m proudest of is the Automated Mini-Smart Farm, which I built
              with engineering students from{" "}
              <span className="text-foreground font-medium">Pennsylvania State University</span>.
              It&apos;s a hands-on STEM tool for South African primary schools, and I programmed
              the ESP32. Working across time zones and disciplines taught me more about
              communication than any course. Outside the classroom I&apos;ve built Mustard
              Seed Studio&apos;s website for a real client, and LeadFlow CRM as a personal
              project.
            </p>

            <p className="text-muted-foreground leading-relaxed text-lg">
              Teaching keeps me sharp. I tutor around 20 students a month in programming,
              databases and linear programming, and I&apos;m Head of Department in the Choir
              Club. Music is a big part of my life, and I write and release my own songs. In
              December 2026 I spent a week at{" "}
              <span className="text-foreground font-medium">Standard Bank CIB&apos;s Summer School</span>,
              which got me thinking about how technology can help a business grow.
            </p>

            {/* Quick Info Cards */}
            <div className="grid sm:grid-cols-3 gap-4 pt-6">
              <div className="p-4 bg-card rounded-lg border border-border">
                <MapPin size={20} className="text-primary mb-2" />
                <p className="text-sm text-muted-foreground">Based in</p>
                <p className="text-foreground font-medium">Midrand, Gauteng</p>
              </div>
              <div className="p-4 bg-card rounded-lg border border-border">
                <GraduationCap size={20} className="text-primary mb-2" />
                <p className="text-sm text-muted-foreground">Studying</p>
                <p className="text-foreground font-medium">BComp, Software Engineering</p>
              </div>
              <div className="p-4 bg-card rounded-lg border border-border">
                <Sparkles size={20} className="text-primary mb-2" />
                <p className="text-sm text-muted-foreground">Focus</p>
                <p className="text-foreground font-medium">Full-Stack &amp; Cloud</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
