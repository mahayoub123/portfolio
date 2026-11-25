import { ChangeEvent, FormEvent, useState } from "react";
import { useT } from "../i18n/translations";

export default function Contact() {
  const t = useT();
  const [data, setData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "fail">("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setData({ name: "", email: "", message: "" });
      setStatus("ok");
    } catch {
      setStatus("fail");
    }
  };

  const field = "mt-1 w-full rounded border border-ink/30 bg-white px-3 py-2";
  const set = (k: keyof typeof data) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setData({ ...data, [k]: e.target.value });

  return (
    <section className="mx-auto max-w-xl px-4 py-16">
      <h1 className="text-4xl md:text-5xl font-extrabold">{t.contact.title}</h1>
      <p className="mt-4 text-ink/75">{t.contact.intro}</p>
      <form onSubmit={submit} className="mt-8 space-y-5">
        <label className="block font-medium">{t.contact.name}
          <input required className={field} value={data.name} onChange={set("name")} />
        </label>
        <label className="block font-medium">{t.contact.email}
          <input required type="email" className={field} value={data.email} onChange={set("email")} />
        </label>
        <label className="block font-medium">{t.contact.message}
          <textarea required rows={5} className={field} value={data.message} onChange={set("message")} />
        </label>
        <button disabled={status === "sending"}
          className="rounded bg-brand px-6 py-3 font-bold text-white hover:bg-ink transition-colors disabled:opacity-60">
          {status === "sending" ? t.contact.sending : t.contact.send}
        </button>
        {status === "ok" && <p role="status" className="text-green-700">{t.contact.ok}</p>}
        {status === "fail" && <p role="alert" className="text-red-700">{t.contact.fail}</p>}
      </form>
    </section>
  );
}
