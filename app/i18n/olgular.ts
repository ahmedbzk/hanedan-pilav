import { SITE } from "~/content/site.ts";

export const KURULUS_YILI = SITE.kurulusYili;

const BIRLER = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];
const ONLAR = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];

function sonSozcuk(n: number): string {
  if (n % 10) return BIRLER[n % 10] ?? "";
  if (n % 100) return ONLAR[(n % 100) / 10] ?? "";
  return n % 1000 ? "yüz" : "bin";
}

export function yilEki(yil: number, ek: "den" | "de"): string {
  const sozcuk = sonSozcuk(yil);
  const unlu = [...sozcuk].reverse().find((h) => "aeıioöuü".includes(h)) ?? "e";
  const d = "çfhkpsşt".includes(sozcuk.at(-1) ?? "") ? "t" : "d";
  const a = "aıou".includes(unlu) ? "a" : "e";
  return `${yil}’${d}${a}${ek === "den" ? "n" : ""}`;
}
