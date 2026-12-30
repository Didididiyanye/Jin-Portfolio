import Link from "next/link";
import { withBasePath } from "@/lib/base-path";

export default function WorkPage() {
  const target = withBasePath("/?section=works");

  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <section
        style={{
          minHeight: "60vh",
          display: "grid",
          placeItems: "center",
          gap: "1rem",
          padding: "8rem 1.5rem 4rem",
          textAlign: "center",
        }}
      >
        <p>正在打开精选作品…</p>
        <Link href="/?section=works">进入精选作品 / Open selected work</Link>
      </section>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(target)});`,
        }}
      />
    </>
  );
}
