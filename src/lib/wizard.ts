import { z } from "zod";
import {
  emptyWizardDraft,
  sanitizeNote,
  wizardLoads,
  wizardProcessIds,
  wizardSceneIds,
  type WizardDraft,
} from "@/content/wizard";

export const WIZARD_STORAGE_KEY = "xjy-wizard-draft";

const draftSchema = z.object({
  scenes: z.array(z.enum(wizardSceneIds)).max(8),
  processes: z.array(z.enum(wizardProcessIds)).max(6),
  processNote: z.string().max(200).default(""),
  loadKg: z.union([z.literal(60), z.literal(150), z.literal(250), z.literal(2200), z.literal(3000), z.null()]),
  note: z.string().max(200).default(""),
});

export function parseWizardDraft(raw: unknown): WizardDraft {
  const parsed = draftSchema.safeParse(raw);
  if (!parsed.success) return emptyWizardDraft;
  return {
    ...parsed.data,
    processNote: sanitizeNote(parsed.data.processNote).slice(0, 200),
    note: sanitizeNote(parsed.data.note).slice(0, 200),
    loadKg: parsed.data.loadKg && wizardLoads.includes(parsed.data.loadKg) ? parsed.data.loadKg : null,
  };
}

export function readWizardDraft(): WizardDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(WIZARD_STORAGE_KEY);
    if (!raw) return null;
    return parseWizardDraft(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function writeWizardDraft(draft: WizardDraft) {
  try {
    window.sessionStorage.setItem(WIZARD_STORAGE_KEY, JSON.stringify(parseWizardDraft(draft)));
  } catch {
    /* 隐私模式写失败时忽略，不影响向导关闭。 */
  }
}

export function clearWizardDraft() {
  try {
    window.sessionStorage.removeItem(WIZARD_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}
