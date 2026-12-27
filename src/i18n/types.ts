import type en from "@/messages/en.json"; // type-only, zero bundle cost

export type Messages = typeof en;

export type Namespace = string;
export type TranslationValues = Record<string, string | number | Date>;
export type Translator = (key: string, values?: TranslationValues) => string;
