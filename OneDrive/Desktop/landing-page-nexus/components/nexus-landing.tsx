import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Command,
  FileText,
  FolderKanban,
  Layers3,
  LockKeyhole,
  MessageSquareText,
  Radio,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Wifi,
} from 'lucide-react'

const images = {
  projects:
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-eUKBfQD3k1njxjcRcbbnF7MFCxHFTb.png',
  board:
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-kUerRCPoZuIoA3SAn7TbtW8fOZOHCz.png',
  editor:
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-JzhVN1aixUoUowxQFoWR5sxviqC8dK.png',
  assistant:
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fyDMXhL5ui5nfOd95fJ5thyOeaJSxs.png',
  notifications:
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FaqlMFzbdFAXOncQYyIPoCoGwjhgD9.png',
  settings:
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-DzFn6vs3XZuc3Pv550rjXdXoKcTugu.png',
  team:
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-gEJBx9Ydy4EmVAMA1g1CL2vonLCLzr.png',
  sidebar:
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6TFI678dHJr4Quwg3xkiFr3Acggip6.png',
}

function Wordmark() {
  return (
    <a className="wordmark" href="#inicio" aria-label="Nexus, inicio">
      <img src="/nexus-logo.png" alt="" />
    </a>
  )
}

function AppWindow({
  src,
  alt,
  className = '',
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <div className={`app-window ${className}`}>
      <div className="window-chrome">
        <div className="window-dots"><i /><i /><i /></div>
        <span className="window-label"><LockKeyhole size={11} /> vista previa del producto</span>
        <div className="window-actions"><span /><span /><span /></div>
      </div>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
}

const features = [
  {
    icon: FolderKanban,
    eyebrow: '01 / ORGANIZA',
    title: 'Del proyecto a la próxima tarea.',
    copy: 'Crea proyectos, ordénalos por secciones y convierte ideas sueltas en un plan de trabajo claro. Cada tarea puede tener prioridad, responsable y fecha de entrega.',
    image: images.board,
    alt: 'Vista de Nexus con proyectos organizados en secciones',
    className: 'feature-board',
    chips: ['Proyectos', 'Secciones', 'Prioridades'],
  },
  {
    icon: FileText,
    eyebrow: '02 / CREA',
    title: 'Un espacio para pensar y hacer.',
    copy: 'Documenta cada proyecto en un editor enriquecido. Da formato a tus ideas, organiza el contenido y mantén el contexto cerca de las tareas que lo ponen en marcha.',
    image: images.editor,
    alt: 'Editor de documentos de Nexus con controles de formato',
    className: 'feature-editor',
    chips: ['Editor enriquecido', 'Formato', 'Contexto'],
  },
  {
    icon: UsersRound,
    eyebrow: '03 / COLABORA',
    title: 'El equipo, en la misma página.',
    copy: 'Comparte el espacio de trabajo y sigue los cambios del proyecto. Conversaciones, actividad y reportes ayudan a que todos sepan qué sigue y quién lo está impulsando.',
    image: images.team,
    alt: 'Espacios de trabajo y equipo de desarrollo en Nexus',
    className: 'feature-team',
    chips: ['Espacios de trabajo', 'Actividad', 'Reportes'],
  },
  {
    icon: Sparkles,
    eyebrow: '04 / POTENCIA',
    title: 'Una IA que te ayuda a avanzar.',
    copy: 'Pide ayuda para revisar la gramática, mejorar la escritura, resumir contenido, explorar ideas o encontrar una estructura. Tú tienes la última palabra.',
    image: images.assistant,
    alt: 'Asistente de IA de Nexus junto al espacio de trabajo',
    className: 'feature-ai',
    chips: ['Revisión', 'Resúmenes', 'Ideas'],
  },
]

const technicalItems = [
  { icon: Radio, title: 'Sincronización en tiempo real', copy: 'Firestore para perfiles, secciones y proyectos, con sincronización automática.' },
  { icon: ShieldCheck, title: 'Datos separados por usuario', copy: 'Reglas de Firestore por UID y autenticación para las operaciones.' },
  { icon: Wifi, title: 'Preparado para modo offline', copy: 'Persistencia local con IndexedDB para continuar incluso sin conexión.' },
  { icon: Layers3, title: 'Datos bajo tu control', copy: 'Exportación e importación de copias de seguridad en formato JSON.' },
  { icon: Command, title: 'Interfaz responsive', copy: 'Una experiencia diseñada para adaptarse a diferentes tamaños de pantalla.' },
  { icon: Sparkles, title: 'Control de voz preparado', copy: 'La base técnica contempla escucha, estados visuales y limpieza de recursos.' },
]

export function NexusLanding() {
  return (
    <main id="inicio" className="nexus-site">
      <header className="site-header">
        <div className="header-inner">
          <Wordmark />
          <nav className="main-nav" aria-label="Navegación principal">
            <a href="#producto">Producto</a>
            <a href="#funciones">Funciones</a>
            <a href="#tecnologia">Tecnología</a>
          </nav>
          <a className="header-status" href="#estado"><span className="status-pulse" /> En desarrollo</a>
        </div>
      </header>

      <section className="hero section-wrap" id="producto">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> EL TRABAJO, CONECTADO</div>
          <h1>Todo tu trabajo.<br /><span>En movimiento.</span></h1>
          <p className="hero-description">Proyectos, tareas y equipo en un solo lugar. Nexus convierte lo que tienes que hacer en un camino claro para llegar más lejos.</p>
          <div className="hero-actions">
            <a href="#funciones" className="button-primary">Explorar Nexus <ArrowRight size={16} /></a>
            <a href="#estado" className="button-text">Conocer el estado <ArrowDown size={14} /></a>
          </div>
          <div className="hero-note"><span className="note-dot" /> Nexus todavía está en desarrollo. Aún no está disponible para descargar.</div>
          <div className="hero-meta"><span>UNA NUEVA FORMA DE TRABAJAR</span><span className="meta-divider" /><span>PROYECTOS · TAREAS · EQUIPO</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <div className="hero-image-wrap"><AppWindow src={images.projects} alt="Pantalla principal de Nexus con proyectos y navegación" className="hero-window" /></div>
          <div className="floating-card task-float"><div className="float-icon"><Check size={14} /></div><div><span className="float-kicker">ENFOQUE DE HOY</span><strong>Una cosa a la vez.</strong></div><span className="float-check"><Check size={12} /></span></div>
          <div className="floating-card collab-float"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span></div><div><strong>Equipo en sintonía</strong><small>Los cambios, al momento</small></div><span className="live-dot" /></div>
          <div className="visual-caption"><span>FIG. 01</span><span>Tu espacio de trabajo</span></div>
        </div>
        <a className="scroll-cue" href="#funciones" aria-label="Desplazarse a las funciones"><span /> DESLIZA PARA EXPLORAR</a>
      </section>

      <section className="manifesto section-wrap" aria-label="Presentación de Nexus">
        <div className="manifesto-label"><span className="mini-mark">N</span> MENOS FRICCIÓN. MÁS AVANCE.</div>
        <p>El trabajo no debería estar <span>repartido en mil lugares.</span> Nexus reúne las piezas para que puedas enfocarte en lo que realmente importa.</p>
        <div className="manifesto-aside"><span className="aside-rule" />Pensado para el trabajo<br />que se hace en equipo.</div>
      </section>

      <section className="features-section section-wrap" id="funciones">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> EL ESPACIO NEXUS</div><h2>De la idea al<br /><span>hecho.</span></h2></div>
          <p>Una vista para planificar. Un espacio para crear. Un equipo que avanza con contexto.</p>
        </div>
        <div className="feature-list">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <article className={`feature-row ${index % 2 ? 'feature-reverse' : ''}`} key={feature.eyebrow}>
                <div className="feature-copy"><div className="eyebrow"><span className="eyebrow-line" />{feature.eyebrow}</div><h3>{feature.title}</h3><p>{feature.copy}</p><div className="feature-chips">{feature.chips.map((chip) => <span key={chip}>{chip}</span>)}</div><a className="feature-link" href="#estado">Así funciona <ArrowUpRight size={14} /></a></div>
                <div className={`feature-visual ${feature.className}`}><div className="feature-frame">{feature.className === 'feature-ai' ? <><img className="assistant-workspace" src={images.editor} alt="Espacio de documentos de Nexus" loading="lazy" /><div className="assistant-overlay"><img src={feature.image} alt={feature.alt} loading="lazy" /></div></> : <img src={feature.image} alt={feature.alt} loading="lazy" />}</div><span className="frame-index">NEXUS / {String(index + 1).padStart(2, '0')}</span></div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="more-grid section-wrap">
        <div className="more-intro"><div className="eyebrow"><span className="eyebrow-line" /> Y TODO ENCAJA</div><h2>El contexto<br />también cuenta.</h2><p>Pequeñas señales que te ayudan a cuidar el ritmo y mantener el trabajo en curso.</p></div>
        <article className="more-card notification-card"><div className="more-card-top"><span className="line-icon"><Bell size={17} /></span><span className="card-index">01 — A TIEMPO</span></div><h3>Prioridades que<br />no se pierden.</h3><p>Recordatorios y notificaciones te ayudan a ver lo urgente y llegar a cada fecha con tiempo.</p><div className="notification-preview"><img src={images.notifications} alt="Bandeja de notificaciones y recordatorio de entrega en Nexus" loading="lazy" /></div></article>
        <article className="more-card settings-card"><div className="more-card-top"><span className="line-icon"><CalendarDays size={17} /></span><span className="card-index">02 — A TU MANERA</span></div><h3>Un espacio que<br />se adapta a ti.</h3><p>Preferencias, perfil, notificaciones y accesibilidad, reunidos en una configuración clara.</p><div className="settings-preview"><img src={images.settings} alt="Panel de ajustes de Nexus con perfil, notificaciones y accesibilidad" loading="lazy" /></div></article>
        <div className="quote-card"><MessageSquareText size={18} /><p>Menos perseguir el trabajo.<br /><span>Más hacerlo avanzar.</span></p><span className="quote-signature">NEXUS / WORKSPACE</span></div>
      </section>

      <section className="technology section-wrap" id="tecnologia">
        <div className="tech-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> BAJO EL CAPÓ</div><h2>Hecho para seguir<br />el ritmo del trabajo.</h2></div><p>La documentación técnica compartida describe estas bases para Nexus. El producto sigue en desarrollo y sus capacidades pueden evolucionar.</p></div>
        <div className="tech-grid">{technicalItems.map((item) => { const Icon = item.icon; return <article className="tech-item" key={item.title}><Icon size={17} strokeWidth={1.5} /><h3>{item.title}</h3><p>{item.copy}</p><span className="tech-arrow"><ChevronRight size={14} /></span></article> })}</div>
        <div className="tech-footnote"><BookOpen size={14} /><span>Funciones técnicas descritas en las notas del proyecto. La disponibilidad final puede cambiar antes del lanzamiento.</span></div>
      </section>

      <section className="status-section section-wrap" id="estado">
        <div className="status-panel"><div className="status-grid-mark" /><div className="status-content"><div className="eyebrow"><span className="status-pulse" /> ESTADO DEL PROYECTO</div><h2>Nexus está<br /><span>tomando forma.</span></h2><p>Estamos trabajando en la experiencia. Todavía no hay una versión pública disponible para descargar; compartiremos novedades cuando haya información confirmada.</p><div className="status-badge"><span className="status-pulse" /> En desarrollo <span className="badge-divider" /> Descarga no disponible</div></div><div className="status-side"><div className="nexus-glyph">N</div><span>PROYECTO NEXUS</span><span>VERSIÓN EN DESARROLLO</span><a href="#inicio">Volver al inicio <ArrowUpRight size={14} /></a></div></div>
      </section>

      <footer className="site-footer section-wrap"><Wordmark /><p>Organiza el trabajo. Despeja el camino.</p><a href="#inicio">Volver arriba <ArrowUpRight size={13} /></a><span className="footer-copy">© 2026 NEXUS · PROYECTO EN DESARROLLO</span></footer>
    </main>
  )
}
