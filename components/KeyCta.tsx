import styles from "./KeyCta.module.css";

type Props = {
  href: string;
  label: string;
};

export function KeyCta({ href, label }: Props) {
  return (
    <a
      className={styles.wrap}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <span className={styles.stage}>
        <span className={styles.frame} aria-hidden="true">
          <span className={styles.rows}>
            <img
              className={styles.cols}
              src="/media/key/key-sprite.webp"
              alt=""
              width={4800}
              height={1600}
              draggable={false}
            />
          </span>
        </span>
      </span>
    </a>
  );
}
