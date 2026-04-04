import { useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Cable,
  ChevronRight,
  MonitorSmartphone,
  Router,
  Settings2,
  Wifi,
} from 'lucide-react'

const MotionArticle = motion.article

const VOICEFLOW_SCRIPT_ID = 'voiceflow-chat-widget'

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
    window.setTimeout(() => {
      vfWindow.voiceflow?.chat?.open()
    }, 300)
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

const brands = [
  {
    name: 'Samsung',
    mark: 'SAMSUNG',
    detail: 'Guia conexiones Wi-Fi, Smart Hub y emparejamiento remoto.',
  },
  {
    name: 'LG',
    mark: 'LG',
    detail: 'Soporte para webOS, red inestable y ajustes inteligentes.',
  },
  {
    name: 'Sony',
    mark: 'SONY',
    detail: 'Diagnostico rapido para Google TV, HDMI y actualizaciones.',
  },
  {
    name: 'TCL',
    mark: 'TCL',
    detail: 'Pasos guiados para Roku TV, Android TV y reconexion de red.',
  },
]

const quickSteps = [
  {
    icon: Wifi,
    title: 'Verifica la red Wi-Fi',
    description:
      'Confirma que la TV detecta la red correcta y que la intensidad es estable.',
  },
  {
    icon: Router,
    title: 'Reinicia tu router',
    description:
      'Apaga por 20 segundos, enciende de nuevo y espera a que vuelva la señal.',
  },
  {
    icon: Settings2,
    title: 'Abre configuracion',
    description:
      'Entra en red, restablece la conexion y deja listo el equipo para el chat.',
  },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: 0.1 + index * 0.08,
      ease: 'easeOut',
    },
  }),
}

function App() {
  useEffect(() => {
    loadVoiceflowWidget()
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.10),_transparent_58%)]" />

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-28 pt-6 lg:px-12">
        <nav className="flex items-center justify-between py-4">
          <a href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3B82F6] text-white shadow-[0_20px_45px_-20px_rgba(59,130,246,0.75)]">
              <MonitorSmartphone className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-lg font-semibold tracking-tight text-slate-950">
                TV Smart Assistant
              </p>
              <p className="text-sm text-slate-500">Soporte tecnico guiado</p>
            </div>
          </a>

          <div className="hidden items-center gap-3 md:flex">
            <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
              Disponible 24/7
            </span>
            <a
              href="javascript:void(0)"
              onClick={() => window.voiceflow?.chat?.open()}
              className="rounded-full bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white shadow-[0_18px_35px_-18px_rgba(59,130,246,0.85)] transition hover:bg-blue-600"
            >
              Abrir asistente
            </a>
          </div>
        </nav>

        <main className="flex-1">
          <section className="grid gap-16 pb-18 pt-14 lg:grid-cols-[minmax(0,1.1fr)_24rem] lg:items-center lg:pb-24 lg:pt-20">
            <div className="max-w-3xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-[#3B82F6] shadow-sm">
                <Cable className="h-4 w-4" />
                Asistencia enterprise para problemas de conectividad
              </div>

              <h1 className="font-display max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-7xl">
                Soluciona la conexion de tu Smart TV en segundos
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                Diagnostica fallos de Wi-Fi, router y configuracion con una
                experiencia clara, guiada y pensada para soporte tecnico
                moderno. Encuentra el siguiente paso antes de abrir el chat.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#marcas"
                  className="inline-flex items-center justify-center rounded-full bg-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_24px_50px_-24px_rgba(59,130,246,0.9)] transition hover:bg-blue-600"
                >
                  Ver marcas compatibles
                </a>
                <a
                  href="#pasos"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-[#3B82F6]"
                >
                  Revisar pasos rapidos
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </section>

          <section
            id="marcas"
            className="rounded-[2rem] border border-slate-200/70 bg-white px-6 py-10 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.25)] sm:px-8 lg:px-10"
          >
            <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Marcas compatibles
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                  Soporte rapido para los ecosistemas mas usados
                </h2>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
                Selecciona tu marca y prepara el contexto correcto antes de
                hablar con el asistente.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {brands.map((brand, index) => (
                <MotionArticle
                  key={brand.name}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.35 }}
                  variants={fadeInUp}
                  className="group rounded-[1.75rem] border-4 border-transparent bg-white p-6 shadow-md transition duration-300 hover:border-[#3B82F6]"
                >
                  <div className="flex h-full flex-col justify-between gap-10">
                    <div className="space-y-4">
                      <div className="inline-flex rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                        <span className="font-display text-2xl font-semibold tracking-[0.18em] text-slate-950">
                          {brand.mark}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                          {brand.name}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-slate-600">
                          {brand.detail}
                        </p>
                      </div>
                    </div>

                    <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B82F6] transition group-hover:translate-x-1">
                      Ver ayuda guiada
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </MotionArticle>
              ))}
            </div>
          </section>

          <section
            id="pasos"
            className="grid gap-8 px-1 pb-8 pt-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start"
          >
            <div className="max-w-xl pt-4">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                Pasos rapidos
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Una guia visual antes de iniciar el chat
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                Sigue esta secuencia corta para descartar los errores mas
                comunes. El asistente puede continuar exactamente desde el punto
                en que te quedes.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {quickSteps.map((step) => {
                const Icon = step.icon

                return (
                  <article
                    key={step.title}
                    className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#3B82F6]">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-950">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {step.description}
                    </p>
                  </article>
                )
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
