import { PAGE_META } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container, Section } from "@/components/site/section";
import { LoginForm } from "@/components/site/stub-forms";

const [title, description] = PAGE_META.login;
export const metadata = buildPageMetadata(title, description, "/login");

export default function LoginPage() {
  return (
    <Section className="pb-24">
      <Container size="narrow" className="max-w-lg space-y-5">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Sign in to the client portal.
        </h1>
        <p className="text-muted-foreground">
          For authorised business users to view the operational information and reports enabled
          for their account. Use the credentials provided by Timely.
        </p>
        <LoginForm />
      </Container>
    </Section>
  );
}