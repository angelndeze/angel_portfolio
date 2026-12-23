import { PageShell } from "@/components/layout/page-shell";
import { ContactPageView } from "@/components/sections/contact-page-view";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Get in touch with Angel Ndeze Maombi for flight instruction, online ground coaching, or commercial pilot opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PageShell>
      <ContactPageView />
    </PageShell>
  );
}
