import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store";
import { setLang } from "../store/langSlice";
import { useT } from "../i18n/translations";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const t = useT();
  const dispatch = useAppDispatch();
  const lang = useAppSelector((s) => s.lang.current);

  const link = ({ isActive }: { isActive: boolean }) =>
    `px-1 py-2 border-b-2 transition-colors ${isActive ? "border-brand text-brand" : "border-transparent hover:text-brand"}`;

  const items = [
    { to: "/", label: t.nav.home },
    { to: "/about", label: t.nav.about },
    { to: "/contact", label: t.nav.contact },
  ];
  const toggle = () => dispatch(setLang(lang === "en" ? "de" : "en"));

  return (
    <header className="sticky top-0 z-20 bg-paper/90 backdrop-blur border-b border-mist">
      <nav className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <NavLink to="/" className="text-xl font-extrabold tracking-tight">{t.brand}</NavLink>

        <div className="hidden md:flex items-center gap-8 font-medium">
          {items.map((i) => (
            <NavLink key={i.to} to={i.to} end className={link}>{i.label}</NavLink>
          ))}
          <button onClick={toggle} aria-label="Switch language"
            className="rounded-full border border-ink px-3 py-1 text-sm font-bold hover:bg-ink hover:text-paper transition-colors">
            {lang === "en" ? "DE" : "EN"}
          </button>
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <span className="block w-6 h-0.5 bg-ink mb-1.5" />
          <span className="block w-6 h-0.5 bg-ink mb-1.5" />
          <span className="block w-6 h-0.5 bg-ink" />
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-mist px-4 pb-4 flex flex-col gap-2 font-medium">
          {items.map((i) => (
            <NavLink key={i.to} to={i.to} end className={link} onClick={() => setOpen(false)}>{i.label}</NavLink>
          ))}
          <button onClick={toggle} className="self-start rounded-full border border-ink px-3 py-1 text-sm font-bold">
            {lang === "en" ? "Deutsch" : "English"}
          </button>
        </div>
      )}
    </header>
  );
}
