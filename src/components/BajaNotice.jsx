import React, { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { unsubscribe } from "../lib/subscribe";

/* Aviso de baja: el enlace de cada correo abre la web con ?baja=<token>. */
export function BajaNotice() {
  const [token] = useState(() => new URLSearchParams(window.location.search).get("baja"));
  const [state, setState] = useState(token ? "working" : null); // working | ok | error | null

  useEffect(() => {
    if (!token) return;
    unsubscribe(token).then((r) => setState(r.ok ? "ok" : "error"));
    const url = new URL(window.location.href);
    url.searchParams.delete("baja");
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  }, [token]);

  if (!state) return null;
  const text = {
    working: "Procesando tu baja…",
    ok: "Listo. Ya no recibirás avisos de hackatones de GexClub.",
    error: "No pudimos procesar la baja. Escríbenos a gexstudioteam@gmail.com y la hacemos a mano.",
  }[state];
  return (
    <div role="status" className="fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4">
      <div className="gx-modal flex max-w-lg items-center gap-3 rounded-2xl border border-white/10 bg-[#060914]/95 px-5 py-4 text-sm text-white/85 shadow-[0_20px_60px_-20px_rgba(0,0,0,.9)] backdrop-blur">
        {state === "ok" ? <Check className="h-4 w-4 shrink-0 text-[#9DB8FF]" /> : <span className="blink h-2 w-2 shrink-0 rounded-full bg-[#0078FF]" />}
        <span className="flex-1">{text}</span>
        {state !== "working" && (
          <button onClick={() => setState(null)} aria-label="Cerrar aviso" className="grid h-7 w-7 place-items-center rounded-full text-white/50 hover:bg-white/5 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
