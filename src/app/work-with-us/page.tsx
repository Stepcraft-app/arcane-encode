import type { Metadata } from "next";
import { Button, Container, Heading, Label, Text } from "@/components/ui";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { site } from "@/content/site";

const { workWithUsPage: page } = site;

export const metadata: Metadata = {
  title: page.title,
};

export default function WorkWithUsPage() {
  return (
    <div className="bg-surface text-ink">
      <SiteHeader />
      <main id="main" className="py-section-sm lg:py-section">
        <Container className="flex flex-col gap-6 lg:gap-10">
          <Label tone="muted">{page.eyebrow}</Label>
          <Heading as="h1" size="h1" mobileSize="h1-sm">
            {page.title}
          </Heading>
          <Text className="max-w-[640px]">{page.body}</Text>
          <div>
            <Button
              variant="primary"
              size="md"
              href={`mailto:${site.email}`}
            >
              {page.ctaLabel}
            </Button>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}