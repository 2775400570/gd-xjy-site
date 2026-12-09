"use client";

// 客户端：本地规则问答。用户输入只当纯文本渲染，不接外部模型、不写日志。

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { sanitizeNote, type WizardDraft } from "@/content/wizard";
import { WizardBotMark, WizardChatScene, WizardCheckIcon, WizardSendIcon } from "@/components/wizard/WizardIcons";

type ChatLine = { id: number; from: "user" | "bot"; text: string };

const MAX_TURNS = 8;

function replyFor(input: string, draft: WizardDraft, t: (key: string) => string) {
  const q = input.toLowerCase();
  if (/电池|battery|pack|模组/.test(q)) return t("chatRBattery");
  if (/半导体|晶圆|semicon|洁净|ftc/.test(q)) return t("chatRSemi");
  if (/汽车|auto|整车|2200|3000|ps2/.test(q)) return t("chatRAuto");
  if (/负载|load|kg|工装/.test(q)) return t("chatRLoad");
  if (/对比|compare|配置/.test(q)) return t("chatRCompare");
  if (draft.scenes.includes("battery")) return t("chatRBattery");
  if (draft.scenes.includes("semiconductor")) return t("chatRSemi");
  if (draft.scenes.includes("auto")) return t("chatRAuto");
  return t("chatRDefault");
}

export function WizardChat({ draft }: { draft: WizardDraft }) {
  const t = useTranslations("wizard");
  const [input, setInput] = useState("");
  const [turns, setTurns] = useState(0);
  const [lines, setLines] = useState<ChatLine[]>([]);
  const tips = useMemo(() => [t("chat1"), t("chat2"), t("chat3"), t("chat4")], [t]);

  function send() {
    const text = sanitizeNote(input).trim();
    if (!text || turns >= MAX_TURNS) return;
    setInput("");
    setTurns((n) => n + 1);
    const reply = replyFor(text, draft, t);
    setLines((prev) => [
      ...prev,
      { id: prev.length + 1, from: "user", text },
      { id: prev.length + 2, from: "bot", text: reply },
    ]);
  }

  return (
    <aside className="wizard-chat" aria-label={t("chatTitle")}>
      <header className="wizard-chat-head">
        <WizardBotMark />
        <div>
          <p className="wizard-chat-title">{t("chatTitle")}</p>
          <p className="wizard-chat-live">
            <span className="wizard-dot" />
            {t("chatOnline")}
          </p>
        </div>
      </header>
      <div className="wizard-chat-body">
        <p className="wizard-chat-hello">
          {t("chatHello")} <span aria-hidden>👋</span>
        </p>
        <p className="wizard-chat-can">{t("chatCan")}</p>
        <ul>
          {tips.map((tip) => (
            <li key={tip}>
              <WizardCheckIcon />
              {tip}
            </li>
          ))}
        </ul>
        {lines.map((line) => (
          <p key={line.id} className={line.from === "user" ? "wizard-chat-user" : "wizard-chat-reply"}>
            {line.text}
          </p>
        ))}
        <p className="wizard-chat-off">{turns >= MAX_TURNS ? t("chatLimit") : t("chatOff")}</p>
      </div>
      <WizardChatScene />
      <form
        className="wizard-chat-form"
        onSubmit={(event) => {
          event.preventDefault();
          send();
        }}
      >
        <label className="sr-only" htmlFor="wizard-chat-input">
          {t("chatPh")}
        </label>
        <input
          id="wizard-chat-input"
          maxLength={200}
          autoComplete="off"
          spellCheck={false}
          value={input}
          onChange={(event) => setInput(sanitizeNote(event.target.value))}
          placeholder={t("chatPh")}
          disabled={turns >= MAX_TURNS}
        />
        <button type="submit" aria-label={t("chatSend")} disabled={turns >= MAX_TURNS}>
          <WizardSendIcon />
        </button>
      </form>
    </aside>
  );
}
