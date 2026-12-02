"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, PartyPopper, Send } from "lucide-react";

export function RsvpForm() {
  const [nombre, setNombre] = useState("");
  const [asistira, setAsistira] = useState<boolean | null>(true);
  const [mensaje, setMensaje] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!nombre.trim() || nombre.trim().length < 2) {
      setStatus("error");
      setErrorMsg("Por favor escribí tu nombre.");
      return;
    }
    if (asistira === null) {
      setStatus("error");
      setErrorMsg("Indicá si vas a asistir.");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          acompanantes: 0,
          asistira,
          mensaje,
        }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => null);
        throw new Error(j?.error || "No se pudo enviar");
      }
      setStatus("ok");
    } catch (e) {
      setStatus("error");
      setErrorMsg(
        e instanceof Error ? e.message : "Algo salió mal. Intentá de nuevo."
      );
    }
  }

  if (status === "ok") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl bg-gradient-to-br from-purple-100 via-pink-50 to-amber-50 border-2 border-primary/40 p-6 text-center shadow-lg"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-3">
          <PartyPopper className="w-8 h-8 text-primary" />
        </div>
        <h3
          className="text-2xl text-primary mb-2"
          style={{ fontFamily: "var(--font-dancing)" }}
        >
          ¡Confirmación recibida!
        </h3>
        <p className="font-serif text-lg text-foreground mb-1">
          Gracias <span className="font-semibold">{nombre}</span>, cuento con vos
          {asistira ? " para celebrar juntos 💜" : ". ¡Te extrañaré!"}
        </p>
        <p className="text-sm text-muted-foreground">
          Nos vemos el 12 de diciembre para encender los farolillos ✨
        </p>
        <button
          onClick={() => {
            setStatus("idle");
            setNombre("");
            setMensaje("");
            setAsistira(true);
          }}
          className="mt-4 text-xs underline text-muted-foreground"
        >
          Enviar otra confirmación
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white/95 backdrop-blur border-2 border-primary/30 p-5 sm:p-6 shadow-lg space-y-4"
    >
      {/* Nombre */}
      <div>
        <label
          htmlFor="rsvp-nombre"
          className="block text-sm font-medium text-foreground mb-1.5"
        >
          Tu nombre y apellido *
        </label>
        <input
          id="rsvp-nombre"
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Ej: María González"
          className="w-full rounded-lg border border-primary/30 bg-purple-50/40 px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
          autoComplete="name"
          required
          minLength={2}
          maxLength={80}
        />
      </div>

      {/* Asistirás */}
      <div>
        <span className="block text-sm font-medium text-foreground mb-1.5">
          ¿Vas a asistir? *
        </span>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setAsistira(true)}
            aria-pressed={asistira === true}
            className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
              asistira === true
                ? "border-primary bg-primary text-primary-foreground shadow-md"
                : "border-primary/30 bg-white text-primary hover:bg-purple-50"
            }`}
          >
            ¡Sí, ahí estaré! ✨
          </button>
          <button
            type="button"
            onClick={() => setAsistira(false)}
            aria-pressed={asistira === false}
            className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
              asistira === false
                ? "border-primary bg-primary text-primary-foreground shadow-md"
                : "border-primary/30 bg-white text-primary hover:bg-purple-50"
            }`}
          >
            No podré asistir 💔
          </button>
        </div>
      </div>

      {/* Mensaje */}
      <div>
        <label
          htmlFor="rsvp-msg"
          className="block text-sm font-medium text-foreground mb-1.5"
        >
          Mensaje para la quinceañera{" "}
          <span className="text-muted-foreground text-xs">(opcional)</span>
        </label>
        <textarea
          id="rsvp-msg"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          rows={3}
          placeholder="Escribí un saludo, un deseo o una palabra especial…"
          className="w-full rounded-lg border border-primary/30 bg-purple-50/40 px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors resize-none"
          maxLength={300}
        />
        <div className="text-right text-[10px] text-muted-foreground mt-0.5">
          {mensaje.length}/300
        </div>
      </div>

      {status === "error" && (
        <p className="text-sm text-destructive bg-destructive/10 rounded-md px-3 py-2">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-purple-700 px-6 py-3.5 text-white font-semibold text-base shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-60 disabled:hover:scale-100"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Enviando…
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Confirmar asistencia
          </>
        )}
      </button>
    </form>
  );
}
