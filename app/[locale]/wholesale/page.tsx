"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle, Mail, Phone, Send, CheckCircle, ArrowRight } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { use } from "react";

export default function WholesalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const safeLocale = (locale === "en" ? "en" : "zh") as Locale;
  const dict = getDictionary(safeLocale);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <Image
          src="/images/wholesale-hero.jpg"
          alt="Wholesale"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-brand-dark/75" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            {dict.wholesale.title}
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-3 font-light">
            {dict.wholesale.subtitle}
          </p>
          <p className="text-white/60 max-w-2xl mx-auto">
            {dict.wholesale.heroDesc}
          </p>
        </div>
      </section>

      {/* Distributor Policy */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
                {dict.wholesale.policyTitle}
              </h2>
              <ul className="space-y-4">
                {dict.wholesale.policies.map((policy, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-brand mt-0.5 shrink-0" />
                    <span className="text-gray-600">{policy}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-brand-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {dict.wholesale.agentTitle}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {dict.wholesale.agentDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-14">
            {dict.wholesale.processTitle}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {dict.wholesale.steps.map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-brand text-white flex items-center justify-center text-xl font-bold mb-4">
                  {s.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.desc}</p>
                {i < dict.wholesale.steps.length - 1 && (
                  <ArrowRight className="hidden md:block w-5 h-5 text-gray-300 mx-auto mt-4" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Channels + Form */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-4">
            {dict.wholesale.contactTitle}
          </h2>
          <p className="text-center text-gray-500 mb-14 max-w-xl mx-auto">
            {dict.wholesale.contactDesc}
          </p>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            {/* Contact channels */}
            <div className="space-y-6">
              <a
                href="https://wa.me/8613000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-green-50 rounded-xl hover:bg-green-100 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">WhatsApp</p>
                  <p className="text-sm text-gray-500">+86 130-0000-0000</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-300 ml-auto group-hover:text-green-500 transition-colors" />
              </a>

              <a
                href="https://t.me/jiufengtea"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
                  <Send className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Telegram</p>
                  <p className="text-sm text-gray-500">@jiufengtea</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-300 ml-auto group-hover:text-blue-500 transition-colors" />
              </a>

              <a
                href="mailto:wholesale@jiufengtea.com"
                className="flex items-center gap-4 p-5 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Email</p>
                  <p className="text-sm text-gray-500">wholesale@jiufengtea.com</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-300 ml-auto group-hover:text-orange-500 transition-colors" />
              </a>

              <a
                href="tel:+8675500000000"
                className="flex items-center gap-4 p-5 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{safeLocale === "zh" ? "电话" : "Phone"}</p>
                  <p className="text-sm text-gray-500">+86 755-0000-0000</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-300 ml-auto group-hover:text-purple-500 transition-colors" />
              </a>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder={dict.wholesale.formName}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm"
                />
                <input
                  type="email"
                  placeholder={dict.wholesale.formEmail}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder={dict.wholesale.formPhone}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm"
                />
                <input
                  type="text"
                  placeholder={dict.wholesale.formCountry}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm"
                />
              </div>
              <textarea
                placeholder={dict.wholesale.formMessage}
                rows={5}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm resize-none"
              />
              <button
                type="submit"
                className="w-full py-3.5 bg-brand text-white rounded-xl text-sm font-medium hover:bg-brand-light transition-colors shadow-md"
              >
                {submitted ? dict.wholesale.formSuccess : dict.wholesale.formSubmit}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
