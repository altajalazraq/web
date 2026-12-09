import { Button, PageHero } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHero
        tag="Error 404"
        title="This page isn't here"
        intro="The link may be old or mistyped. Head back to the homepage or browse our projects."
      />
      <section className="section">
        <div className="container-site flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/projects" variant="outline">View projects</Button>
        </div>
      </section>
    </>
  );
}
