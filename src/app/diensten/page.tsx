import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Diensten - SalesFlow",
  description: "Ontdek onze diensten voor het maximaliseren van je online verkoop.",
};

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: "E-commerce Strategie",
    description:
      "Wij ontwikkelen een complete e-commerce strategie op maat, gebaseerd op marktanalyse, concurrentieonderzoek en jouw specifieke doelstellingen. Van product-markt fit tot schaalbaarheid — wij denken in groei.",
    features: [
      "Markt- en concurrentieanalyse",
      "Customer journey mapping",
      "Groeiplan & roadmap",
      "KPI framework & meetplan",
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Conversie Optimalisatie",
    description:
      "Verhoog je conversieratio systematisch met onze data-gedreven aanpak. Wij analyseren je huidige funnel, identificeren bottlenecks en implementeren verbeteringen die direct resultaat opleveren.",
    features: [
      "Funnel analyse & optimalisatie",
      "A/B testing programma",
      "UX/UI verbeteringen",
      "Checkout optimalisatie",
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
      </svg>
    ),
    title: "Marketplace Management",
    description:
      "Maximaliseer je bereik en omzet op platforms als Amazon, Bol.com, Zalando en andere marktplaatsen. Wij beheren je complete marketplace aanwezigheid van A tot Z.",
    features: [
      "Account setup & optimalisatie",
      "Product listing management",
      "Advertentie campagnes",
      "Review & reputatiemanagement",
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Sales Automatisering",
    description:
      "Bespaar tijd en verhoog efficiëntie met slimme automatisering. Van e-mail flows tot voorraadmanagement — wij automatiseren je verkoopprocessen zodat je team zich kan focussen op groei.",
    features: [
      "E-mail marketing automatisering",
      "Voorraad & order management",
      "CRM integraties",
      "Chatbot & klantenservice automatie",
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Analytics & Reporting",
    description:
      "Neem betere beslissingen met diepgaande inzichten. Wij bouwen custom dashboards en leveren maandelijkse rapporten die je precies laten zien waar de groeikansen liggen.",
    features: [
      "Custom dashboards",
      "Maandelijkse performance rapporten",
      "Attribution modelling",
      "Predictive analytics",
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Sales Training & Coaching",
    description:
      "Investeer in je team met onze praktijkgerichte trainingen. Van online verkooptechnieken tot platform-specifieke kennis — wij zorgen dat je team altijd voorop loopt.",
    features: [
      "Workshops & masterclasses",
      "1-op-1 coaching sessies",
      "E-commerce certificering",
      "Ongoing kennisdeling",
    ],
  },
];

const process = [
  { step: "01", title: "Kennismaking", desc: "Gratis strategiegesprek om je doelen en uitdagingen te bespreken." },
  { step: "02", title: "Analyse", desc: "Diepgaande analyse van je huidige situatie en groeipotentieel." },
  { step: "03", title: "Strategie", desc: "Op maat gemaakt plan met concrete actiepunten en tijdlijn." },
  { step: "04", title: "Uitvoering", desc: "Implementatie van de strategie met wekelijkse updates en bijsturing." },
];

export default function DienstenPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-indigo-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Onze <span className="gradient-text">Diensten</span>
          </h1>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            Complete oplossingen voor elke fase van je online verkooptraject. Van strategie tot uitvoering en optimalisatie.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`flex flex-col lg:flex-row gap-8 p-8 rounded-2xl border border-gray-100 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="lg:w-2/3">
                  <div className="w-14 h-14 gradient-bg rounded-xl flex items-center justify-center text-white mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                        <svg className="w-5 h-5 text-indigo-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:w-1/3 flex items-center justify-center">
                  <div className="w-full h-48 bg-gradient-to-br from-indigo-50 to-sky-50 rounded-xl flex items-center justify-center">
                    <div className="text-indigo-300 scale-150">{service.icon}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold tracking-tight">
              Ons <span className="gradient-text">Werkproces</span>
            </h2>
            <p className="mt-4 text-gray-600 text-lg">
              Van eerste contact tot meetbare resultaten — zo werken wij.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <div key={p.step} className="relative">
                <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow h-full">
                  <div className="text-5xl font-extrabold text-indigo-100 mb-3">{p.step}</div>
                  <h3 className="text-lg font-bold mb-2">{p.title}</h3>
                  <p className="text-gray-600 text-sm">{p.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 text-indigo-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Benieuwd wat wij voor jou kunnen betekenen?</h2>
          <p className="text-gray-600 text-lg mb-8">
            Plan een gratis en vrijblijvend strategiegesprek met een van onze experts.
          </p>
          <Link
            href="/contact"
            className="gradient-bg text-white px-8 py-3.5 rounded-full font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/25 inline-block"
          >
            Plan Gratis Gesprek
          </Link>
        </div>
      </section>
    </>
  );
}
