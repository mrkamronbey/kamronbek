import { Container } from "./Container";

export function PageHeader({ title, lead }: { title: string; lead: string }) {
  return (
    <header className="pt-32 pb-12 max-md:pt-28 max-md:pb-8">
      <Container className="px-12 max-md:px-6">
        <h1 className="section-title">{title}</h1>
        <p className="mt-4 max-w-[56ch] text-[17px] leading-[1.6] text-muted">{lead}</p>
      </Container>
    </header>
  );
}
