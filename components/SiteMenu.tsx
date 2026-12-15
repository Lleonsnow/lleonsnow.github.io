"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getLocaleFromPath, switchLocalePath, type Locale } from "@/lib/i18n";
import styles from "./SiteMenu.module.css";

type Item = { glyph: string; label: string; hint?: string; done?: string; run: () => void | Promise<void> };
type MenuState = { x: number; y: number; groups: Item[][]; path: string } | null;

const TEXT = {
  ru: {
    open: "Открыть",
    newTab: "Открыть в новой вкладке",
    copyLink: "Копировать ссылку",
    copy: "Копировать",
    back: "Назад",
    top: "Наверх",
    copyPage: "Копировать адрес страницы",
    telegram: "Написать в Telegram",
    language: "English version",
    copied: "скопировано",
    foot: "Shift + правый клик — системное меню",
  },
  en: {
    open: "Open",
    newTab: "Open in a new tab",
    copyLink: "Copy link",
    copy: "Copy",
    back: "Back",
    top: "Back to top",
    copyPage: "Copy page address",
    telegram: "Message on Telegram",
    language: "Русская версия",
    copied: "copied",
    foot: "Shift + right click — system menu",
  },
} satisfies Record<Locale, Record<string, string>>;

export function SiteMenu({ telegram }: { telegram: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const locale = getLocaleFromPath(pathname);
  const t = TEXT[locale];
  const [menu, setMenu] = useState<MenuState>(null);
  const [active, setActive] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onContext = (event: MouseEvent) => {
      if (event.shiftKey || document.querySelector("[data-cursor-lab]")) return;
      event.preventDefault();

      const target = event.target as Element | null;
      const selection = window.getSelection()?.toString().trim() ?? "";
      const link = target?.closest<HTMLAnchorElement>("a[href]") ?? null;
      const copy = (text: string) => navigator.clipboard.writeText(text);
      const groups: Item[][] = [];

      if (link) {
        groups.push([
          { glyph: "→", label: t.open, run: () => link.click() },
          { glyph: "↗", label: t.newTab, run: () => void window.open(link.href, "_blank", "noopener") },
          { glyph: "⧉", label: t.copyLink, done: t.copied, run: () => copy(link.href) },
        ]);
      }
      if (selection) {
        groups.push([{ glyph: "⧉", label: t.copy, hint: "Ctrl+C", done: t.copied, run: () => copy(selection) }]);
      }
      groups.push([
        { glyph: "←", label: t.back, hint: "Alt+←", run: () => history.back() },
        { glyph: "↑", label: t.top, run: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
        { glyph: "⧉", label: t.copyPage, done: t.copied, run: () => copy(location.href) },
      ]);
      groups.push([
        { glyph: "✈", label: t.telegram, run: () => void window.open(telegram, "_blank", "noopener") },
        {
          glyph: "⇄",
          label: t.language,
          run: () => router.push(switchLocalePath(pathname, locale === "ru" ? "en" : "ru")),
        },
      ]);

      setFlash(null);
      setActive(0);
      setMenu({
        x: event.clientX,
        y: event.clientY,
        groups,
        path: `~${pathname.replace(/\/$/, "") || "/"}`,
      });
    };
    document.addEventListener("contextmenu", onContext);
    return () => document.removeEventListener("contextmenu", onContext);
  }, [locale, pathname, router, t, telegram]);

  useEffect(() => {
    if (!menu) return;
    const el = box.current;
    if (el) {
      const x = Math.min(menu.x, document.documentElement.clientWidth - el.offsetWidth - 8);
      const y = Math.min(menu.y, document.documentElement.clientHeight - el.offsetHeight - 8);
      el.style.left = `${Math.max(8, x)}px`;
      el.style.top = `${Math.max(8, y)}px`;
      el.focus();
    }
    const close = () => setMenu(null);
    const onDown = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) close();
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", close, { passive: true });
    window.addEventListener("resize", close);
    window.addEventListener("blur", close);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", close);
      window.removeEventListener("resize", close);
      window.removeEventListener("blur", close);
    };
  }, [menu]);

  if (!menu) return null;

  const items = menu.groups.flat();
  const offsets = menu.groups.map((_, g) => menu.groups.slice(0, g).reduce((n, group) => n + group.length, 0));

  const choose = async (index: number) => {
    const item = items[index];
    if (!item) return;
    try {
      await item.run();
    } catch {
      setMenu(null);
      return;
    }
    if (item.done) {
      setFlash(item.label);
      window.setTimeout(() => setMenu(null), 650);
    } else {
      setMenu(null);
    }
  };

  return (
    <div
      ref={box}
      className={styles.menu}
      style={{ left: menu.x, top: menu.y }}
      role="menu"
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === "Escape") setMenu(null);
        else if (event.key === "ArrowDown") setActive((a) => (a + 1) % items.length);
        else if (event.key === "ArrowUp") setActive((a) => (a - 1 + items.length) % items.length);
        else if (event.key === "Enter") void choose(active);
        else return;
        event.preventDefault();
      }}
    >
      <div className={styles.bar} aria-hidden="true">
        <span className={styles.dots}>
          <span />
          <span />
          <span />
        </span>
        <span>{menu.path}</span>
      </div>
      {menu.groups.map((group, g) => (
        <div key={g} className={styles.group}>
          {group.map((item, j) => {
            const i = offsets[g] + j;
            const copied = flash === item.label;
            return (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                className={i === active ? `${styles.item} ${styles.itemOn}` : styles.item}
                onPointerEnter={() => setActive(i)}
                onClick={() => void choose(i)}
              >
                <span className={styles.glyph}>{copied ? "✓" : item.glyph}</span>
                <span className={styles.label}>{copied ? item.done : item.label}</span>
                {item.hint ? <span className={styles.hint}>{item.hint}</span> : null}
              </button>
            );
          })}
        </div>
      ))}
      <div className={styles.foot}>{t.foot}</div>
    </div>
  );
}
