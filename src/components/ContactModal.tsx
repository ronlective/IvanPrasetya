"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { usePortfolioContent } from "@/components/PortfolioContentProvider";
import { trackPortfolioEvent } from "@/lib/analytics-client";
import { getSupabaseClient } from "@/lib/supabase";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

type SubmitState = "idle" | "submitting" | "success" | "error";

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const { content } = usePortfolioContent();
  const profile = content.profile;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Proyek Website");
  const [message, setMessage] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setSubmitState("error");
      setFeedback("Mohon isi nama lengkap minimal 2 karakter.");
      return;
    }
    if (!trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
      setSubmitState("error");
      setFeedback("Mohon masukkan alamat email yang valid.");
      return;
    }
    if (trimmedMessage.length < 10) {
      setSubmitState("error");
      setFeedback("Mohon jelaskan kebutuhan proyek minimal 10 karakter.");
      return;
    }

    setSubmitState("submitting");
    setFeedback("");

    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        const { error } = await supabase.from("contact_messages").insert({
          sender_name: trimmedName,
          sender_email: trimmedEmail,
          inquiry_type: topic,
          project_brief: trimmedMessage,
        });
        if (error) throw error;
        setSubmitState("success");
        setFeedback(
          "Pesan Anda berhasil tersimpan di database. Saya akan segera membalas via email."
        );
      } else {
        const stored = JSON.parse(
          window.localStorage.getItem("portfolio_inquiries") || "[]"
        );
        stored.push({
          name: trimmedName,
          email: trimmedEmail,
          topic,
          message: trimmedMessage,
          createdAt: new Date().toISOString(),
        });
        window.localStorage.setItem(
          "portfolio_inquiries",
          JSON.stringify(stored)
        );
        setSubmitState("success");
        setFeedback(
          "Pesan tercatat di sesi lokal (mode demo tanpa Supabase). Anda juga dapat mengirim langsung lewat tombol email di bawah."
        );
      }

      void trackPortfolioEvent({
        eventType: "contact_submit",
        targetId: topic,
        targetLabel: topic,
      });

      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setSubmitState("error");
      setFeedback(
        "Gagal mengirim pesan saat ini. Silakan coba lagi atau kirim langsung lewat email."
      );
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="max-h-[92dvh] w-full max-w-[540px] overflow-y-auto rounded-[24px] bg-white p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[13px] font-semibold text-[#0041E8]">
                  Kontak Langsung
                </p>
                <h2
                  id="contact-modal-title"
                  className="mt-1 text-[24px] sm:text-[28px] font-bold text-[#202020]"
                >
                  Mulai Diskusi Proyek
                </h2>
                <p className="mt-1 text-[14px] text-[#516371]">
                  Kirim detail kebutuhan website, desain UI/UX, atau kolaborasi
                  Anda.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup form kontak"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#DCE4EE] text-[#202020] transition-colors hover:border-[#0041E8] hover:text-[#0041E8]"
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <Label
                  htmlFor="contact-name"
                  className="text-[13.5px] font-semibold text-[#202020]"
                >
                  Nama Anda
                </Label>
                <Input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan nama Anda"
                  className="mt-1.5 min-h-[46px] rounded-xl px-4 text-[15px]"
                />
              </div>

              <div>
                <Label
                  htmlFor="contact-email"
                  className="text-[13.5px] font-semibold text-[#202020]"
                >
                  Alamat Email
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@domain.com"
                  className="mt-1.5 min-h-[46px] rounded-xl px-4 text-[15px]"
                />
              </div>

              <div>
                <Label
                  htmlFor="contact-topic"
                  className="text-[13.5px] font-semibold text-[#202020]"
                >
                  Kebutuhan
                </Label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-input bg-background px-4 text-[15px] text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                >
                  <option value="Proyek Website">
                    Web Development / Next.js
                  </option>
                  <option value="UI/UX Design">Desain UI/UX di Figma</option>
                  <option value="Prompt Engineering">
                    Prompt Engineering &amp; AI Workflow
                  </option>
                  <option value="Magang / Kerja">
                    Kesempatan Magang / Full-Time
                  </option>
                  <option value="Kolaborasi">Kolaborasi Proyek</option>
                </select>
              </div>

              <div>
                <Label
                  htmlFor="contact-message"
                  className="text-[13.5px] font-semibold text-[#202020]"
                >
                  Pesan Singkat
                </Label>
                <Textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan singkat proyek, target waktu, atau pertanyaan Anda..."
                  className="mt-1.5 rounded-xl px-4 py-3 text-[15px]"
                />
              </div>

              <AnimatePresence>
                {submitState === "error" && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-red-800"
                  >
                    {feedback}
                  </motion.div>
                )}

                {submitState === "success" && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13.5px] font-medium text-emerald-900"
                  >
                    {feedback}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    `[${topic}] Diskusi Portofolio`
                  )}`}
                  className="inline-flex min-h-[44px] items-center justify-center text-[14px] font-medium text-[#516371] underline underline-offset-4 hover:text-[#0041E8]"
                >
                  Buka aplikasi email
                </a>

                <Button
                  type="submit"
                  size="lg"
                  disabled={submitState === "submitting"}
                >
                  {submitState === "submitting" ? "Mengirim..." : "Kirim Pesan"}
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
