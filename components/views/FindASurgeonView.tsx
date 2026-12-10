// Converted from the original prototype markup.
import Link from "next/link";
import SearchForm from "@/components/SearchForm";
import SurgeonResults from "@/components/SurgeonResults";

export default function FindASurgeonView() {
  return (
    <section aria-labelledby="fas-h">
      <div className="page-hero" style={{ paddingBottom: "var(--s4)" }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">Find a Surgeon</li>
            </ol>
          </nav>
          <h1 id="fas-h" style={{ fontSize: "clamp(30px,4vw,44px)" }}>
            Find a surgeon
          </h1>
          <SearchForm variant="results" />
        </div>
      </div>
      <div className="container" style={{ paddingTop: "var(--s4)", paddingBottom: "var(--s8)" }}>
        <SurgeonResults />
      </div>
    </section>
  );
}
