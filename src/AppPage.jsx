import { useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  Cable,
  Globe,
  MonitorSmartphone,
  Router,
  Settings2,
  Wifi,
} from 'lucide-react'

const MotionArticle = motion.article
const MotionSection = motion.section
const VOICEFLOW_SCRIPT_ID = 'voiceflow-chat-widget'
const AUTO_OPEN_ATTEMPTS = 20
const AUTO_OPEN_DELAY_MS = 350

function tryOpenChat(attempt = 0) {
  const vfWindow = window

  if (vfWindow.voiceflow?.chat?.open) {
    vfWindow.voiceflow.chat.open()
    return
  }

  if (attempt >= AUTO_OPEN_ATTEMPTS) {
    return
  }

  window.setTimeout(() => {
    tryOpenChat(attempt + 1)
  }, AUTO_OPEN_DELAY_MS)
}

function loadVoiceflowWidget() {
  const vfWindow = window

  if (vfWindow.__tvSmartAssistantChatLoaded) {
    return
  }

  const initializeChat = () => {
    if (!vfWindow.voiceflow?.chat?.load || vfWindow.__tvSmartAssistantChatLoaded) {
      return
    }

    vfWindow.voiceflow.chat.load({
      verify: { projectID: '69d18995e0100add16a64bf6' },
      url: 'https://general-runtime.voiceflow.com',
      versionID: 'production',
      voice: {
        url: 'https://runtime-api.voiceflow.com',
      },
    })

    vfWindow.__tvSmartAssistantChatLoaded = true
    tryOpenChat()
  }

  const existingScript = document.getElementById(VOICEFLOW_SCRIPT_ID)

  if (existingScript) {
    initializeChat()
    return
  }

  const script = document.createElement('script')
  script.id = VOICEFLOW_SCRIPT_ID
  script.src = 'https://cdn.voiceflow.com/widget-next/bundle.mjs'
  script.type = 'text/javascript'
  script.onload = initializeChat

  document.body.appendChild(script)
}

const brandRows = [
  'SAMSUNG  LG  SONY  TCL  PANASONIC  VIZIO  PHILIPS  HISENSE  SHARP  TOSHIBA',
  'LG  SONY  TCL  PANASONIC  VIZIO  PHILIPS  HISENSE  SHARP  TOSHIBA  SAMSUNG',
  'SONY  TCL  PANASONIC  VIZIO  PHILIPS  HISENSE  SHARP  TOSHIBA  SAMSUNG  LG',
  'TCL  PANASONIC  VIZIO  PHILIPS  HISENSE  SHARP  TOSHIBA  SAMSUNG  LG  SONY',
  'PANASONIC  VIZIO  PHILIPS  HISENSE  SHARP  TOSHIBA  SAMSUNG  LG  SONY  TCL',
]

const brands = [
  {
    name: 'Samsung',
    mark: 'SAMSUNG',
    title: 'QLED y Neo Series',
    detail: 'Optimizacion de Smart Hub, red inestable y protocolos Tizen OS.',
  },
  {
    name: 'LG',
    mark: 'LG OLED',
    title: 'webOS Solutions',
    detail: 'Soporte para Magic Remote, ThinQ AI y reconexion rapida.',
  },
  {
    name: 'Sony',
    mark: 'SONY',
    title: 'Bravia y Google TV',
    detail: 'Sincronizacion de cuentas, Wi-Fi y estado de red avanzada.',
  },
  {
    name: 'TCL',
    mark: 'TCL',
    title: 'Roku y Android TV',
    detail: 'Guias para reinicio, actualizacion y gestion de aplicaciones.',
  },
]

const quickSteps = [
  {
    icon: Wifi,
    title: 'Verificar senal',
    description:
      'Asegurate de que la red domestica este activa y visible en 2.4 GHz o 5 GHz.',
  },
  {
    icon: Router,
    title: 'Reiniciar router',
    description:
      'Apagalo por 30 segundos para refrescar IP, DNS y la negociacion con tu TV.',
  },
  {
    icon: Settings2,
    title: 'Ajustes de TV',
    description:
      'Olvida la red y conecta otra vez para crear una sesion de red limpia.',
  },
]

const heroBullets = [
  'Diagnostico inmediato sin esperas.',
  'Flujo guiado para marcas y sistemas populares.',
  'Escala al chat cuando necesitas soporte real.',
]

const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: 0.08 + index * 0.08,
      ease: 'easeOut',
    },
  }),
}

function openChat() {
  tryOpenChat()
}

export default function AppPage() {
  useEffect(() => {
    loadVoiceflowWidget()
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#f7f9fb] text-[#191c1e]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.16),_transparent_42%)]" />
        <div className="logo-wall absolute -left-[12%] top-16 flex w-[140%] flex-col gap-7">
          {brandRows.concat(brandRows).map((row, index) => (
            <p
              key={`${row}-${index}`}
              className={`logo-wall-row ${index % 2 === 0 ? 'pl-0' : 'pl-16 md:pl-32'}`}
            >
              {row}
            </p>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
        <nav className="mr-auto flex h-16 w-full max-w-5xl items-center justify-between rounded-full bg-white/80 px-5 shadow-[0_20px_45px_rgba(0,88,190,0.06)] backdrop-blur-xl sm:px-7 lg:max-w-[58rem]">
          <a href="/" className="flex items-center gap-3">
            <span className="text-sm font-semibold tracking-tight text-slate-900">
              TV Smart Assistant
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a className="text-sm font-semibold text-[#0058be]" href="#soluciones">
              Solutions
            </a>
            <a className="text-sm text-slate-500 transition hover:text-[#0058be]" href="#marcas">
              Support
            </a>
            <a className="text-sm text-slate-500 transition hover:text-[#0058be]" href="#pasos">
              Guides
            </a>
            <a className="text-sm text-slate-500 transition hover:text-[#0058be]" href="#contacto">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openChat}
              className="hidden h-9 w-9 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition hover:text-[#0058be] sm:inline-flex"
              aria-label="Abrir chatbot"
            >
              <Bot className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={openChat}
              className="rounded-full bg-[linear-gradient(135deg,#0058be,#2170e4)] px-4 py-2 text-sm font-semibold text-white shadow-[0_16px_36px_rgba(0,88,190,0.18)] transition hover:opacity-95"
            >
              Get Started
            </button>
          </div>
        </nav>
      </header>

      <main className="relative z-10">
        <MotionSection
          id="soluciones"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-24 lg:pt-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl lg:max-w-[52rem]">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#d8e2ff] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#12428d]">
                <Cable className="h-3.5 w-3.5" />
                Digital Concierge v2.0
              </div>

              <h1 className="max-w-4xl font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.04em] text-slate-900 sm:text-6xl lg:text-[4.4rem]">
                Soluciona la conexion de tu{' '}
                <span className="text-[#3B82F6]">Smart TV</span> en segundos
              </h1>

              <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-500">
                Experimenta un soporte tecnico premium. Sin esperas y sin pasos
                confusos. El asistente te guia desde la verificacion inicial
                hasta la solucion final.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={openChat}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#0058be,#2170e4)] px-7 py-4 text-sm font-bold text-white shadow-[0_22px_45px_rgba(0,88,190,0.18)] transition hover:opacity-95"
                >
                  Iniciar diagnostico
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#pasos"
                  className="inline-flex items-center justify-center rounded-2xl bg-white px-7 py-4 text-sm font-bold text-[#0058be] shadow-[0_16px_36px_rgba(0,88,190,0.06)] transition hover:bg-slate-50"
                >
                  Ver tutoriales
                </a>
              </div>

              <div className="mt-10 grid max-w-2xl gap-3">
                {heroBullets.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 shadow-[0_16px_32px_rgba(0,88,190,0.05)] backdrop-blur"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
                    <p className="text-sm text-slate-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionSection>

        <section id="marcas" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Selecciona tu fabricante
              </h2>
              <p className="mt-4 text-base text-slate-500">
                Configuraciones optimizadas para las marcas lideres del mercado.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {brands.map((brand, index) => (
                <MotionArticle
                  key={brand.name}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={fadeInUp}
                  className="group rounded-[1.5rem] bg-white p-8 shadow-[0_20px_40px_rgba(0,88,190,0.05)] transition duration-300 hover:bg-[#fdfefe] hover:shadow-[0_28px_55px_rgba(0,88,190,0.08)]"
                >
                  <div className="flex h-full flex-col">
                    <div className="mb-8 h-10">
                      <span className="font-display text-2xl font-extrabold tracking-[-0.04em] text-slate-900">
                        {brand.mark}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{brand.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {brand.detail}
                    </p>
                    <button
                      type="button"
                      onClick={openChat}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0058be] transition group-hover:translate-x-1"
                    >
                      Configurar ahora
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </MotionArticle>
              ))}
            </div>
          </div>
        </section>

        <section id="pasos" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-white/82 px-8 py-12 shadow-[0_24px_44px_rgba(0,88,190,0.05)] backdrop-blur md:px-12 md:py-14">
            <div className="mb-14 flex flex-col gap-5 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Pasos Rapidos
                </h2>
                <p className="mt-4 text-base text-slate-500">
                  Sigue estas comprobaciones basicas antes de contactar a un agente.
                </p>
              </div>
              <div className="hidden h-px flex-1 bg-slate-200 md:block" />
              <span className="text-5xl font-extrabold tracking-[-0.06em] text-[#0058be]/12">
                01-03
              </span>
            </div>

            <div className="grid gap-10 md:grid-cols-3">
              {quickSteps.map((step) => {
                const Icon = step.icon

                return (
                  <article key={step.title} className="flex flex-col gap-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#d8e2ff] text-[#0058be]">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-500">
                        {step.description}
                      </p>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="contacto" className="px-4 pb-24 pt-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#2f80ed,#2563eb)] px-8 py-10 text-white shadow-[0_28px_70px_rgba(0,88,190,0.22)] md:px-12 md:py-14">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Aun necesitas ayuda profesional?
                </h2>
                <p className="mt-5 text-base leading-8 text-blue-100">
                  Nuestros tecnicos estan disponibles 24/7 para asistirte de forma
                  remota, con seguimiento guiado y soporte paso a paso.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <div className="flex min-h-14 flex-1 items-center rounded-2xl bg-white/10 px-5 text-sm text-blue-100 ring-1 ring-white/15">
                    Tu correo electronico
                  </div>
                  <button
                    type="button"
                    onClick={openChat}
                    className="rounded-2xl bg-white px-6 py-4 text-sm font-bold text-[#0058be] transition hover:bg-blue-50"
                  >
                    Solicitar llamada
                  </button>
                </div>
              </div>

              <div className="hidden lg:block">
                <div className="mx-auto flex h-60 w-60 items-center justify-center rounded-[2rem] bg-white/10 p-4">
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-[1.7rem] bg-white/95 p-6 text-center text-slate-900">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#d8e2ff] text-[#0058be]">
                      <MonitorSmartphone className="h-8 w-8" />
                    </div>
                    <p className="mt-5 text-lg font-bold">Asistente remoto</p>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Conexion en vivo para resolver incidencias con precision.
                    </p>
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0058be]">
                      <Globe className="h-3.5 w-3.5" />
                      24/7 Online
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 px-4 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2024 TV Smart Assistant. The Digital Concierge.</p>
          <div className="flex gap-6">
            <a className="transition hover:text-[#0058be]" href="#privacy">
              Privacy Policy
            </a>
            <a className="transition hover:text-[#0058be]" href="#terms">
              Terms of Service
            </a>
            <a className="transition hover:text-[#0058be]" href="#help">
              Help Center
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
