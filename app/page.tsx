"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Video, Wallet, Calendar, Bot, ChevronRight } from "lucide-react";
import Link from "next/link";
import FAQAccordion from "../components/FAQAccordion";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="container pt-16 pb-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <motion.h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 text-brand-700">
              Робота онлайн для дівчат: спілкування у відеочаті
            </motion.h1>
            <p className="text-gray-600 text-lg mb-6">
              Гнучкий графік, високий дохід та повна безпека. Без офісу — працюй з дому.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link className="btn" href="#apply">Подати заявку</Link>
              <Link className="btn-outline" href="#details">Дізнатися умови</Link>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="card p-0 overflow-hidden"
          >
            <img src="/hero.jpg" alt="Video chat work" className="w-full h-72 object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section id="details" className="container py-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: Wallet, title: "Стабільний дохід", text: "Від 30 000 грн/місяць + бонуси, виплати щотижня." },
            { icon: Calendar, title: "Гнучкий графік", text: "Обирай, коли зручно виходити онлайн." },
            { icon: ShieldCheck, title: "Безпека і конфіденційність", text: "Контроль адміністрації та захист даних." },
            { icon: Video, title: "Робота з дому", text: "Офіс не потрібен — ноутбук і камера достатньо." },
            { icon: Bot, title: "ШІ‑перекладач у чаті", text: "Спілкуйся без мовного бар’єру." },
            { icon: ChevronRight, title: "Швидкий старт", text: "Навчання і підтримка з першого дня." },
          ].map(({ icon: Icon, title, text }, idx) => (
            <div key={idx} className="card p-5">
              <Icon className="mb-3" />
              <h3 className="font-semibold text-lg mb-1">{title}</h3>
              <p className="text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Requirements */}
      <section className="container py-6">
        <div className="card p-6">
          <h2 className="text-2xl font-bold mb-4 text-brand-700">Вимоги</h2>
          <ul className="grid sm:grid-cols-2 gap-2 text-gray-700">
            <li>Вік 18–40 років</li>
            <li>Презентабельний вигляд, приємна мова</li>
            <li>Вміння підтримати розмову та позитив</li>
            <li>Ноутбук/ПК, стабільний інтернет і камера</li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="container py-6">
        <FAQAccordion />
      </section>

      {/* CTA + Form */}
      <section id="apply" className="container py-10">
        <CTA />
      </section>

      <Footer />
    </main>
  );
}
