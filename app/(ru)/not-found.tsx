import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page shell" style={{ paddingTop: "4rem", paddingBottom: "4rem" }}>
      <h1 className="pageTitle">Страница не найдена</h1>
      <p className="lead">Такой страницы нет. Можно вернуться на главную или к проектам.</p>
      <p style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <Link href="/">На главную</Link>
        <Link href="/projects">К проектам</Link>
      </p>
    </div>
  );
}
