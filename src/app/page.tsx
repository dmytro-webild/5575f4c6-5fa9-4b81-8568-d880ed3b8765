"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroSplitDoubleCarousel from "@/components/sections/hero/HeroSplitDoubleCarousel";
import FeatureBento from "@/components/sections/feature/FeatureBento";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import FeatureCardSixteen from "@/components/sections/feature/FeatureCardSixteen";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import TeamCardFive from "@/components/sections/team/TeamCardFive";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBase from "@/components/sections/footer/FooterBase";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import { Sparkles, ArrowUpRight, Zap, Target, Flame, Skull, Users, Award, Shield, Cpu, Gamepad2, Settings } from "lucide-react";

export default function iMproperStudioPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="none"
      cardStyle="glass-elevated"
      primaryButtonStyle="metallic"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <ReactLenis root>
        <NavbarLayoutFloatingOverlay
          brandName="iMproper studiO"
          navItems={[
            { name: "Games", id: "games" },
            { name: "Studio", id: "studio" },
            { name: "Support", id: "support" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Play Now", href: "#contact" }}
        />
        <HeroSplitDoubleCarousel
          title="Crafting Immersive Realities"
          description="Welcome to iMproper studiO. We push the boundaries of game design to deliver intense, memorable player experiences starting with our flagship title: BE ALERT."
          tag="Now In Production"
          tagIcon={Flame}
          tagAnimation="slide-up"
          background={{ variant: "canvas-reveal" }}
          buttons={[
            { text: "Learn About BE ALERT", href: "#games" },
            { text: "Join The Community", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
          carouselPosition="right"
          leftCarouselItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/science-fiction-scene_456031-52.jpg", imageAlt: "BE ALERT Concept Art" },
            { imageSrc: "http://img.b2bpic.net/free-photo/fantastic-aliens-with-glowing-neon-colours_23-2151648360.jpg", imageAlt: "Character Design" },
            { imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-wooden-road-leading-train-covered-with-snow_181624-37840.jpg", imageAlt: "Environment Detail" },
          ]}
          rightCarouselItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/rendering-abstract-futuristic-background-with-glowing-neon-blue-lights_181624-26042.jpg", imageAlt: "Gameplay UI" },
            { imageSrc: "http://img.b2bpic.net/free-vector/abstract-banner-collection_1040-384.jpg", imageAlt: "Level Design" },
            { imageSrc: "http://img.b2bpic.net/free-photo/dark-style-ninja-naruto_23-2151278783.jpg", imageAlt: "Combat Sequence" },
          ]}
          carouselItemClassName="!aspect-[4/5]"
        />
        <FeatureBento
          title="Our Studio Philosophy"
          description="We focus on player agency, intense atmosphere, and high-fidelity mechanics."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              title: "Intense Atmosphere",              description: "Crafting hyper-realistic environments that test your nerves.",              bentoComponent: "reveal-icon",              icon: Skull,
            },
            {
              title: "Responsive Controls",              description: "Fluid, precise mechanics designed for high-stakes competition.",              bentoComponent: "reveal-icon",              icon: Zap,
            },
            {
              title: "Constant Innovation",              description: "Pioneering new gameplay loops in the FPS and Survival genres.",              bentoComponent: "reveal-icon",              icon: Cpu,
            }
          ]}
        />
        <FeatureCardTwentySix
          title="Game Portfolio"
          description="Our debut project represents our commitment to excellence."
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "View Project Roadmap", href: "#contact" }]}
          features={[
            {
              title: "BE ALERT",              description: "High-tension tactical survival horror.",              imageSrc: "http://img.b2bpic.net/free-photo/piece-lumber-boo-caption_23-2147679579.jpg",              imageAlt: "BE ALERT Logo",              buttonIcon: ArrowUpRight,
              buttonHref: "#"
            },
            { title: "Alpha v0.1", description: "Development phase.", buttonIcon: ArrowUpRight, buttonHref: "#" },
            { title: "Community", description: "Closed beta access.", buttonIcon: ArrowUpRight, buttonHref: "#" },
            { title: "Upcoming", description: "More titles in early concept.", buttonIcon: ArrowUpRight, buttonHref: "#" },
          ]}
        />
        <MetricCardOne
          title="Studio Impact"
          description="By the numbers: Building a foundation for a new generation of gaming."
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          metrics={[
            { id: "p1", value: "1", title: "Active Project", description: "BE ALERT currently in Alpha", icon: Target },
            { id: "p2", value: "500+", title: "Wishlists", description: "Community players waiting to drop in", icon: Users },
            { id: "p3", value: "100%", title: "Dedication", description: "Commitment to player-first design", icon: Award },
          ]}
        />
        <ContactCTA
          tag="Get in Touch"
          title="Ready to Enter the Arena?"
          description="Join our development journey, report bugs, or request early access to BE ALERT today."
          background={{ variant: "rotated-rays-animated" }}
          buttons={[
            { text: "Get Early Access", href: "#contact" },
            { text: "Contact Dev Team", href: "mailto:support@improperstudio.com" },
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
        <FooterBase
          logoText="iMproper studiO"
          copyrightText="© 2025 | iMproper studiO"
          columns={[
            { title: "Games", items: [{ label: "BE ALERT", href: "#" }] },
            { title: "Studio", items: [{ label: "About Us", href: "#" }, { label: "Careers", href: "#" }] },
            { title: "Legal", items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms", href: "#" }] },
          ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}
