import { useEffect, useState, type MouseEvent } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import logoMark from "@/assets/hellowebby-mark.png";
import IntakeFormDialog from "./IntakeFormDialog";
import { industries } from "@/data/industries";

const linkClass =
  "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors";
const mobileLinkClass =
  "flex min-h-11 items-center rounded-lg px-3 text-base font-semibold text-foreground hover:bg-primary/30 transition-colors";

const sections = [
  { id: "features", label: "Features" },
  { id: "how-it-works", label: "How It Works" },
  { id: "pricing", label: "Pricing" },
];

const Navigation = () => {
  const [formOpen, setFormOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else if (location.pathname !== "/") {
      navigate(`/#${id}`);
    }
  };

  // Real links (crawlable, open-in-new-tab friendly) that scroll smoothly on a plain click.
  const sectionClick = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    scrollToSection(id);
  };

  const openContact = () => {
    setMenuOpen(false);
    setFormOpen(true);
  };

  return (
    <nav
      aria-label="Main"
      className="fixed top-0 w-full bg-background/80 backdrop-blur-xl z-50 border-b border-border"
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2.5">
            <img src={logoMark} alt="HelloWebby" className="h-10 w-auto" />
            <span className="font-extrabold text-xl tracking-tight">HelloWebby</span>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`/#${section.id}`}
                onClick={sectionClick(section.id)}
                className={linkClass}
              >
                {section.label}
              </a>
            ))}

            <div className="relative group">
              <Link to="/industries" className={`${linkClass} inline-flex items-center gap-1`}>
                Industries
                <ChevronDown
                  className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity motion-reduce:transition-none absolute left-1/2 -translate-x-1/2 top-full pt-3 w-64">
                <ul className="rounded-2xl border-2 border-foreground bg-background p-2 shadow-[4px_4px_0_0_hsl(var(--foreground))]">
                  {industries.map((industry) => (
                    <li key={industry.slug}>
                      <Link
                        to={`/industries/${industry.slug}`}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-primary/30 transition-colors"
                      >
                        {industry.name}
                      </Link>
                    </li>
                  ))}
                  <li className="mt-1 border-t border-border pt-1">
                    <Link
                      to="/industries"
                      className="block rounded-lg px-3 py-2 text-sm font-bold text-foreground hover:bg-primary/30 transition-colors"
                    >
                      All industries
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <a href="/#faq" onClick={sectionClick("faq")} className={linkClass}>
              FAQ
            </a>
            <button type="button" onClick={openContact} className={linkClass}>
              Contact
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn-ink text-sm h-10 px-4 sm:pl-5 sm:pr-2 whitespace-nowrap"
              onClick={() => scrollToSection("pricing")}
            >
              <span className="sm:hidden">Get started</span>
              <span className="hidden sm:inline">Get my website</span>
              <span className="hidden sm:inline-flex" aria-hidden="true">
                <span className="btn-ink-chip w-7 h-7">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.6} />
                </span>
              </span>
            </button>
            <button
              type="button"
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-foreground bg-background text-foreground"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="lg:hidden border-t border-border bg-background max-h-[calc(100vh-4rem)] overflow-y-auto"
      >
        <div className="container mx-auto px-4 py-3">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`/#${section.id}`}
              onClick={sectionClick(section.id)}
              className={mobileLinkClass}
            >
              {section.label}
            </a>
          ))}
          <a href="/#faq" onClick={sectionClick("faq")} className={mobileLinkClass}>
            FAQ
          </a>
          <button type="button" onClick={openContact} className={`${mobileLinkClass} w-full text-left`}>
            Contact
          </button>

          <div className="mt-2 border-t border-border pt-3">
            <Link to="/industries" className={mobileLinkClass}>
              Industries
            </Link>
            <ul className="grid grid-cols-2 gap-x-2">
              {industries.map((industry) => (
                <li key={industry.slug}>
                  <Link
                    to={`/industries/${industry.slug}`}
                    className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-primary/30 transition-colors"
                  >
                    {industry.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <IntakeFormDialog open={formOpen} onOpenChange={setFormOpen} selectedPlan="General enquiry" />
    </nav>
  );
};

export default Navigation;
