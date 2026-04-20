import Image from "next/image";
import Link from "next/link";
import { MapPin, Package, ArrowRight } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return [{ locale: "zh" }, { locale: "en" }];
}

export default async function ProductsPage({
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
      <section className="relative py-20 md:py-28 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            {dict.products.title}
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            {dict.products.subtitle}
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {dict.products.categories.map((cat) => (
              <div
                key={cat.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] uppercase tracking-widest bg-brand/90 text-white px-3 py-1 rounded-full font-medium">
                      {cat.nameEn}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{cat.name}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
                    {cat.desc}
                  </p>

                  <div className="space-y-2 mb-5">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{cat.origin}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Package className="w-3.5 h-3.5" />
                      <span>
                        {dict.products.moq}: {cat.moq}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-brand">
                      {cat.priceRange}
                    </span>
                    <Link
                      href={`/${safeLocale}/contact/`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:text-brand-light transition-colors"
                    >
                      {dict.products.inquiry}
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale CTA */}
      <section className="py-16 bg-brand-50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            {safeLocale === "zh" ? "需要大批量采购？" : "Need Bulk Orders?"}
          </h2>
          <p className="text-gray-500 mb-8">
            {safeLocale === "zh"
              ? "我们提供灵活的批发方案和有竞争力的价格，欢迎联系我们的批发团队。"
              : "We offer flexible wholesale solutions and competitive pricing. Contact our wholesale team."}
          </p>
          <Link
            href={`/${safeLocale}/wholesale/`}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand text-white rounded-full text-sm font-medium hover:bg-brand-light transition-colors shadow-lg"
          >
            {dict.wholesale.title}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
