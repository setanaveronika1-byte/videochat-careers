"use client";

import { useState } from "react";

export default function CTA() {
  const [status, setStatus] = useState<null | "loading" | "ok" | "error">(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("loading");
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("ok");
      form.reset();
    } catch (e) {
      setStatus("error");
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6 items-center">
      <div>
        <h3 className="text-2xl font-bold text-brand-700 mb-2">Готова розпочати?</h3>
        <p className="text-gray-600 mb-4">
          Залиш заявку — це займе до 1 хвилини. Ми зв’яжемося з вами та відповімо на всі запитання.
        </p>
        <ul className="text-gray-700 list-disc pl-5 space-y-1">
          <li>Виплати щотижня</li>
          <li>Повна дистанційна робота</li>
          <li>Підтримка протягом усього співробітництва</li>
        </ul>
      </div>
      <form onSubmit={onSubmit} className="card p-6">
        <div className="grid gap-3">
          <label className="grid gap-1">
            <span className="text-sm font-medium">Ім’я</span>
            <input required name="name" className="rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-brand-200" placeholder="Марія" />
          </label>
          <label className="grid gap-1">
            <span className="text-sm font-medium">Телефон або Telegram</span>
            <input required name="contact" className="rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-brand-200" placeholder="+380..." />
          </label>
          <label className="grid gap-1">
            <span className="text-sm font-medium">Повідомлення (необов’язково)</span>
            <textarea name="message" rows={4} className="rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-brand-200" placeholder="Кілька слів про себе..." />
          </label>
          <button className="btn" type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Надсилаємо..." : "Подати заявку"}
          </button>
          {status === "ok" && <p className="text-green-700">Дякуємо! Ми отримали вашу заявку.</p>}
          {status === "error" && <p className="text-red-700">Сталася помилка. Спробуйте ще раз.</p>}
        </div>
      </form>
    </div>
  );
}
