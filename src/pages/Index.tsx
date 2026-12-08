import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import PageMeta from "@/components/PageMeta";
import Hero from "@/components/Hero";
import WhoIsThisFor from "@/components/WhoIsThisFor";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import RecentWork from "@/components/RecentWork";
import Reviews from "@/components/Reviews";
import WhatYouGet from "@/components/WhatYouGet";
import FAQ from "@/components/FAQ";
import NewsletterCTA from "@/components/NewsletterCTA";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import Footer from "@/components/Footer";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      {/* The home page was the only sitemap URL with no canonical, so Google saw
          hellowebby.com/ and www.hellowebby.com/ as two identical pages with no
          instruction. Title, description and og:* match index.html exactly. */}
      <PageMeta
        title="hellowebby | Small Business Websites from €49/month"
        description="Professional websites for Irish small businesses from €49/month. See it free before you pay. Unlimited updates. Cancel anytime after your first 30 days."
        path="/"
      />
      <Navigation />
      <Hero />
      <HowItWorks />
      <WhoIsThisFor />
      <WhatYouGet />
      <Pricing />
      <RecentWork />
      <Reviews />
      <FAQ />
      <NewsletterCTA />
      <Footer />
      <StickyMobileCTA />
    </div>
  );
};

export default Index;
