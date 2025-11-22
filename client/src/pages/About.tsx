import { StatCard } from "@/components/StatCard";
import { FeatureCard } from "@/components/FeatureCard";
import { Database, Globe, TrendingUp, Shield, Users, Award } from "lucide-react";

export default function About() {
  const stats = [
    { number: "180+", label: "Countries Covered" },
    { number: "150+", label: "Currencies Tracked" },
    { number: "24/7", label: "Live Updates" },
    { number: "99.9%", label: "Uptime Guarantee" },
  ];

  const features = [
    {
      icon: Database,
      title: "Comprehensive Database",
      description: "Access the most complete and up-to-date currency information available online.",
    },
    {
      icon: Globe,
      title: "Global Coverage",
      description: "Information from every corner of the world, all in one convenient platform.",
    },
    {
      icon: TrendingUp,
      title: "Real-Time Updates",
      description: "Get the latest exchange rates and currency data updated in real-time.",
    },
    {
      icon: Shield,
      title: "Trusted Data",
      description: "Reliable information sourced from official government and financial institutions.",
    },
    {
      icon: Users,
      title: "User-Friendly",
      description: "Intuitive interface designed for both beginners and finance professionals.",
    },
    {
      icon: Award,
      title: "Industry Leader",
      description: "Recognized as the premier source for global currency information.",
    },
  ];

  return (
    <div>
      <section className="bg-card py-16 shadow-sm">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-5 text-primary" data-testid="text-about-title">
                About WorldCurrencies
              </h2>
              <p className="text-lg leading-relaxed mb-5" data-testid="text-about-description-1">
                Welcome to WorldCurrencies, your comprehensive resource for global currency information.
                We provide accurate, up-to-date data on currencies from around the world, helping
                businesses, travelers, and finance enthusiasts make informed decisions.
              </p>
              <p className="text-lg leading-relaxed mb-5" data-testid="text-about-description-2">
                Our platform aggregates data from trusted sources to deliver the most reliable
                currency exchange rates, country information, and financial insights. Whether you're
                planning international travel, conducting business abroad, or studying global economics,
                WorldCurrencies is your trusted companion.
              </p>
              <p className="text-lg leading-relaxed" data-testid="text-about-description-3">
                With coverage of over 180 countries and 150+ currencies, we're committed to providing
                the most comprehensive and accessible currency database on the web.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {stats.map((stat) => (
                <StatCard key={stat.label} number={stat.number} label={stat.label} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-primary/10 p-12 rounded-lg">
                <h3 className="text-2xl font-bold mb-4 text-primary">Our Mission</h3>
                <p className="text-lg leading-relaxed">
                  To democratize access to financial information by providing free, accurate, and
                  comprehensive currency data to users worldwide.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold mb-5 text-primary">
                Our Commitment
              </h2>
              <p className="text-lg leading-relaxed mb-5">
                At WorldCurrencies, we believe that access to accurate financial information should
                be universal. Our mission is to provide the most comprehensive, reliable, and
                user-friendly currency database available to everyone, completely free of charge.
              </p>
              <p className="text-lg leading-relaxed">
                We're constantly working to improve our platform, expand our coverage, and deliver
                new features that help our users better understand the global financial landscape.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-5">
          <h2 className="text-3xl font-bold text-center mb-12 text-primary">
            What Sets Us Apart
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
