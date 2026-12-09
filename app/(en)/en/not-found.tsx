import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page shell" style={{ paddingTop: "4rem", paddingBottom: "4rem" }}>
      <h1 className="pageTitle">Page not found</h1>
      <p className="lead">This page does not exist. Go back home or to projects.</p>
      <p style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <Link href="/en">Home</Link>
        <Link href="/en/projects">Projects</Link>
      </p>
    </div>
  );
}
