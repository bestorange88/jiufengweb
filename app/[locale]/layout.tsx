import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/lib/i18n";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import SetLang from "@/app/components/SetLang";

export function generateStaticParams() {
  return [{ locale: "zh" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isZh = locale === "zh";
  return {
    title: isZh
      ? "九峰茶业 — 匠心制茶·自然好味 | 中国茶叶批发出口"
      : "Jiufeng Tea — Premium Chinese Tea Wholesale & Export",
    description: isZh
      ? "深圳市九峰茶业有限公司，专注优质中国茶叶批发与出口。绿茶、红茶、乌龙茶、白茶、黄茶、黑茶、茶具，源头供应，品质保证。"
      : "Shenzhen Jiufeng Tea Co., Ltd. Premium Chinese tea wholesale and export. Green tea, black tea, oolong, white tea, yellow tea, dark tea, and teaware.",
    keywords: isZh
      ? "茶叶,中国茶,批发茶叶,茶叶供应商,绿茶,红茶,乌龙茶,白茶,九峰茶业,茶叶出口"
      : "tea,Chinese tea,wholesale tea,tea supplier,green tea,black tea,oolong tea,white tea,Jiufeng Tea,tea export",
    openGraph: {
      title: isZh
        ? "九峰茶业 — 匠心制茶·自然好味"
        : "Jiufeng Tea — Premium Chinese Tea",
      description: isZh
        ? "专注优质中国茶叶批发与出口"
        : "Premium Chinese tea wholesale and export",
      type: "website",
      locale: isZh ? "zh_CN" : "en_US",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale = (locale === "en" ? "en" : "zh") as Locale;
  const dict = getDictionary(safeLocale);

  return (
    <>
      <SetLang locale={safeLocale} />
      <Header dict={dict} locale={safeLocale} />
      <main className="flex-1 pt-16 md:pt-20">{children}</main>
      <Footer dict={dict} locale={safeLocale} />
    </>
  );
}
