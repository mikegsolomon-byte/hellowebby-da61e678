import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useReveal } from "@/hooks/useReveal";
import emcallPreview from "@/assets/emcall-website-preview.png.asset.json";

const works = [
  {
    name: "Smart Defibs",
    label: "Medical equipment · Subscription",
    category: "Medical",
    outcome: "Subscription defibrillator service with plans, training and an online product catalogue.",
    url: "https://www.smartdefibs.com",
    image: "/recent-work/smart-defibs.png",
    thumb: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.smartdefibs.com?w=1200",
  },
  {
    name: "Invoice Pal",
    label: "SaaS · Invoicing",
    category: "SaaS",
    outcome: "A voice-to-invoice app that turns a spoken job description into a professional invoice in seconds.",
    url: "https://invoicepal.net",
    image: "/recent-work/invoice-pal.png",
    thumb: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Finvoicepal.net?w=1200",
  },
  {
    name: "Hopeful Heart",
    label: "Art therapy practice",
    category: "Therapy",
    outcome: "A calm, welcoming site for a Carlow art therapist, explaining her services and making it easy to get in touch.",
    url: "https://hopefulheartarttherapy.ie",
    image: "/recent-work/hopeful-heart.png",
    thumb: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fhopefulheartarttherapy.ie?w=1200",
  },
  {
    name: "Emcall",
    label: "Public safety · Defibrillator finder",
    category: "Public safety",
    outcome: "A public-safety app that helps people find their nearest defibrillator.",
    url: "https://emcall.ie",
    image: emcallPreview.url,
    thumb: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Femcall.ie?w=1200",
  },
];

const RecentWork = () => {
  const reveal = useReveal();
  return (
    <section id="recent-work" aria-labelledby="recent-work-heading" className="relative px-4 section-light overflow-hidden py-12 md:py-16">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 border border-primary/30 bg-primary/15 text-foreground font-semibold text-xs uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 bg-primary rounded-full" />
            Our Portfolio
          </div>
          <h2 id="recent-work-heading" className="text-4xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tighter">
            Websites <span className="gradient-text">we've built</span>
          </h2>
        </div>

        <div ref={reveal.ref} className={`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 ${reveal.className}`}>
          {works.map((work) => (
            <a
              key={work.url}
              href={work.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${work.name} website (opens in a new tab)`}
              className="group block w-full max-w-sm mx-auto sm:max-w-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 rounded-2xl"
            >
              <Card className="flex flex-col bg-card border border-border rounded-2xl h-full overflow-hidden shadow-sm transition-all duration-300 group-hover:border-primary/60 group-hover:shadow-lg motion-safe:group-hover:-translate-y-1">
                <div className="bg-muted/60 p-3 pb-0">
                  <div className="flex items-center gap-1.5 h-6 px-2.5 rounded-t-lg border border-border border-b-0 bg-card" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/25" />
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/15" />
                  </div>
                  <div className="aspect-[4/3] bg-muted border border-border rounded-b-lg overflow-hidden">
                    <img
                      src={work.image}
                      data-stage="local"
                      alt={`${work.label} — website we built`}
                      loading="lazy"
                      onError={(e) => {
                        const el = e.currentTarget;
                        if (el.dataset.stage === "local") { el.dataset.stage = "thumb"; el.src = work.thumb; }
                        else if (el.dataset.stage === "thumb") { el.dataset.stage = "placeholder"; el.src = "/placeholder.svg"; }
                      }}
                      className="w-full h-full object-contain object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
                <CardContent className="flex flex-col flex-1 p-5">
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground mb-2">{work.category}</span>
                  <h3 className="text-xl font-bold mb-2 text-foreground tracking-tight">{work.name}</h3>
                  <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{work.outcome}</p>
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
                    <span className="font-semibold text-foreground text-sm">Visit site</span>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/15 text-foreground group-hover:bg-primary transition-colors">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentWork;
