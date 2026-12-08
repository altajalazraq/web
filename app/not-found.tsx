import { Button } from "@/components/ui";
import BuildingLines from "@/components/BuildingLines";

export default function NotFound() {
  return (
    <section className="bg-surface pt-36 pb-24 sm:pt-44">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm text-muted">Error 404</p>
          <h1 className="heading-xl mt-4">This page isn&apos;t here</h1>
          <p className="body-lg mt-6 max-w-md">The link may be old or mistyped. Head back to the homepage or browse our projects.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/">Back to home</Button>
            <Button href="/projects" variant="outline">View projects</Button>
          </div>
        </div>
        <BuildingLines className="w-full max-w-md justify-self-center text-steel" />
      </div>
    </section>
  );
}
