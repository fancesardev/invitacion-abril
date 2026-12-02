"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Gift,
  Shirt,
  Camera,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { FloatingLanterns } from "@/components/rapunzel/floating-lanterns";
import { SunSymbol } from "@/components/rapunzel/sun-symbol";
import { FlowerDivider } from "@/components/rapunzel/flower-divider";
import { Countdown } from "@/components/rapunzel/countdown";
import { RsvpForm } from "@/components/rapunzel/rsvp-form";

const EVENT_DATE = "12 de Diciembre, 2026";
const EVENT_TIME = "22:00 hs";
const EVENT_PLACE = "Salón De Lorenzo";
const EVENT_PLACE_DETAIL = "Barrio Alte. Brown";
const EVENT_ADDRESS = "Blas Rosales 23";
const EVENT_CITY = "";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Salon+De+Lorenzo+Blas+Rosales+23+Alte+Brown";
const PHOTO_FOLDER_URL = "https://photos.google.com/share/your-link-here";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      className={`px-5 sm:px-6 ${className}`}
    >
      {children}
    </motion.section>
  );
}

function SectionTitle({
  children,
  subtitle,
}: {
  children: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-6">
      <p
        className="text-xs sm:text-sm uppercase tracking-[0.3em] text-amber-200/80 mb-2"
        style={{ fontFamily: "var(--font-montserrat)" }}
      >
        {subtitle}
      </p>
      <h2
        className="text-3xl sm:text-4xl text-amber-100 font-medium leading-tight"
        style={{ fontFamily: "var(--font-dancing)" }}
      >
        {children}
      </h2>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Background gradient */}
      <div
        className="fixed inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, #2a0f3e 0%, #4a1b6e 22%, #6d2a8e 48%, #8b3aa8 70%, #b85ec5 88%, #d689c9 100%)",
        }}
        aria-hidden
      />
      {/* Subtle stars overlay */}
      <div
        className="fixed inset-0 -z-10 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 12% 18%, white, transparent), radial-gradient(1px 1px at 30% 60%, white, transparent), radial-gradient(1.5px 1.5px at 70% 30%, white, transparent), radial-gradient(1px 1px at 85% 75%, white, transparent), radial-gradient(1px 1px at 50% 90%, white, transparent), radial-gradient(1px 1px at 22% 40%, white, transparent), radial-gradient(1.5px 1.5px at 90% 12%, white, transparent), radial-gradient(1px 1px at 60% 70%, white, transparent)",
          backgroundSize: "100% 100%",
        }}
        aria-hidden
      />

      {/* Floating lanterns (decorative) */}
      <FloatingLanterns />

      <div className="relative z-10 max-w-xl mx-auto pb-12">
        {/* ===== HERO ===== */}
        <section className="relative min-h-[100svh] flex flex-col items-center justify-center px-6 text-center text-white pt-12 pb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="mb-4"
          >
            <SunSymbol size={110} spin className="drop-shadow-2xl" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm sm:text-base tracking-[0.4em] uppercase text-amber-100/90 mb-1"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Te invito a celebrar
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-5xl sm:text-6xl text-amber-200 mb-2"
            style={{
              fontFamily: "var(--font-dancing)",
              textShadow: "0 0 30px rgba(255, 200, 80, 0.5)",
            }}
          >
            ¡Mis 15 Años!
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.75 }}
            className="my-5 h-px w-24 bg-gradient-to-r from-transparent via-amber-200 to-transparent"
          />

          <motion.h2
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.15em" }}
            transition={{ duration: 1, delay: 0.9 }}
            className="text-3xl sm:text-5xl font-serif font-semibold tracking-widest shimmer-text"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            ABRIL CORONEL
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="absolute bottom-6 flex flex-col items-center text-amber-100/80"
          >
            <span className="text-xs mb-1 tracking-widest uppercase">
              Deslizá para soñar
            </span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </motion.div>
        </section>

        {/* ===== QUOTE ===== */}
        <Section className="pt-12 pb-8">
          <motion.blockquote
            variants={fadeUp}
            className="text-center text-white/95 max-w-md mx-auto"
          >
            <Sparkles className="w-6 h-6 text-amber-200 mx-auto mb-3" />
            <p
              className="text-xl sm:text-2xl italic leading-relaxed text-amber-50"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              “Y al fin, después de tantos sueños guardados en la torre, llega
              la noche en que los farolillos se elevan por mí.”
            </p>
            <p className="text-sm mt-4 text-amber-100/70 tracking-widest uppercase">
              — Bienvenida a mi cuento —
            </p>
          </motion.blockquote>
        </Section>

        {/* ===== COUNTDOWN ===== */}
        <Section className="py-12">
          <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-6 sm:p-8 shadow-2xl">
            <p
              className="text-center text-amber-100 text-sm uppercase tracking-[0.3em] mb-2"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Faltan solo
            </p>
            <h2
              className="text-center text-3xl text-amber-200 mb-6"
              style={{ fontFamily: "var(--font-dancing)" }}
            >
              Para encender los farolillos ✨
            </h2>
            <Countdown />
          </div>
        </Section>

        <FlowerDivider className="opacity-90" />

        {/* ===== EVENT DETAILS ===== */}
        <Section id="detalles" className="pt-2 pb-8">
          <SectionTitle subtitle="La celebración">
            Detalles del Evento
          </SectionTitle>

          <div className="space-y-3">
            {/* Fecha */}
            <div className="flex items-center gap-4 rounded-2xl bg-white/95 p-4 shadow-md border border-primary/20">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-purple-700 flex items-center justify-center text-white">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  Fecha
                </p>
                <p
                  className="text-lg font-serif text-foreground"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {EVENT_DATE}
                </p>
              </div>
            </div>

            {/* Hora */}
            <div className="flex items-center gap-4 rounded-2xl bg-white/95 p-4 shadow-md border border-primary/20">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-purple-700 flex items-center justify-center text-white">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  Hora
                </p>
                <p
                  className="text-lg font-serif text-foreground"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {EVENT_TIME}
                </p>
              </div>
            </div>

            {/* Lugar */}
            <div className="flex items-start gap-4 rounded-2xl bg-white/95 p-4 shadow-md border border-primary/20">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-purple-700 flex items-center justify-center text-white mt-0.5">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  Lugar
                </p>
                <p
                  className="text-lg font-serif text-foreground"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {EVENT_PLACE}
                </p>
                <p className="text-sm text-muted-foreground">
                  {EVENT_PLACE_DETAIL}
                </p>
                <p className="text-sm text-foreground mt-1">
                  {EVENT_ADDRESS}
                  {EVENT_CITY ? ` · ${EVENT_CITY}` : ""}
                </p>
              </div>
            </div>

            {/* Map button */}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-6 py-3.5 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                ¿Cómo llego?
              </span>
            </a>
          </div>
        </Section>

        <FlowerDivider className="opacity-90" />

        {/* ===== DRESS CODE ===== */}
        <Section id="dress-code" className="pt-2 pb-8">
          <SectionTitle subtitle="Código de Vestimenta">
            Formal Esport
          </SectionTitle>

          <div className="rounded-2xl bg-white/95 p-5 shadow-md border border-primary/20 text-center">
            <Shirt className="w-10 h-10 text-primary mx-auto mb-3" />
            <p
              className="font-serif text-base sm:text-lg text-foreground leading-relaxed"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Una noche tan especial merece un look a la altura.
              <br />
              Elegí tu mejor vestuario formal esport.
            </p>

            <div className="mt-5 inline-block rounded-xl bg-rose-50 border-2 border-rose-300 px-4 py-3">
              <p className="text-xs uppercase tracking-widest text-rose-700 font-semibold mb-1">
                Importante
              </p>
              <p className="text-sm text-rose-800">
                <strong>No está permitido</strong> el color{" "}
                <span className="font-bold underline decoration-wavy">Lila</span>
                ,{" "}
                <span className="font-bold underline decoration-wavy">Violeta</span>{" "}
                o{" "}
                <span className="font-bold underline decoration-wavy">Rosa</span>
                , en ninguna prenda ni tono, a pedido de la quinceañera.
              </p>
            </div>

            {/* Paleta sugerida */}
            <div className="mt-5">
              <p className="text-xs text-muted-foreground mb-2">
                Paleta sugerida (a modo de inspiración):
              </p>
              <div className="flex justify-center gap-2">
                {[
                  { c: "#ffd23f", n: "Dorado" },
                  { c: "#c1666b", n: "Vino" },
                  { c: "#2a0f3e", n: "Borgoña" },
                  { c: "#1f3a5f", n: "Azul Noche" },
                  { c: "#3a6b3a", n: "Esmeralda" },
                ].map((col) => (
                  <div key={col.n} className="flex flex-col items-center gap-1">
                    <span
                      className="w-9 h-9 rounded-full border-2 border-white shadow-md"
                      style={{ backgroundColor: col.c }}
                      aria-hidden
                    />
                    <span className="text-[10px] text-muted-foreground">
                      {col.n}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* ===== GIFT ===== */}
        <Section id="regalo" className="py-8">
          <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-purple-50 to-pink-50 border-2 border-amber-300/50 p-6 sm:p-8 shadow-lg text-center">
            <Gift className="w-12 h-12 text-amber-600 mx-auto mb-3" />
            <h3
              className="text-2xl text-primary mb-2"
              style={{ fontFamily: "var(--font-dancing)" }}
            >
              Tu presencia es el mejor regalo
            </h3>
            <p
              className="font-serif text-base sm:text-lg text-foreground leading-relaxed max-w-md mx-auto"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Si igual querés tener un detalle conmigo, y no conoces mis gustos,
              te dejo mi alias para que yo pueda elegir algo que desee. Te dejo
              mi{" "}
              <span className="font-semibold text-primary">
                Alias: abril.coronel22
              </span>
            </p>
          </div>
        </Section>

        {/* ===== PHOTO FOLDER ===== */}
        <Section id="fotos" className="py-8">
          <div className="rounded-2xl bg-white/95 p-5 sm:p-6 shadow-md border border-primary/20 text-center">
            <Camera className="w-10 h-10 text-primary mx-auto mb-3" />
            <h3
              className="text-xl sm:text-2xl text-primary mb-2"
              style={{ fontFamily: "var(--font-dancing)" }}
            >
              Carpeta Compartida
            </h3>
            <p
              className="font-serif text-sm sm:text-base text-foreground mb-4 leading-relaxed"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Subí todas las fotos y videos que tomes durante la fiesta. ¡Quiero
              revivir cada momento mágico!
            </p>
            <a
              href={PHOTO_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary text-primary px-5 py-2.5 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Camera className="w-4 h-4" />
              Subir fotos
            </a>
          </div>
        </Section>

        <FlowerDivider className="opacity-90" />

        {/* ===== RSVP ===== */}
        <Section id="confirmar" className="pt-2 pb-10">
          <SectionTitle subtitle="Confirmación de Asistencia">
            Confirmá tu Llegada
          </SectionTitle>
          <p
            className="text-center text-white/90 text-sm sm:text-base mb-5 max-w-md mx-auto"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Soñé con esta noche durante mucho tiempo y me encantaría que
            seas parte. Por favor, confirmá tu asistencia antes del{" "}
            <strong className="text-amber-200">30 de noviembre</strong>.
          </p>
          <RsvpForm />
        </Section>

        {/* ===== FOOTER ===== */}
        <footer className="text-center text-white/80 px-6 pt-4 pb-8">
          <SunSymbol size={48} className="mx-auto mb-2 opacity-80" />
          <p
            className="text-lg mb-1"
            style={{ fontFamily: "var(--font-dancing)" }}
          >
            Abril Coronel · Mis 15 Años
          </p>
          <p
            className="text-xs text-amber-100/70 tracking-wider"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            “Rapunzel, Rapunzel, deja caer tu cabello” ✨
          </p>
          <p className="text-[10px] text-white/50 mt-3">
            Hecho con 💜 para una noche inolvidable
          </p>
        </footer>
      </div>
    </main>
  );
}
