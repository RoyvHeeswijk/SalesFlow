"use client";

import { useState, type FormEvent } from "react";
import type { Metadata } from "next";

const contactInfo = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Bezoekadres",
    lines: ["Torenallee 20", "5617 BC Eindhoven", "Strijp-S Campus"],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "E-mail",
    lines: ["info@salesflow.nl", "support@salesflow.nl"],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: "Telefoon",
    lines: ["+31 (0)40 123 4567", "Ma-Vr: 09:00 - 18:00"],
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    naam: "",
    email: "",
    bedrijf: "",
    telefoon: "",
    dienst: "",
    bericht: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-indigo-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Neem <span className="gradient-text">Contact</span> Op
          </h1>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            Klaar om je online verkoop te laten groeien? Vul het formulier in of neem direct contact met ons op.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div key={info.title} className="flex gap-4">
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center text-white shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">{info.title}</h3>
                    {info.lines.map((line) => (
                      <p key={line} className="text-gray-600 text-sm">{line}</p>
                    ))}
                  </div>
                </div>
              ))}

              <div className="mt-8 p-6 bg-indigo-50 rounded-2xl">
                <h3 className="font-bold mb-2">Gratis Strategiegesprek</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Plan een vrijblijvend gesprek van 30 minuten met een van onze experts. Wij analyseren je huidige situatie en geven direct bruikbaar advies.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="bg-green-50 rounded-2xl p-12 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-green-900 mb-2">Bedankt voor je bericht!</h2>
                  <p className="text-green-700">
                    We nemen binnen 24 uur contact met je op. In de tussentijd kun je onze{" "}
                    <a href="/diensten" className="underline font-semibold">diensten</a> bekijken.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ naam: "", email: "", bedrijf: "", telefoon: "", dienst: "", bericht: "" });
                    }}
                    className="mt-6 text-green-700 underline font-medium text-sm"
                  >
                    Nog een bericht versturen
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="naam" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Volledige naam *
                      </label>
                      <input
                        type="text"
                        id="naam"
                        required
                        value={formData.naam}
                        onChange={(e) => setFormData({ ...formData, naam: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm"
                        placeholder="Jan Jansen"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                        E-mailadres *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm"
                        placeholder="jan@bedrijf.nl"
                      />
                    </div>
                    <div>
                      <label htmlFor="bedrijf" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Bedrijfsnaam
                      </label>
                      <input
                        type="text"
                        id="bedrijf"
                        value={formData.bedrijf}
                        onChange={(e) => setFormData({ ...formData, bedrijf: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm"
                        placeholder="Mijn Bedrijf B.V."
                      />
                    </div>
                    <div>
                      <label htmlFor="telefoon" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Telefoonnummer
                      </label>
                      <input
                        type="tel"
                        id="telefoon"
                        value={formData.telefoon}
                        onChange={(e) => setFormData({ ...formData, telefoon: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm"
                        placeholder="+31 6 12345678"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label htmlFor="dienst" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Waar ben je in geïnteresseerd?
                    </label>
                    <select
                      id="dienst"
                      value={formData.dienst}
                      onChange={(e) => setFormData({ ...formData, dienst: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm bg-white"
                    >
                      <option value="">Selecteer een dienst</option>
                      <option value="strategie">E-commerce Strategie</option>
                      <option value="conversie">Conversie Optimalisatie</option>
                      <option value="marketplace">Marketplace Management</option>
                      <option value="automatisering">Sales Automatisering</option>
                      <option value="analytics">Analytics & Reporting</option>
                      <option value="training">Sales Training</option>
                      <option value="anders">Anders</option>
                    </select>
                  </div>

                  <div className="mt-6">
                    <label htmlFor="bericht" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Je bericht *
                    </label>
                    <textarea
                      id="bericht"
                      required
                      rows={5}
                      value={formData.bericht}
                      onChange={(e) => setFormData({ ...formData, bericht: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm resize-none"
                      placeholder="Vertel ons over je doelen en uitdagingen..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-6 w-full gradient-bg text-white py-3 rounded-full font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/25"
                  >
                    Verstuur Bericht
                  </button>
                  <p className="text-xs text-gray-500 text-center mt-3">
                    We reageren binnen 24 uur op werkdagen.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-100 rounded-2xl h-64 flex items-center justify-center">
            <div className="text-center">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <p className="text-gray-500 font-medium">Strijp-S, Eindhoven</p>
              <p className="text-gray-400 text-sm">Torenallee 20, 5617 BC</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
