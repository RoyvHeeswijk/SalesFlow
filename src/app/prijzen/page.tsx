import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prijzen - SalesFlow",
  description: "Transparante prijzen voor al onze online sales diensten.",
};

const plans = [
  {
    name: "Starter",
    price: "997",
    period: "/maand",
    description: "Perfect voor startende webshops die willen groeien.",
    features: [
      "E-commerce strategie audit",
      "Maandelijkse performance rapportage",
      "Conversie optimalisatie advies",
      "E-mail support",
      "1 marketplace platform",
      "Kwartaal strategiegesprek",
    ],
    highlighted: false,
    cta: "Start Nu",
  },
  {
    name: "Professional",
    price: "2.497",
    period: "/maand",
    description: "Voor groeiende bedrijven die serieus willen opschalen.",
    features: [
      "Alles van Starter, plus:",
      "Volledige conversie optimalisatie",
      "A/B testing programma",
      "Sales automatisering setup",
      "3 marketplace platformen",
      "Wekelijkse voortgangsgesprekken",
      "Dedicated accountmanager",
      "Priority support",
    ],
    highlighted: true,
    cta: "Meest Gekozen",
  },
  {
    name: "Enterprise",
    price: "Op maat",
    period: "",
    description: "Voor grote organisaties met complexe behoeften.",
    features: [
      "Alles van Professional, plus:",
      "Custom strategie & roadmap",
      "Onbeperkt marketplace platformen",
      "Volledig managed service",
      "Custom integraties & development",
      "24/7 support",
      "Dedicated team van specialisten",
      "Maandelijkse boardroom presentatie",
    ],
    highlighted: false,
    cta: "Neem Contact Op",
  },
];

const faqs = [
  {
    q: "Zijn er opstartkosten?",
    a: "Nee, er zijn geen verborgen opstartkosten. De maandelijkse prijs is alles-inclusief. Bij het Enterprise plan maken we een offerte op maat.",
  },
  {
    q: "Kan ik tussentijds opzeggen?",
    a: "Ja, onze contracten zijn flexibel. Na een minimale looptijd van 3 maanden kun je maandelijks opzeggen met een opzegtermijn van 1 maand.",
  },
  {
    q: "Wat als ik niet tevreden ben?",
    a: "Wij bieden een 30-dagen niet-goed-geld-terug garantie. Als je binnen de eerste maand niet tevreden bent, krijg je je investering volledig terug.",
  },
  {
    q: "Kan ik upgraden naar een hoger plan?",
    a: "Absoluut! Je kunt op elk moment upgraden. Het verschil wordt pro rata berekend voor de resterende maand.",
  },
  {
    q: "Werken jullie met resultaatgaranties?",
    a: "We beloven geen onrealistische garanties, maar onze gemiddelde klant ziet een ROI van 340% in het eerste jaar. We stellen samen haalbare KPI's op.",
  },
];

export default function PrijzenPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-indigo-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Transparante <span className="gradient-text">Prijzen</span>
          </h1>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            Kies het plan dat bij jouw bedrijf past. Geen verborgen kosten, geen verrassingen.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 relative ${
                  plan.highlighted
                    ? "gradient-bg text-white shadow-2xl shadow-indigo-500/25 scale-105"
                    : "bg-white border border-gray-200 hover:shadow-xl transition-shadow"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Populair
                  </div>
                )}
                <h3 className={`text-xl font-bold ${plan.highlighted ? "text-white" : ""}`}>{plan.name}</h3>
                <p className={`text-sm mt-2 ${plan.highlighted ? "text-white/80" : "text-gray-600"}`}>
                  {plan.description}
                </p>
                <div className="mt-6 mb-8">
                  <span className="text-4xl font-extrabold">
                    {plan.price.startsWith("Op") ? "" : "€"}
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlighted ? "text-white/70" : "text-gray-500"}`}>
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <svg
                        className={`w-5 h-5 shrink-0 mt-0.5 ${
                          plan.highlighted ? "text-amber-300" : "text-indigo-500"
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={plan.highlighted ? "text-white/90" : "text-gray-700"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block text-center py-3 rounded-full font-semibold transition-all ${
                    plan.highlighted
                      ? "bg-white text-indigo-600 hover:bg-gray-100"
                      : "gradient-bg text-white hover:opacity-90 shadow-lg shadow-indigo-500/25"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold">
              Veelgestelde <span className="gradient-text">Vragen</span>
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-white rounded-xl p-6 border border-gray-100">
                <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Nog twijfels?</h2>
          <p className="text-gray-600 text-lg mb-8">
            Plan een gratis en vrijblijvend gesprek. We adviseren je graag welk plan het beste bij jou past.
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
