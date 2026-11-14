"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getSupabase } from "@/lib/supabase/client";
import {
  EMPTY_NOTICE,
  NOTICE_MAX,
  formatDateBr,
  isNoticeActive,
  parseNotice,
  todayInSaoPaulo,
  validateNotice,
  type Notice,
  type NoticeErrors,
} from "@/lib/notice";

type Msg = { kind: "ok" | "error"; text: string } | null;

const input = "mt-2 block w-full rounded-md border bg-surface px-4 py-3 text-ink focus:border-primary";

function situation(n: Notice): string {
  const today = todayInSaoPaulo();
  if (!n.enabled) return "Desligado: não aparece no site.";
  if (n.message.trim() === "") return "Sem texto: não aparece no site.";
  if (n.startsOn && today < n.startsOn) return `Programado: aparece a partir de ${formatDateBr(n.startsOn)}.`;
  if (n.endsOn && today > n.endsOn) return `Encerrado em ${formatDateBr(n.endsOn)}: não aparece mais.`;
  if (isNoticeActive(n, today)) {
    return n.endsOn ? `Aparece no site até ${formatDateBr(n.endsOn)}.` : "Aparece no site enquanto estiver ligado.";
  }
  return "Não aparece no site.";
}

export default function NoticeEditor() {
  const [notice, setNotice] = useState<Notice>(EMPTY_NOTICE);
  const [errors, setErrors] = useState<NoticeErrors>({});
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    let active = true;
    (async () => {
      const { data, error } = await sb
        .from("site_content")
        .select("value")
        .eq("key", "notice")
        .maybeSingle();
      if (!active) return;
      if (error) setMsg({ kind: "error", text: "Não foi possível carregar o aviso atual. Recarregue a página." });
      const current = data ? parseNotice(data.value) : null;
      if (current) setNotice(current);
      setLoaded(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  function change(patch: Partial<Notice>) {
    setNotice((n) => ({ ...n, ...patch }));
    setErrors({});
    setMsg(null);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb) return;
    const value: Notice = { ...notice, message: notice.message.trim() };
    const found = validateNotice(value);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setMsg({ kind: "error", text: "Corrija os campos destacados antes de salvar." });
      return;
    }

    setSaving(true);
    setMsg(null);
    const { data: { user } } = await sb.auth.getUser();
    if (!user) {
      setSaving(false);
      setMsg({ kind: "error", text: "Sua sessão expirou. Recarregue a página e entre novamente." });
      return;
    }
    const { error } = await sb
      .from("site_content")
      .upsert({ key: "notice", value }, { onConflict: "key" });
    setSaving(false);
    if (error) {
      if (error.code === "42501") setMsg({ kind: "error", text: "Sua conta não tem permissão para alterar o aviso." });
      else if (error.code === "23514") setMsg({ kind: "error", text: "O servidor recusou o formato do aviso. Confira os campos." });
      else setMsg({ kind: "error", text: "Não foi possível salvar. Verifique a conexão e tente novamente." });
      return;
    }
    setNotice(value);
    setMsg({ kind: "ok", text: "Aviso salvo. O site público é atualizado em alguns minutos." });
  }

  return (
    <section aria-labelledby="aviso-titulo" className="mt-16 border-t border-line pt-12">
      <h2 id="aviso-titulo" className="text-2xl md:text-3xl">Aviso no site</h2>
      <p className="mt-2 text-sm">
        Uma faixa abaixo do menu, em todas as páginas. As datas são conferidas a cada publicação
        (ao salvar e todos os dias às 6h17 e às 18h17).
      </p>

      {!loaded ? (
        <p role="status" className="mt-6">Carregando…</p>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-8 space-y-7">
          <label className="flex items-center gap-3 font-medium">
            <input type="checkbox" checked={notice.enabled}
              onChange={(e) => change({ enabled: e.target.checked })}
              className="h-5 w-5 accent-primary" />
            Mostrar o aviso no site
          </label>

          <div>
            <label htmlFor="aviso-texto" className="font-medium">Texto do aviso</label>
            <textarea id="aviso-texto" rows={3} value={notice.message} maxLength={NOTICE_MAX + 20}
              onChange={(e) => change({ message: e.target.value })}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby="aviso-texto-ajuda"
              className={`${input} ${errors.message ? "border-red-700" : "border-bronze"}`} />
            <p id="aviso-texto-ajuda" className="mt-1 text-sm">
              Ex.: Consultório fechado de 20/12 a 05/01. · {notice.message.length}/{NOTICE_MAX}
            </p>
            {errors.message ? <p className="mt-1 text-sm font-medium text-red-800">{errors.message}</p> : null}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="aviso-inicio" className="font-medium">A partir de (opcional)</label>
              <input id="aviso-inicio" type="date" value={notice.startsOn ?? ""}
                onChange={(e) => change({ startsOn: e.target.value || null })}
                aria-invalid={errors.startsOn ? true : undefined}
                className={`${input} ${errors.startsOn ? "border-red-700" : "border-bronze"}`} />
              {errors.startsOn ? <p className="mt-1 text-sm font-medium text-red-800">{errors.startsOn}</p> : null}
            </div>
            <div>
              <label htmlFor="aviso-fim" className="font-medium">Até (opcional, dia incluído)</label>
              <input id="aviso-fim" type="date" value={notice.endsOn ?? ""}
                onChange={(e) => change({ endsOn: e.target.value || null })}
                aria-invalid={errors.endsOn ? true : undefined}
                className={`${input} ${errors.endsOn ? "border-red-700" : "border-bronze"}`} />
              {errors.endsOn ? <p className="mt-1 text-sm font-medium text-red-800">{errors.endsOn}</p> : null}
            </div>
          </div>

          <p className="rounded-md bg-sage px-4 py-3 text-primary-dark">
            <span className="font-medium">Situação: </span>{situation(notice)}
          </p>

          {msg ? (
            <p role={msg.kind === "error" ? "alert" : "status"}
              className={`rounded-md border px-4 py-3 ${msg.kind === "ok"
                ? "border-primary bg-sage text-primary-dark"
                : "border-red-700 bg-red-50 text-red-800"}`}>
              {msg.text}
            </p>
          ) : null}

          <button type="submit" disabled={saving}
            className="inline-flex min-h-12 items-center rounded-md bg-primary px-6 py-3 font-medium text-surface hover:bg-primary-dark disabled:opacity-60">
            {saving ? "Salvando…" : "Salvar aviso"}
          </button>
        </form>
      )}
    </section>
  );
}
