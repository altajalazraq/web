import { PageHero } from "./ui";

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero tag="Legal" title={title} intro={`Last updated ${updated}`} />
      <section className="section">
        <div className="container-site">
          <div className="prose-legal max-w-3xl">{children}</div>
        </div>
      </section>
    </>
  );
}
