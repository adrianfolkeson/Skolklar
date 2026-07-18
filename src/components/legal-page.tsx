import { Container } from "@/components/ui/container";

/**
 * Consistent wrapper for policy/info pages. Applies readable prose styling
 * via descendant selectors so page bodies stay plain JSX.
 */
export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <Container className="py-12">
      <article className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        {intro ? <p className="mt-3 text-ink-soft">{intro}</p> : null}
        <div
          className="mt-8 space-y-4 text-ink-soft [&_a]:text-primary [&_a]:underline [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-ink [&_li]:leading-relaxed [&_p]:leading-relaxed [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5"
        >
          {children}
        </div>
      </article>
    </Container>
  );
}
