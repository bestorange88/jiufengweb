import Image from "next/image";
import { Heart, Leaf, Award, Users } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return [{ locale: "zh" }, { locale: "en" }];
}

const iconMap = [Heart, Leaf, Award, Users];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale = (locale === "en" ? "en" : "zh") as Locale;
  const dict = getDictionary(safeLocale);

  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <Image
          src="/images/tea-culture.jpg"
          alt="Tea culture"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-brand-dark/70" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            {dict.about.title}
          </h1>
          <p className="text-xl text-white/80 font-light">
            {dict.about.subtitle}
          </p>
        </div>
      </section>

      {/* Company Intro */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-600 leading-relaxed text-center">
              {dict.about.intro}
            </p>
          </div>

          {/* Key stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {[
              { num: "2026", label: safeLocale === "zh" ? "成立年份" : "Founded" },
              { num: "6+", label: safeLocale === "zh" ? "茶叶品类" : "Tea Categories" },
              { num: "30+", label: safeLocale === "zh" ? "合作茶园" : "Partner Gardens" },
              { num: "20+", label: safeLocale === "zh" ? "出口国家" : "Export Countries" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-6 bg-brand-50 rounded-2xl">
                <p className="text-3xl md:text-4xl font-bold text-brand mb-1">{stat.num}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tea Culture */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/images/premium-tea.jpg"
                alt="Tea culture"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                {dict.about.cultureTitle}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {dict.about.cultureDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-14">
            {dict.about.philosophyTitle}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {dict.about.philosophyValues.map((v, i) => {
              const Icon = iconMap[i];
              return (
                <div key={i} className="text-center group">
                  <div className="w-16 h-16 mx-auto rounded-full bg-brand-50 flex items-center justify-center mb-4 group-hover:bg-brand transition-colors">
                    <Icon className="w-7 h-7 text-brand group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{v.title}</h3>
                  <p className="text-sm text-gray-500">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Supply Chain */}
      <section className="py-16 md:py-24 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                {dict.about.supplyTitle}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {dict.about.supplyDesc}
              </p>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/images/factory.jpg"
                alt="Factory"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
