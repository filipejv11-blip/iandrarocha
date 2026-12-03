"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  buildContactFormMessage,
  buildWhatsAppUrl,
  CONTACT_SUBJECT_OPTIONS,
} from "@/lib/site-config";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    message: "",
  });
  const [consentChecked, setConsentChecked] = useState(false);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<
    string | null
  >(null);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentChecked) return;

    const text = buildContactFormMessage(formData);
    const whatsappUrl = buildWhatsAppUrl(text);
    setSubmittedWhatsappUrl(whatsappUrl);

    const anchor = document.createElement("a");
    anchor.href = whatsappUrl;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.click();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-semibold text-[#1E1E1E] mb-2"
        >
          Seu Nome Completo
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleInputChange}
          className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#1E1E1E]/55 bg-[#F3F1ED]/45 text-base text-[#1E1E1E] placeholder:text-[#4A4744] focus:bg-white focus:ring-2 focus:ring-[#6F1511] focus:border-[#6F1511] transition-all outline-none"
          placeholder="Ex: Maria Silva"
        />
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-semibold text-[#1E1E1E] mb-2"
        >
          Assunto Principal
        </label>
        <select
          id="subject"
          name="subject"
          required
          value={formData.subject}
          onChange={handleInputChange}
          className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#1E1E1E]/55 bg-[#F3F1ED]/45 text-base text-[#1E1E1E] focus:bg-white focus:ring-2 focus:ring-[#6F1511] focus:border-[#6F1511] transition-all outline-none"
        >
          <option value="" disabled>
            Selecione a área de interesse
          </option>
          {CONTACT_SUBJECT_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-[#1E1E1E] mb-2"
        >
          Breve relato do seu caso
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={formData.message}
          onChange={handleInputChange}
          className="w-full px-4 py-3 rounded-xl border border-[#1E1E1E]/55 bg-[#F3F1ED]/45 text-base text-[#1E1E1E] placeholder:text-[#4A4744] focus:bg-white focus:ring-2 focus:ring-[#6F1511] focus:border-[#6F1511] transition-all outline-none resize-none leading-relaxed"
          placeholder="Descreva brevemente como posso ajudar..."
        />
      </div>

      <div className="flex items-start gap-2 pt-1">
        <label
          htmlFor="privacy-consent"
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -ml-2.5 -my-2 shrink-0 cursor-pointer"
        >
          <input
            type="checkbox"
            id="privacy-consent"
            name="privacyConsent"
            required
            checked={consentChecked}
            onChange={(e) => setConsentChecked(e.target.checked)}
            className="w-5 h-5 rounded border border-[#1E1E1E]/60 accent-[#6F1511] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F1511]"
          />
        </label>
        <div className="text-[14px] text-[#32302D] leading-relaxed pt-0.5">
          <label htmlFor="privacy-consent" className="cursor-pointer">
            Li e estou ciente do tratamento dos meus dados conforme a{" "}
          </label>
          <Link
            href="/privacidade"
            className="inline-flex items-center min-h-[44px] -my-2.5 py-2 text-[#6F1511] font-semibold underline underline-offset-4 hover:text-[#5a110e] rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F1511]"
          >
            Política de Privacidade (LGPD)
          </Link>
          .
        </div>
      </div>

      <button
        type="submit"
        className="w-full min-h-[48px] bg-[#6F1511] text-[#F3F1ED] py-4 rounded-xl font-semibold text-base sm:text-lg hover:bg-[#5a110e] transition-colors duration-200 flex items-center justify-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F1511] cursor-pointer"
      >
        Enviar pelo WhatsApp
        <ArrowRight className="w-5 h-5" aria-hidden="true" />
      </button>

      <p className="text-[13px] text-center text-[#4A4744] leading-relaxed">
        Ao clicar, você será redirecionado para o WhatsApp com as informações
        preenchidas.
      </p>

      <div aria-live="polite" aria-atomic="true">
        {submittedWhatsappUrl ? (
          <p
            role="status"
            className="text-sm text-center text-[#1E1E1E] bg-[#F3F1ED] rounded-xl px-4 py-3"
          >
            Mensagem preparada. Caso o WhatsApp não tenha aberto
            automaticamente,{" "}
            <a
              href={submittedWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] text-[#6F1511] font-semibold underline underline-offset-2 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F1511]"
            >
              clique aqui para continuar
            </a>
            .
          </p>
        ) : null}
      </div>
    </form>
  );
}
