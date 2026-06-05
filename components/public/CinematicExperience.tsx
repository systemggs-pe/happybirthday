"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { MapPin, Phone, ShieldCheck, Volume2, VolumeX } from "lucide-react";
import type { ReactNode } from "react";
import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ActionButton } from "@/components/ui/ActionButton";
import { FieldShell, TextInput } from "@/components/ui/FormField";
import { Countdown } from "@/components/public/Countdown";
import { RouteReveal } from "@/components/public/RouteReveal";
import { RsvpForm } from "@/components/public/RsvpForm";
import type { EventSettings, GuestRecord } from "@/lib/types";
import { formatEventDateTime, interpolateInvitation } from "@/lib/utils/text";

const EventMap = dynamic(
  () => import("@/components/public/EventMap").then((module) => module.EventMap),
  {
    ssr: false,
    loading: () => (
      <div className="grid min-h-[360px] place-items-center rounded-[1.4rem] border border-bone/12 bg-void/60 text-sm text-bone/60">
        Cargando mapa...
      </div>
    )
  }
);

type Step = "intro" | "call" | "dni" | "invitation" | "route" | "map";

type CinematicExperienceProps = {
  settings: EventSettings;
};

type LookupResponse =
  | { ok: true; dni: string; fullName: string; guest: GuestRecord; knownGuest: boolean }
  | { ok: false; message: string };

const screenVariants = {
  initial: { opacity: 0, y: 22, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -18, filter: "blur(8px)" }
};

function Bezel({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-[27rem] rounded-[2rem] border border-bone/12 bg-bone/7 p-1.5 shadow-bevel">
      <div className="vhs-frame overflow-hidden rounded-[calc(2rem-0.375rem)] border border-bone/10 bg-[linear-gradient(145deg,oklch(12%_0.025_28_/_0.96),oklch(8%_0.018_332_/_0.98))] p-5 shadow-[inset_0_1px_0_oklch(100%_0_0_/_0.1)] sm:p-6">
        {children}
      </div>
    </div>
  );
}

export function CinematicExperience({ settings }: CinematicExperienceProps) {
  const [step, setStep] = useState<Step>("intro");
  const [dni, setDni] = useState("");
  const [guest, setGuest] = useState<GuestRecord | null>(null);
  const [lookupError, setLookupError] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [routeReady, setRouteReady] = useState(false);
  const [muted, setMuted] = useState(false);
  const callAudioRef = useRef<HTMLAudioElement | null>(null);
  const ambientAudioRef = useRef<HTMLAudioElement | null>(null);

  const formatted = useMemo(
    () => formatEventDateTime(settings.eventStartsAt, settings.eventTimezone),
    [settings.eventStartsAt, settings.eventTimezone]
  );

  const invitationText = guest
    ? guest.invitationText || interpolateInvitation(settings.invitationTemplate, guest.fullName)
    : "";

  const handleRouteComplete = useCallback(() => {
    setRouteReady(true);
    setStep("map");
  }, []);

  useEffect(() => {
    if (step !== "intro") return;
    const timer = window.setTimeout(() => setStep("call"), 2600);
    return () => window.clearTimeout(timer);
  }, [step]);

  useEffect(() => {
    if (ambientAudioRef.current) {
      ambientAudioRef.current.muted = muted;
    }
    if (callAudioRef.current) {
      callAudioRef.current.muted = muted;
    }
  }, [muted]);

  async function handleAnswer() {
    try {
      await callAudioRef.current?.play();
      void ambientAudioRef.current?.play();
    } catch {
      // Mobile browsers may still block audio. The interface remains functional.
    }

    window.setTimeout(() => setStep("dni"), 900);
  }

  async function handleDniSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLookupError("");
    setLookupLoading(true);

    try {
      const response = await fetch("/api/dni/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dni })
      });
      const payload = (await response.json()) as LookupResponse;

      if (!response.ok) {
        setLookupError("message" in payload ? payload.message : "No pudimos validar el DNI.");
        return;
      }

      if (!payload.ok) {
        setLookupError(payload.message || "No pudimos validar el DNI.");
        return;
      }

      setGuest(payload.guest);
      setStep("invitation");
    } catch {
      setLookupError("La senal se corto. Intentalo otra vez.");
    } finally {
      setLookupLoading(false);
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-dvh overflow-hidden px-4 py-6 text-bone sm:px-6 lg:px-10">
      <audio ref={callAudioRef} src={settings.callAudioSrc} preload="none" />
      <audio ref={ambientAudioRef} src={settings.ambientAudioSrc} preload="none" loop />

      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blood/20 blur-3xl"
          animate={{ opacity: [0.42, 0.72, 0.42], scale: [1, 1.08, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 right-[-5rem] h-80 w-80 rounded-full bg-phosphor/10 blur-3xl"
          animate={{ opacity: [0.2, 0.55, 0.2], x: [0, -18, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 animate-fog bg-[radial-gradient(ellipse_at_bottom,oklch(91%_0.025_74_/_0.11),transparent_62%)]" />
      </div>

      <div className="mx-auto flex min-h-[calc(100dvh-3rem)] w-full max-w-6xl flex-col">
        <header className="flex items-center justify-between py-2">
          <div>
            <p className="text-xs font-semibold uppercase text-bone/50">Double Feature</p>
            <h1 className="font-display text-2xl font-bold leading-none text-bone sm:text-3xl">
              {settings.eventTitle}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setMuted((value) => !value)}
            className="grid min-h-12 min-w-12 place-items-center rounded-full border border-bone/12 bg-bone/8 text-bone transition duration-300 hover:bg-bone/14"
            aria-label={muted ? "Activar audio" : "Silenciar audio"}
          >
            {muted ? <VolumeX size={18} strokeWidth={1.6} /> : <Volume2 size={18} strokeWidth={1.6} />}
          </button>
        </header>

        <section className="grid flex-1 items-center gap-8 py-8 lg:grid-cols-[1fr_0.82fr] lg:py-12">
          <div className="order-2 grid gap-6 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-sm uppercase text-bone/56"
            >
              Transmision privada. Valida tu DNI, acepta la llamada y descubre donde empieza la funcion.
            </motion.p>
            <div className="hidden max-w-2xl grid-cols-3 gap-3 lg:grid">
              {["VHS activo", "Lista secreta", "RSVP seguro"].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-3xl border border-bone/10 bg-bone/7 p-4 text-sm text-bone/70"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="order-1 mx-auto flex w-full justify-center lg:order-2">
            <AnimatePresence mode="wait">
              {step === "intro" ? (
                <motion.div
                  key="intro"
                  variants={screenVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Bezel>
                    <div className="grid min-h-[32rem] place-items-center text-center">
                      <div className="grid gap-6">
                        <div className="mx-auto grid size-24 place-items-center rounded-full border border-blood/45 bg-blood/12">
                          <ShieldCheck size={38} strokeWidth={1.4} className="text-blood" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase text-bone/52">Loading tape</p>
                          <h2 className="mt-2 font-display text-5xl font-bold leading-none text-bone">
                            Scary Movie Night
                          </h2>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-bone/10">
                          <motion.div
                            className="h-full rounded-full bg-phosphor"
                            initial={{ width: "8%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
                          />
                        </div>
                        <p className="text-sm text-bone/58">Ajustando niebla, tracking y supervivientes...</p>
                      </div>
                    </div>
                  </Bezel>
                </motion.div>
              ) : null}

              {step === "call" ? (
                <motion.div
                  key="call"
                  variants={screenVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Bezel>
                    <div className="grid min-h-[32rem] place-items-center text-center">
                      <div className="grid gap-8">
                        <div className="relative mx-auto grid size-36 place-items-center rounded-full border border-blood/45 bg-blood/15">
                          <span className="absolute inset-0 animate-pulse-ring rounded-full border border-blood/60" />
                          <span className="absolute inset-5 animate-pulse-ring rounded-full border border-blood/35 [animation-delay:0.45s]" />
                          <Phone size={46} strokeWidth={1.5} className="text-bone" />
                        </div>
                        <div>
                          <p className="text-sm uppercase text-phosphor">Incoming Call...</p>
                          <h2 className="mt-2 font-display text-6xl font-bold leading-none text-bone">
                            Numero oculto
                          </h2>
                        </div>
                        <ActionButton
                          type="button"
                          onClick={handleAnswer}
                          icon={<Phone size={16} strokeWidth={1.7} />}
                          className="mx-auto"
                        >
                          Contestar
                        </ActionButton>
                      </div>
                    </div>
                  </Bezel>
                </motion.div>
              ) : null}

              {step === "dni" ? (
                <motion.div
                  key="dni"
                  variants={screenVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Bezel>
                    <form onSubmit={handleDniSubmit} className="grid min-h-[32rem] content-center gap-6">
                      <div>
                        <p className="text-xs font-semibold uppercase text-phosphor">Control de acceso</p>
                        <h2 className="mt-2 font-display text-5xl font-bold leading-none">Ingresa tu DNI</h2>
                        <p className="mt-3 text-sm leading-relaxed text-bone/62">
                          Si estas en la lista, la cinta continua. Si no, consultaremos el registro externo.
                        </p>
                      </div>
                      <FieldShell label="DNI" hint="Solo numeros, 8 digitos.">
                        <TextInput
                          value={dni}
                          onChange={(event) => setDni(event.target.value.replace(/\D/g, "").slice(0, 8))}
                          inputMode="numeric"
                          autoComplete="off"
                          placeholder="00000000"
                          minLength={8}
                          maxLength={8}
                          required
                        />
                      </FieldShell>
                      {lookupError ? (
                        <p role="alert" className="rounded-2xl border border-ember/40 bg-ember/10 px-4 py-3 text-sm text-ember">
                          {lookupError}
                        </p>
                      ) : null}
                      <ActionButton
                        type="submit"
                        disabled={lookupLoading || dni.length !== 8}
                        icon={<ShieldCheck size={16} strokeWidth={1.7} />}
                      >
                        {lookupLoading ? "Consultando..." : "Validar acceso"}
                      </ActionButton>
                    </form>
                  </Bezel>
                </motion.div>
              ) : null}

              {step === "invitation" && guest ? (
                <motion.div
                  key="invitation"
                  variants={screenVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Bezel>
                    <div className="grid min-h-[32rem] gap-6">
                      <div className="ticket-cut rounded-[1.6rem] border border-bone/12 p-4">
                        <p className="text-xs font-semibold uppercase text-phosphor">Entrada verificada</p>
                        <h2 className="mt-2 font-display text-5xl font-bold leading-[0.95]">
                          Bienvenido {guest.fullName}
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-bone/68">{invitationText}</p>
                      </div>

                      <div className="grid gap-3 rounded-3xl border border-bone/10 bg-void/55 p-4">
                        <div>
                          <p className="text-xs uppercase text-bone/45">Fecha</p>
                          <p className="text-lg font-semibold capitalize">{formatted.date}</p>
                        </div>
                        <div>
                          <p className="text-xs uppercase text-bone/45">Hora</p>
                          <p className="text-lg font-semibold">{formatted.time}</p>
                        </div>
                        <div>
                          <p className="text-xs uppercase text-bone/45">Lugar</p>
                          <p className="text-lg font-semibold">{settings.venueName}</p>
                        </div>
                      </div>

                      <Countdown target={settings.eventStartsAt} />

                      <ActionButton
                        type="button"
                        onClick={() => setStep("route")}
                        icon={<MapPin size={16} strokeWidth={1.7} />}
                      >
                        Revelar Ubicacion
                      </ActionButton>
                    </div>
                  </Bezel>
                </motion.div>
              ) : null}

              {step === "route" ? (
                <motion.div
                  key="route"
                  variants={screenVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Bezel>
                    <div className="grid min-h-[32rem] content-center gap-6">
                      <div>
                        <p className="text-xs font-semibold uppercase text-phosphor">Ubicacion secreta</p>
                        <h2 className="mt-2 font-display text-5xl font-bold leading-none">Rastreo iniciado</h2>
                        <p className="mt-3 text-sm leading-relaxed text-bone/62">{settings.revealCopy}</p>
                      </div>
                      <RouteReveal onComplete={handleRouteComplete} />
                    </div>
                  </Bezel>
                </motion.div>
              ) : null}

              {step === "map" && guest ? (
                <motion.div
                  key="map"
                  variants={screenVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full max-w-[44rem]"
                >
                  <Bezel>
                    <div className="grid gap-6">
                      <div>
                        <p className="text-xs font-semibold uppercase text-phosphor">
                          {routeReady ? "Destino encontrado" : "Destino"}
                        </p>
                        <h2 className="mt-2 font-display text-5xl font-bold leading-none">{settings.venueName}</h2>
                        <p className="mt-3 text-sm leading-relaxed text-bone/62">{settings.venueAddress}</p>
                      </div>
                      <EventMap settings={settings} />
                      <div className="rounded-3xl border border-bone/10 bg-void/55 p-4">
                        <h3 className="font-display text-3xl font-bold">Confirma tu asistencia</h3>
                        <p className="mt-2 text-sm text-bone/62">
                          La lista se actualiza en el panel. Elige tu final.
                        </p>
                        <div className="mt-4">
                          <RsvpForm guestId={guest.id} />
                        </div>
                      </div>
                    </div>
                  </Bezel>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </section>
      </div>
      </main>
    </MotionConfig>
  );
}
