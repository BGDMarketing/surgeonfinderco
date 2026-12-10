import Link from "next/link";

export default function NotFound() {
  return (
    <section><div className="article">
      <h1 style={{ fontSize: "clamp(30px,4vw,42px)" }}>Page not found</h1>
      <p>The page you&apos;re looking for has moved or doesn&apos;t exist.</p>
      <div className="btn-row"><Link className="btn btn--primary" href="/find-a-surgeon/">Find a Surgeon</Link><Link className="btn btn--ghost" href="/resources/">Browse guides</Link></div>
    </div></section>
  );
}
