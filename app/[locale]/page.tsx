import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Truck, Shield, Award, Leaf, Globe, Package } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return [{ locale: "zh" }, { locale: "en" }];
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale = (locale === "en" ? "en" : "zh") as Locale;
  const dict = getDictionary(safeLocale);

  const features = [
    {
      icon: Leaf,
      title: safeLocale === "zh" ? "源头直供" : "Direct from Origin",
      desc: safeLocale === "zh" ? "与全国主要茶区茶园直接合作" : "Direct partnerships with tea gardens across China",
    },
    {
      icon: Shield,
      title: safeLocale === "zh" ? "品质保证" : "Quality Assured",
      desc: safeLocale === "zh" ? "严格质检，每批茶叶可溯源" : "Rigorous inspection, every batch traceable",
    },
    {
      icon: Truck,
      title: safeLocale === "zh" ? "全球配送" : "Global Shipping",
      desc: safeLocale === "zh" ? "专业物流，安全送达世界各地" : "Professional logistics, safe delivery worldwide",
    },
    {
      icon: Award,
      title: safeLocale === "zh" ? "匠心工艺" : "Master Craftsmanship",
      desc: safeLocale === "zh" ? "传承百年制茶技艺" : "Centuries-old tea-making traditions",
    },
    {
      icon: Globe,
      title: safeLocale === "zh" ? "跨境服务" : "Cross-border Service",
      desc: safeLocale === "zh" ? "多语言支持，海关清关协助" : "Multi-language support, customs clearance assistance",
    },
    {
      icon: Package,
      title: safeLocale === "zh" ? "定制包装" : "Custom Packaging",
      desc: safeLocale === "zh" ? "OEM/ODM服务，满足品牌需求" : "OEM/ODM services for your brand needs",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero-tea-field.jpg"
          alt="Tea plantation"
          fill
          className="object-cover"
          priority
        />
        <div className="video-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight animate-fade-in-up">
            {dict.hero.tagline}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white/70 font-light mb-3 animate-fade-in-up animate-delay-100">
            {dict.hero.taglineEn}
          </p>
          <p className="text-sm sm:text-base text-white/60 mb-10 max-w-2xl mx-auto animate-fade-in-up animate-delay-200">
            {dict.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-300">
            <Link
              href={`/${safeLocale}/products/`}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand text-white rounded-full text-sm font-medium hover:bg-brand-light transition-colors shadow-lg hover:shadow-xl"
            >
              {dict.hero.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/${safeLocale}/wholesale/`}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded-full text-sm font-medium hover:bg-white/20 transition-colors"
            >
              {dict.hero.ctaWholesale}
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-3">
            {safeLocale === "zh" ? "为什么选择九峰" : "Why Jiufeng Tea"}
          </h2>
          <p className="text-center text-gray-500 mb-14 max-w-2xl mx-auto">
            {safeLocale === "zh"
              ? "我们为全球客户提供从茶园到杯中的一站式茶叶供应服务"
              : "End-to-end tea supply service from garden to cup for clients worldwide"}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center mb-5 group-hover:bg-brand group-hover:text-white transition-colors">
                  <f.icon className="w-6 h-6 text-brand group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Preview Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-3">
            {dict.products.title}
          </h2>
          <p className="text-center text-gray-500 mb-14 max-w-2xl mx-auto">
            {dict.products.subtitle}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {dict.products.categories.slice(0, 4).map((cat) => (
              <Link
                key={cat.id}
                href={`/${safeLocale}/products/`}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-[10px] uppercase tracking-widest text-white/60 mb-1">
                    {cat.nameEn}
                  </p>
                  <h3 className="text-lg font-bold text-white">{cat.name}</h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href={`/${safeLocale}/products/`}
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-brand text-brand rounded-full text-sm font-medium hover:bg-brand hover:text-white transition-colors"
            >
              {dict.products.viewAll}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <Image
          src="/images/tea-culture.jpg"
          alt="Tea culture"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {safeLocale === "zh" ? "开启您的茶叶批发之旅" : "Start Your Tea Wholesale Journey"}
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            {safeLocale === "zh"
              ? "无论您是茶叶经销商、零售商还是品牌商，我们都能为您提供最优质的茶叶供应方案。"
              : "Whether you're a distributor, retailer, or brand owner, we provide the finest tea supply solutions."}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/${safeLocale}/wholesale/`}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-brand-dark rounded-full text-sm font-medium hover:bg-gray-100 transition-colors shadow-lg"
            >
              {dict.hero.ctaWholesale}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/${safeLocale}/contact/`}
              className="inline-flex items-center gap-2 px-8 py-3.5 text-white border border-white/40 rounded-full text-sm font-medium hover:bg-white/10 transition-colors"
            >
              {dict.contact.title}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
