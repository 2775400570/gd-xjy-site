"use client";

// 客户端：受控输入、校验提示与提交状态。蜜罐字段 website 必须为空。

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { series } from "@/content/catalog";
import { loc, type Locale } from "@/content/company";
import { composeInquiryMessage, recommendSeriesIds } from "@/content/wizard";
import { clearWizardDraft, readWizardDraft } from "@/lib/wizard";

export function InquiryForm({ locale }: { locale: Locale }) {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<"idle" | "ok" | "error" | "rate">("idle");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [seriesId, setSeriesId] = useState("");

  useEffect(() => {
    const draft = readWizardDraft();
    if (!draft) return;
    if (draft.scenes.length === 0 && draft.loadKg == null && !draft.note.trim()) return;
    setMessage(composeInquiryMessage(draft, locale).slice(0, 1000));
    const first = recommendSeriesIds(draft)[0];
    if (first) setSeriesId(first);
  }, [locale]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus("idle");
    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      company: String(form.get("company") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      seriesId: String(form.get("seriesId") ?? "") || undefined,
      message: String(form.get("message") ?? ""),
      locale,
      website: String(form.get("website") ?? ""),
    };
    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setPending(false);
    if (response.status === 429) {
      setStatus("rate");
      return;
    }
    if (!response.ok) {
      setStatus("error");
      return;
    }
    setStatus("ok");
    event.currentTarget.reset();
    setMessage("");
    setSeriesId("");
    clearWizardDraft();
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-4">
      <label className="grid gap-1 text-sm">
        {t("name")}
        <input required name="name" className="min-h-11 border border-line bg-white px-3" />
      </label>
      <label className="grid gap-1 text-sm">
        {t("company")}
        <input required name="company" className="min-h-11 border border-line bg-white px-3" />
      </label>
      <label className="grid gap-1 text-sm">
        {t("phone")}
        <input name="phone" className="min-h-11 border border-line bg-white px-3" />
      </label>
      <label className="grid gap-1 text-sm">
        {t("email")}
        <input type="email" name="email" className="min-h-11 border border-line bg-white px-3" />
      </label>
      <label className="grid gap-1 text-sm">
        {t("series")}
        <select
          name="seriesId"
          className="min-h-11 border border-line bg-white px-3"
          value={seriesId}
          onChange={(event) => setSeriesId(event.target.value)}
        >
          <option value="">—</option>
          {series.map((item) => (
            <option key={item.id} value={item.id}>
              {item.code} {loc(item.name, locale)}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        {t("message")}
        <textarea
          required
          minLength={10}
          maxLength={1000}
          name="message"
          rows={5}
          className="border border-line bg-white p-3"
          value={message}
          onChange={(event) => setMessage(event.target.value.slice(0, 1000))}
        />
      </label>
      <div className="hidden" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="min-h-11 bg-accent px-5 text-white disabled:opacity-60"
      >
        {t("submit")}
      </button>
      {status === "ok" ? <p>{t("ok")}</p> : null}
      {status === "error" ? <p>{t("error")}</p> : null}
      {status === "rate" ? <p>{t("rate")}</p> : null}
    </form>
  );
}
