import { useT } from "../i18n/translations";

export default function Footer() {
  const t = useT();
  return (
    <footer className="border-t border-mist mt-16">
      <div className="mx-auto max-w-6xl px-4 py-6 flex flex-col sm:flex-row gap-2 justify-between text-sm text-ink/70">
        <p>
          © {new Date().getFullYear()} {t.brand}. {t.footer}
        </p>
        <p className="flex gap-4">
          <a
            className="hover:text-brand"
            href="https://github.com/mahayoub123"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="hover:text-brand"
            href="#"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </p>
      </div>
    </footer>
  );
}
