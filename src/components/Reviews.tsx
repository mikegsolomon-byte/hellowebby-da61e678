import { Star, ArrowUpRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

export const GOOGLE_REVIEWS_URL = "https://share.google/HvcLpbLpQd0JQyTCs";

// Review text is copied word for word from the Google Business Profile.
const reviews = [
  {
    name: "Tara Walsh",
    business: "Hopeful Heart Art Therapy",
    featured: true,
    text: "HelloWebby offer a phenomenal service, I would highly recommend them to anyone looking to build a unique and professional website. When I contacted them initially to build an Art Therapy business website, I received a prompt response. Michael was the person I was in communication with throughout the whole process, he was so patient and understanding. It took me some time to develop the content for the website and I had lots of changes to make during the process, which Michael quickly updated as we went along and made some really cool and helpful suggestions. The website was up and running within a couple of weeks and it turned out better than I expected. The efficiency and professional approach of Michael and HelloWebby would be hard to match. Also what they have to offer comes at a really reasonable price. If there were 10 stars to rate this service, they would get all 10. Thanks so much for making me the perfect website for my Art Therapy Business, I couldn't be happier :)",
  },
  {
    name: "Martha O'Toole",
    business: "",
    featured: false,
    text: "Very professional, speedy replies, listened to all my requests and delivered a quality product in record time! Great service and wouldn’t hesitate in recommending them to anyone.",
  },
];

export const Stars = ({ className = "w-5 h-5" }: { className?: string }) => (
  <span className="inline-flex items-center gap-0.5" role="img" aria-label="5 out of 5 stars">
    {[0, 1, 2, 3, 4].map((i) => (
      <Star key={i} className={`${className} fill-primary text-foreground`} strokeWidth={1.75} aria-hidden="true" />
    ))}
  </span>
);

const Reviews = () => {
  const reveal = useReveal();
  return (
    <section id="reviews" className="relative px-4 overflow-hidden py-16 md:py-28">
      <div className="container relative mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-border bg-primary text-primary-foreground font-bold text-xs uppercase tracking-widest mb-6 elev-1">
              <span className="w-2 h-2 bg-foreground rounded-full" />
              Google Reviews
            </div>
            <h2 className="text-5xl md:text-7xl font-extrabold text-foreground leading-[0.9] tracking-tighter">
              What our <span className="gradient-text">clients say</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-5xl md:text-6xl font-extrabold tracking-tighter text-foreground">5.0</span>
            <div className="flex flex-col gap-1">
              <Stars />
              <span className="text-sm font-medium text-muted-foreground">Rated on Google</span>
            </div>
          </div>
        </div>

        <div ref={reveal.ref} className={`grid grid-cols-1 lg:grid-cols-3 gap-8 items-start ${reveal.className}`}>
          {reviews.map((review) => (
            <figure
              key={review.name}
              className={`bg-card border-4 border-foreground rounded-2xl p-6 md:p-8 elev-2 ${review.featured ? "lg:col-span-2" : ""}`}
            >
              <div className="flex items-center justify-between gap-4 mb-5">
                <Stars />
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Verified on Google</span>
              </div>
              <blockquote className={`text-foreground font-medium leading-relaxed ${review.featured ? "text-base md:text-lg" : "text-lg md:text-xl"}`}>
                “{review.text}”
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-border flex items-center gap-3">
                <span
                  className="w-11 h-11 shrink-0 rounded-full border border-border bg-primary text-primary-foreground font-extrabold flex items-center justify-center"
                  aria-hidden="true"
                >
                  {review.name.charAt(0)}
                </span>
                <span className="flex flex-col">
                  <span className="font-bold text-foreground">{review.name}</span>
                  {review.business && <span className="text-sm text-muted-foreground">{review.business}</span>}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-[52px] rounded-full px-6 whitespace-nowrap text-base font-semibold bg-card border border-border text-foreground hover:bg-muted elev-1 hover:-translate-y-0.5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Read our reviews on Google
            <ArrowUpRight className="w-[18px] h-[18px]" strokeWidth={2.6} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
