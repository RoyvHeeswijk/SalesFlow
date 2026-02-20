import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Over Ons - SalesFlow",
  description: "Leer het team achter SalesFlow kennen en ontdek onze missie.",
};

const team = [
  {
    name: "Thomas van Dijk",
    role: "Oprichter & CEO",
    bio: "15+ jaar ervaring in e-commerce. Eerder werkzaam bij Amazon en Bol.com.",
    initial: "T",
  },
  {
    name: "Sophie Bakker",
    role: "Head of Strategy",
    bio: "Specialist in e-commerce groeistrategieën met een achtergrond in consulting.",
    initial: "S",
  },
  {
    name: "Daan de Groot",
    role: "Lead Developer",
    bio: "Full-stack developer gespecialiseerd in e-commerce platformen en integraties.",
    initial: "D",
  },
  {
    name: "Emma Visser",
    role: "Conversie Specialist",
    bio: "Data-analist met passie voor het optimaliseren van online koopervaringen.",
    initial: "E",
  },
  {
    name: "Bas Hendriks",
    role: "Marketplace Expert",
    bio: "Certified Amazon & Bol.com specialist met bewezen trackrecord.",
    initial: "B",
  },
  {
    name: "Laura Smit",
    role: "Content & SEO Manager",
    bio: "Creatieve strateeg die merkverhalen vertaalt naar online verkoopresultaten.",
    initial: "L",
  },
];

const values = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Innovatie",
    desc: "We omarmen nieuwe technologieën en trends om onze klanten altijd een stap voor te houden.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Betrouwbaarheid",
    desc: "Transparante communicatie, eerlijk advies en resultaten waar je op kunt bouwen.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Resultaatgericht",
    desc: "Alles wat we doen is gericht op meetbare resultaten en concrete groei voor jouw business.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "Samenwerking",
    desc: "We geloven in partnerschap. Jouw succes is ons succes — we werken samen als één team.",
  },
];

const milestones = [
  { year: "2014", event: "SalesFlow opgericht in Eindhoven" },
  { year: "2016", event: "Eerste 50 klanten bereikt" },
  { year: "2018", event: "Uitbreiding naar marketplace management" },
  { year: "2020", event: "Team groeit naar 20+ specialisten" },
  { year: "2022", event: "€1M+ extra omzet voor klanten in één jaar" },
  { year: "2024", event: "500+ tevreden klanten en nog steeds groeiend" },
];

export default function OverOnsPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-indigo-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Over <span className="gradient-text">SalesFlow</span>
            </h1>
            <p className="mt-4 text-gray-600 text-lg leading-relaxed">
              Wij zijn een team van gepassioneerde e-commerce specialisten die bedrijven helpen hun online verkoop te maximaliseren. Sinds 2014 combineren we data, creativiteit en technologie om bewezen resultaten te leveren.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-extrabold mb-6">Onze Missie</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Bij SalesFlow geloven we dat elke ondernemer de tools en kennis verdient om online succesvol te zijn. De e-commerce wereld verandert razendsnel, en wij zorgen ervoor dat onze klanten daar niet alleen in meegaan, maar voorop lopen.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Onze missie is simpel: bedrijven helpen meer online omzet te genereren door middel van slimme strategieën, bewezen methodieken en een persoonlijke aanpak. We meten ons succes af aan het succes van onze klanten.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: "500+", label: "Klanten" },
                { val: "12+", label: "Jaar Ervaring" },
                { val: "25+", label: "Specialisten" },
                { val: "340%", label: "Gem. ROI" },
              ].map((s) => (
                <div key={s.label} className="bg-indigo-50 rounded-2xl p-6 text-center">
                  <div className="text-3xl font-extrabold gradient-text">{s.val}</div>
                  <div className="text-sm text-gray-600 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold">
              Onze <span className="gradient-text">Kernwaarden</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center text-white mb-4">
                  {v.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold">
              Ons <span className="gradient-text">Team</span>
            </h2>
            <p className="mt-4 text-gray-600 text-lg">
              Maak kennis met de experts die jouw online verkoop naar het volgende niveau tillen.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="p-6 rounded-2xl border border-gray-100 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 text-center"
              >
                <div className="w-20 h-20 gradient-bg rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {member.initial}
                </div>
                <h3 className="text-lg font-bold">{member.name}</h3>
                <p className="text-indigo-600 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold">
              Onze <span className="gradient-text">Reis</span>
            </h2>
          </div>
          <div className="space-y-6">
            {milestones.map((m) => (
              <div key={m.year} className="flex gap-6 items-start">
                <div className="w-20 shrink-0">
                  <span className="text-lg font-extrabold gradient-text">{m.year}</span>
                </div>
                <div className="flex-1 bg-white rounded-xl p-4 border border-gray-100">
                  <p className="text-gray-700">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Wil je deel uitmaken van ons verhaal?</h2>
          <p className="text-gray-600 text-lg mb-8">
            Neem contact met ons op en ontdek hoe we samen kunnen groeien.
          </p>
          <Link
            href="/contact"
            className="gradient-bg text-white px-8 py-3.5 rounded-full font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/25 inline-block"
          >
            Neem Contact Op
          </Link>
        </div>
      </section>
    </>
  );
}
