"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "Чи потрібно знати англійську?",
    answer:
      "🌍 Знання англійської буде перевагою, але не є обов’язковим. Більшість співрозмовників — з-за кордону, проте в чаті працює ШІ‑перекладач, який допоможе легко спілкуватися без мовного бар’єру.",
  },
  {
    question: "Чи безпечно працювати у відеочаті?",
    answer:
      "🔒 Так. Ми гарантуємо повну конфіденційність та безпеку. Адміністрація контролює процес і стежить за дотриманням правил. Ваші особисті дані завжди залишаються закритими.",
  },
  {
    question: "Чи потрібен офіс?",
    answer:
      "🏡 Ні, робота повністю дистанційна. Ви можете працювати з дому або з будь-якого зручного місця у світі.",
  },
  {
    question: "Коли я отримаю першу зарплату?",
    answer:
      "💸 Вже після першого тижня роботи. Виплати здійснюються щотижня, тому ви швидко відчуєте результат своєї праці.",
  },
  {
    question: "Чи є випробувальний період?",
    answer:
      "🤝 Так, перші 2 тижні ми допомагаємо вам адаптуватися: навчання, поради та підтримка для швидкого старту. Але головне — допомога і турбота доступні протягом усього часу співпраці. Ви ніколи не залишаєтеся сам на сам із питаннями.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 space-y-3 bg-gradient-to-b from-pink-50 to-white rounded-3xl shadow-md">
      <h2 className="text-xl sm:text-2xl font-bold text-center text-brand-700 mb-4">
        Часті запитання
      </h2>
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="border border-pink-100 rounded-2xl shadow-sm overflow-hidden bg-white"
        >
          <button
            onClick={() => toggleFAQ(index)}
            className="w-full flex justify-between items-center p-3 sm:p-4 font-semibold text-base sm:text-lg text-gray-900 hover:bg-pink-50 transition-colors"
          >
            {faq.question}
            {openIndex === index ? (
              <ChevronUp className="w-5 h-5 text-brand-500 transition-transform" />
            ) : (
              <ChevronDown className="w-5 h-5 text-brand-500 transition-transform" />
            )}
          </button>
          <AnimatePresence initial={false}>
            {openIndex === index && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="p-3 sm:p-4 text-sm sm:text-base text-gray-700 leading-relaxed bg-white border-t border-pink-100"
              >
                {faq.answer}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
