import { SITE_CONFIG } from "@/lib/data/site";

export function buildVCard(): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${SITE_CONFIG.fullName}`,
    "N:Maombi;Angel;Ndeze;;",
    `TITLE:${SITE_CONFIG.role}`,
    `ORG:Crystal River Airport (KCGC)`,
    `EMAIL;TYPE=INTERNET:${SITE_CONFIG.email}`,
    "TEL;TYPE=CELL:+1-000-000-0000",
    "URL:https://calendly.com/angelndeze9/30min",
    `ADR;TYPE=WORK:;;Crystal River Airport;Crystal River;FL;;USA`,
    "NOTE:FAA Certified Flight Instructor (CFI/CFII) & Commercial Pilot (ASEL & AMEL).",
    "END:VCARD",
  ];
  return lines.join("\r\n");
}

export function downloadVCard() {
  const vcf = buildVCard();
  const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Angel-Ndeze-Maombi.vcf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export async function shareOrDownloadContact() {
  const vcf = buildVCard();
  const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
  const file = new File([blob], "Angel-Ndeze-Maombi.vcf", {
    type: "text/vcard",
  });

  if (
    typeof navigator !== "undefined" &&
    navigator.canShare &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        title: SITE_CONFIG.fullName,
        text: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}`,
        files: [file],
      });
      return;
    } catch {
      // Fallback to direct download if user cancels or share fails
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Angel-Ndeze-Maombi.vcf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
