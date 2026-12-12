import en, { type Messages } from "@/messages/en";
import fr from "@/messages/fr";
import type { Locale } from "./i18n";

const all: Record<Locale, Messages> = { en, fr };
export const getMessages = (lang: Locale): Messages => all[lang];
