import { FormEvent, useMemo, useState } from "react"
import {
  ArrowLeft,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CircleUserRound,
  Download,
  FileText,
  GraduationCap,
  Heart,
  Home,
  LayoutGrid,
  Lightbulb,
  LogOut,
  Mail,
  MoreHorizontal,
  Paperclip,
  Pencil,
  Phone,
  Plus,
  Printer,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  UserRound,
  X,
} from "lucide-react"

type Screen = "home" | "modules" | "cv" | "account" | "profile" | "academic" | "courses" | "experience" | "projects" | "skills"

type Entry = {
  id: number
  title: string
  subtitle: string
  dates?: string
  detail?: string
  file?: string
}

type ModuleKey = "academic" | "courses" | "experience" | "projects"

const moduleMeta = {
  academic: {
    eyebrow: "Trayectoria",
    title: "Formación académica",
    singular: "estudio",
    empty: "Agrega tu primer estudio",
    icon: GraduationCap,
    color: "blue",
    titleLabel: "Institución",
    titlePlaceholder: "Ej. Universidad Tecnológica",
    subtitleLabel: "Programa o nivel",
    subtitlePlaceholder: "Ej. Ingeniería en Software",
    detailLabel: "Notas adicionales",
  },
  courses: {
    eyebrow: "Aprendizaje continuo",
    title: "Cursos y certificaciones",
    singular: "curso",
    empty: "Agrega tu primer curso",
    icon: Award,
    color: "violet",
    titleLabel: "Curso o actividad",
    titlePlaceholder: "Ej. Diseño de interfaces",
    subtitleLabel: "Institución",
    subtitlePlaceholder: "Ej. Google Career Certificates",
    detailLabel: "Tipo de actividad",
  },
  experience: {
    eyebrow: "Experiencia",
    title: "Experiencia laboral",
    singular: "experiencia",
    empty: "Agrega tu primera experiencia",
    icon: BriefcaseBusiness,
    color: "orange",
    titleLabel: "Empresa",
    titlePlaceholder: "Ej. Estudio Norte",
    subtitleLabel: "Rol o puesto",
    subtitlePlaceholder: "Ej. Desarrolladora junior",
    detailLabel: "Responsabilidades y logros",
  },
  projects: {
    eyebrow: "Portafolio",
    title: "Proyectos y prácticas",
    singular: "proyecto",
    empty: "Agrega tu primer proyecto",
    icon: Lightbulb,
    color: "green",
    titleLabel: "Nombre del proyecto",
    titlePlaceholder: "Ej. Aplicación de inventario",
    subtitleLabel: "Asignatura o contexto",
    subtitlePlaceholder: "Ej. Desarrollo móvil",
    detailLabel: "Descripción",
  },
} as const

const initialEntries: Record<ModuleKey, Entry[]> = {
  academic: [
    {
      id: 1,
      title: "Universidad Tecnológica de Coahuila",
      subtitle: "Ing. Desarrollo de Software Multiplataforma",
      dates: "2024 — Actualidad",
      file: "constancia_estudios.pdf",
    },
  ],
  courses: [
    {
      id: 2,
      title: "Fundamentos de UX Design",
      subtitle: "Google Career Certificates",
      dates: "Enero 2026",
      detail: "Certificación",
      file: "certificado_ux.pdf",
    },
    {
      id: 3,
      title: "Congreso de Tecnologías Emergentes",
      subtitle: "UTC",
      dates: "Noviembre 2025",
      detail: "Congreso",
    },
  ],
  experience: [
    {
      id: 4,
      title: "Nova Digital",
      subtitle: "Practicante de desarrollo",
      dates: "Ago 2025 — Dic 2025",
      detail: "Colaboré en prototipos y pruebas de una aplicación interna.",
    },
  ],
  projects: [
    {
      id: 5,
      title: "Portal de evidencias",
      subtitle: "Desarrollo de aplicaciones móviles",
      dates: "Febrero 2026",
      detail:
        "Prototipo móvil para organizar experiencia, estudios y evidencias.",
      file: "prototipo_portal.pdf",
    },
  ],
}

const allSkills = [
  "Comunicación",
  "Empatía",
  "Análisis de datos",
  "Liderazgo",
  "Trabajo en equipo",
  "React",
  "Diseño UI",
  "Resolución de problemas",
]

const allInterests = [
  "Desarrollo móvil",
  "Diseño de producto",
  "Inteligencia artificial",
  "Accesibilidad",
  "Datos",
  "Ciberseguridad",
]

function StatusBar() {
  return (
    <div className="status-bar" aria-hidden="true">
      <span>9:41</span>
      <div className="dynamic-island" />
      <div className="status-icons">
        <span className="signal">▮▮▮</span>
        <span className="wifi">⌁</span>
        <span className="battery" />
      </div>
    </div>
  )
}

function Welcome({ onEnter }: { onEnter: () => void }) {
  const [mode, setMode] = useState<"login" | "register">("login")
  const [error, setError] = useState("")

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = String(data.get("email") || "")
    if (!email.includes("@")) {
      setError("Escribe un correo válido, por ejemplo nombre@correo.com.")
      return
    }
    setError("")
    onEnter()
  }

  return (
    <main className="welcome-screen">
      <div className="welcome-orb orb-one" />
      <div className="welcome-orb orb-two" />
      <div className="welcome-content">
        <div className="brand-mark">
          <GraduationCap size={48} strokeWidth={1.7} />
        </div>
        <div className="brand-lockup">
          <h1>
            Portal de <span>Evidencias</span>
          </h1>
          <p>Tu portafolio y CV digital</p>
        </div>

        <form className="auth-card" onSubmit={submit}>
          {mode === "register" && (
            <label>
              Nombre completo
              <input name="name" placeholder="Tu nombre" required />
            </label>
          )}
          <label>
            Correo electrónico
            <input
              name="email"
              type="email"
              placeholder="nombre@correo.com"
              required
            />
          </label>
          <label>
            Contraseña
            <input
              name="password"
              type="password"
              placeholder="Mínimo 8 caracteres"
              minLength={8}
              required
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="button button-dark" type="submit">
            {mode === "register" ? "Crear mi cuenta" : "Iniciar sesión"}
          </button>
        </form>

        <div className="auth-divider">
          <span />
          <b>o</b>
          <span />
        </div>
        <div className="welcome-actions">
          <button
            className="button button-light"
            onClick={() =>
              setMode((current) => (current === "login" ? "register" : "login"))
            }
          >
            <UserRound size={17} />
            {mode === "login" ? "Crear cuenta" : "Ya tengo una cuenta"}
          </button>
          <button className="button button-glass" onClick={onEnter}>
            <UserRound size={17} /> Entrar como invitado
          </button>
        </div>
      </div>
    </main>
  )
}

function Header({
  title,
  eyebrow,
  onBack,
  action,
}: {
  title: string
  eyebrow?: string
  onBack?: () => void
  action?: React.ReactNode
}) {
  return (
    <header className="page-header">
      <div>
        {onBack && (
          <button
            className="icon-button header-back"
            onClick={onBack}
            aria-label="Volver"
          >
            <ArrowLeft size={21} />
          </button>
        )}
      </div>
      <div className="header-title">
        {eyebrow && <span>{eyebrow}</span>}
        <h1>{title}</h1>
      </div>
      <div>{action}</div>
    </header>
  )
}

function BottomNav({
  current,
  go,
}: {
  current: Screen
  go: (screen: Screen) => void
}) {
  const nav = [
    { key: "home" as Screen, label: "Inicio", icon: Home },
    { key: "modules" as Screen, label: "Mis datos", icon: LayoutGrid },
    { key: "cv" as Screen, label: "Mi CV", icon: FileText },
    { key: "account" as Screen, label: "Configurar", icon: CircleUserRound },
  ]
  const active = [
    "profile",
    "academic",
    "courses",
    "experience",
    "projects",
    "skills",
  ].includes(current)
    ? "modules"
    : current
  return (
    <nav className="bottom-nav">
      {nav.map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          className={active === key ? "active" : ""}
          onClick={() => go(key)}
        >
          <Icon size={21} strokeWidth={active === key ? 2.4 : 1.8} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}

function HomeScreen({
    go,
    fotoPerfil,
  }: {
    go: (screen: Screen) => void
    fotoPerfil: string | null
  }) {
  const cards = [
    {
      screen: "profile" as Screen,
      label: "Mi perfil",
      meta: "Datos personales",
      icon: UserRound,
      tone: "ink",
    },
    {
      screen: "academic" as Screen,
      label: "Formación académica",
      meta: "1 registro",
      icon: GraduationCap,
      tone: "blue",
    },
    {
      screen: "courses" as Screen,
      label: "Formación extracurricular",
      meta: "2 registros",
      icon: Award,
      tone: "violet",
    },
    {
      screen: "experience" as Screen,
      label: "Experiencia",
      meta: "1 registro",
      icon: BriefcaseBusiness,
      tone: "orange",
    },
    {
      screen: "skills" as Screen,
      label: "Habilidades",
      meta: "4 seleccionadas",
      icon: Sparkles,
      tone: "pink",
    },
    {
      screen: "projects" as Screen,
      label: "Proyectos y prácticas",
      meta: "1 registro",
      icon: Lightbulb,
      tone: "green",
    },
  ]
  return (
    <div className="page home-page">
      <header className="home-header">
        <div>
          <p>Buenos días,</p>
          <h1>¡Hola, Bienvenid@!</h1>
        </div>
        <button
          className="avatar-button"
          onClick={() => go("profile")}
          aria-label="Abrir perfil"
          style={{
            width: "45px",
            height: "45px",
            minWidth: "45px",
            minHeight: "45px",
            borderRadius: "50%",
            overflow: "hidden",
            position: "relative",
            flexShrink: 0,
          }}
        >
          {fotoPerfil ? (
            <img
              src={fotoPerfil}
              alt="Foto de perfil"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                borderRadius: "50%",
                display: "block",
              }}
            />
          ) : (
            "DA"
          )}
        </button>
      </header>

      <button className="progress-card" onClick={() => go("modules")}>
        <div className="progress-top">
          <div>
            <span>Tu perfil</span>
            <strong>75% completo</strong>
          </div>
          <div className="progress-ring">
            <span>75</span>
          </div>
        </div>
        <div className="progress-track">
          <span />
        </div>
        <p>Agrega una evidencia a tus proyectos para mejorar tu perfil.</p>
      </button>

      <div className="section-heading home-section-heading">
        <h2>Organiza tu información</h2>
        <button onClick={() => go("modules")}>Ver todo</button>
      </div>
      <div className="module-grid">
        {cards.map(({ screen, label, meta, icon: Icon, tone }) => (
          <button
            className="module-tile"
            key={screen}
            onClick={() => go(screen)}
          >
            <span className={`module-icon ${tone}`}>
              <Icon size={22} />
            </span>
            <strong>{label}</strong>
            <small>{meta}</small>
            <ChevronRight className="tile-chevron" size={17} />
          </button>
        ))}
      </div>

      <button className="cv-banner" onClick={() => go("cv")}>
        <div className="cv-banner-icon">
          <FileText size={24} />
        </div>
        <div>
          <span>Tu CV está listo</span>
          <strong>Revísalo y compártelo</strong>
        </div>
        <ChevronRight size={20} />
      </button>

      <div className="section-heading">
        <h2>Actividad reciente</h2>
      </div>
      <div className="activity-row">
        <span className="activity-icon">
          <Paperclip size={18} />
        </span>
        <div>
          <strong>Certificado UX agregado</strong>
          <small>Hoy, 10:24</small>
        </div>
        <button aria-label="Más opciones">
          <MoreHorizontal size={20} />
        </button>
      </div>
    </div>
  )
}

function ModulesScreen({ go }: { go: (screen: Screen) => void }) {
  const rows = [
    {
      screen: "profile" as Screen,
      title: "Información personal",
      subtitle: "6 de 6 campos",
      icon: UserRound,
      tone: "ink",
    },
    {
      screen: "academic" as Screen,
      title: "Formación académica",
      subtitle: "1 registro",
      icon: GraduationCap,
      tone: "blue",
    },
    {
      screen: "courses" as Screen,
      title: "Cursos y certificaciones",
      subtitle: "2 registros",
      icon: Award,
      tone: "violet",
    },
    {
      screen: "experience" as Screen,
      title: "Experiencia laboral",
      subtitle: "1 registro",
      icon: BriefcaseBusiness,
      tone: "orange",
    },
    {
      screen: "projects" as Screen,
      title: "Proyectos y prácticas",
      subtitle: "1 registro",
      icon: Lightbulb,
      tone: "green",
    },
    {
      screen: "skills" as Screen,
      title: "Habilidades e intereses",
      subtitle: "8 seleccionados",
      icon: Sparkles,
      tone: "pink",
    },
  ]
  return (
    <div className="page">
      <Header
        title="Mis evidencias"
        eyebrow="PORTAL"
        action={
          <button className="icon-button">
            <Search size={20} />
          </button>
        }
      />
      <p className="page-intro">
        Construye tu perfil por secciones. Puedes volver y editarlo cuando
        quieras.
      </p>
      <div className="evidence-list">
        {rows.map(({ screen, title, subtitle, icon: Icon, tone }) => (
          <button
            key={screen}
            className="evidence-row"
            onClick={() => go(screen)}
          >
            <span className={`row-icon ${tone}`}>
              <Icon size={21} />
            </span>
            <span className="row-copy">
              <strong>{title}</strong>
              <small>{subtitle}</small>
            </span>
            <span className="row-check">
              <Check size={14} />
            </span>
            <ChevronRight size={18} className="row-chevron" />
          </button>
        ))}
      </div>
      <div className="privacy-note">
        <ShieldCheck size={20} />
        <p>
          <strong>Tú decides qué compartir.</strong>
          <br />
          Tus documentos se mantienen privados hasta que los incluyes en tu CV.
        </p>
      </div>
    </div>
  )
}

function ProfileScreen({
  back,
  notify,
  fotoPerfil,
  setFotoPerfil,
}: {
  back: () => void
  notify: (text: string) => void
  fotoPerfil: string | null
  setFotoPerfil: (foto: string | null) => void
}) {
  const [editing, setEditing] = useState(false)

  const [profile, setProfile] = useState({
  
    name: "Jaqueline Aparicio",
    email: "jaqueline.aparicio@correo.com",
    phone: "844 123 4567",
    curp: "AILD050612MCLPNN08",
  })
  const documents = ["Acta de nacimiento.pdf", "Identificación INE.pdf"]

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setProfile({
      name: String(data.get("name")),
      email: String(data.get("email")),
      phone: String(data.get("phone")),
      curp: String(data.get("curp")),
    })
    setEditing(false)
    notify("Tus datos se guardaron correctamente.")
  }

  return (
    <div className="page">
      <Header
        title="Información personal"
        eyebrow="PERFIL"
        onBack={back}
        action={
          <button className="icon-button" onClick={() => setEditing(!editing)}>
            <Pencil size={18} />
          </button>
        }
      />


     
    <div className="profile-hero">
      <div
        className="large-avatar"
        style={{
          width: "90px",
          height: "90px",
          minWidth: "90px",
          minHeight: "90px",
          borderRadius: "50%",
          position: "relative",
        }}
>        {fotoPerfil ? (
          <img
            src={fotoPerfil}
            alt="Foto de perfil"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
            }}
          />
        ) : (
          "DA"
        )}

        <label
          htmlFor="fotoPerfilInput"
          aria-label="Cambiar foto"
          style={{ cursor: "pointer" }}
        >
          <Pencil size={13} />
        </label>

        <input
          id="fotoPerfilInput"
          type="file"
          accept="image/png,image/jpeg"
          style={{ display: "none" }}
          onChange={(evento) => {
            const archivo = evento.target.files?.[0];

            if (archivo) {
              if (!["image/png", "image/jpeg"].includes(archivo.type)) {
                alert("Selecciona una fotografía JPG o PNG.");
                return;
              }

              const lector = new FileReader();

              lector.onload = () => {
                const imagen = lector.result as string;

                try {
                  localStorage.setItem("fotoPerfil", imagen);
                  setFotoPerfil(imagen);
                } catch {
                  alert("La fotografía es demasiado grande para guardarla.");
                }
              };

              lector.readAsDataURL(archivo);
            }
          }}
        />
      </div>




        <h2>{profile.name}</h2>
        <p>Estudiante de Desarrollo de Software</p>
      </div>
      <form className="form-stack" onSubmit={save}>
        <label>
          Nombre completo
          <input name="name" defaultValue={profile.name} disabled={!editing} />
        </label>
        <div className="input-with-icon">
          <Mail size={17} />
          <label>
            Correo electrónico
            <input
              name="email"
              type="email"
              defaultValue={profile.email}
              disabled={!editing}
            />
          </label>
        </div>
        <div className="input-with-icon">
          <Phone size={17} />
          <label>
            Teléfono
            <input
              name="phone"
              type="tel"
              defaultValue={profile.phone}
              disabled={!editing}
            />
          </label>
        </div>
        <label>
          CURP
          <input name="curp" defaultValue={profile.curp} disabled={!editing} />
        </label>
        {editing && (
          <button className="button button-primary" type="submit">
            Guardar cambios
          </button>
        )}
      </form>
      <div className="section-heading document-heading">
        <h2>Documentos de identidad</h2>
      </div>
      <div className="document-list">
        {documents.map((document) => (
          <div className="document-row" key={document}>
            <span>
              <FileText size={19} />
            </span>
            <div>
              <strong>{document}</strong>
              <small>PDF · Verificado</small>
            </div>
            <Check size={16} />
          </div>
        ))}
      </div>
      <label className="upload-button">
        <Upload size={18} /> Adjuntar documento
        <input
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={(e) =>
            e.target.files?.[0] &&
            notify(`${e.target.files[0].name} se adjuntó correctamente.`)
          }
        />
      </label>
      <p className="upload-help">PDF, JPG o PNG · Máximo 10 MB</p>
    </div>
  )
}

function EntryCard({
  entry,
  color,
  onDelete,
}: {
  entry: Entry
  color: string
  onDelete: () => void
}) {
  return (
    <article className="entry-card">
      <div className="entry-card-top">
        <span className={`entry-dot ${color}`} />
        <button aria-label="Eliminar registro" onClick={onDelete}>
          <Trash2 size={17} />
        </button>
      </div>
      <h3>{entry.title}</h3>
      <p className="entry-subtitle">{entry.subtitle}</p>
      {entry.dates && <p className="entry-date">{entry.dates}</p>}
      {entry.detail && <p className="entry-detail">{entry.detail}</p>}
      {entry.file && (
        <div className="file-pill">
          <FileText size={15} />
          <span>{entry.file}</span>
          <Check size={14} />
        </div>
      )}
    </article>
  )
}

function EntryForm({
  moduleKey,
  onClose,
  onSave,
}: {
  moduleKey: ModuleKey
  onClose: () => void
  onSave: (entry: Entry) => void
}) {
  const meta = moduleMeta[moduleKey]
  const [current, setCurrent] = useState(false)
  const [fileName, setFileName] = useState("")
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    onSave({
      id: Date.now(),
      title: String(data.get("title")),
      subtitle: String(data.get("subtitle")),
      dates: `${String(data.get("start")) || "Sin fecha"} — ${
        current ? "Actualidad" : String(data.get("end")) || "Sin fecha"
      }`,
      detail: String(data.get("detail") || ""),
      file: fileName || undefined,
    })
  }
  return (
    <div
      className="sheet-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form className="bottom-sheet" onSubmit={submit}>
        <div className="sheet-handle" />
        <div className="sheet-header">
          <div>
            <span>NUEVO REGISTRO</span>
            <h2>Agregar {meta.singular}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <label>
          {meta.titleLabel}
          <input name="title" placeholder={meta.titlePlaceholder} required />
        </label>
        <label>
          {meta.subtitleLabel}
          <input
            name="subtitle"
            placeholder={meta.subtitlePlaceholder}
            required
          />
        </label>
        <div className="form-columns">
          <label>
            Fecha de inicio
            <input name="start" type="month" required />
          </label>
          <label>
            Fecha de fin
            <input name="end" type="month" disabled={current} />
          </label>
        </div>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={current}
            onChange={(e) => setCurrent(e.target.checked)}
          />{" "}
          <span>
            <Check size={13} />
          </span>{" "}
          Actualmente
        </label>
        <label>
          {meta.detailLabel}
          <textarea
            name="detail"
            rows={3}
            placeholder="Agrega una breve descripción"
          />
        </label>
        <label className="file-drop">
          <Upload size={21} />
          <strong>{fileName || "Adjuntar evidencia"}</strong>
          <small>PDF, JPG o PNG · Máximo 10 MB</small>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
          />
        </label>
        <button className="button button-primary" type="submit">
          Guardar {meta.singular}
        </button>
      </form>
    </div>
  )
}

function ModuleScreen({
  moduleKey,
  entries,
  back,
  add,
  remove,
}: {
  moduleKey: ModuleKey
  entries: Entry[]
  back: () => void
  add: (entry: Entry) => void
  remove: (id: number) => void
}) {
  const [formOpen, setFormOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const meta = moduleMeta[moduleKey]
  const Icon = meta.icon
  return (
    <div className="page">
      <Header
        title={meta.title}
        eyebrow={meta.eyebrow}
        onBack={back}
        action={
          <button className="icon-button" onClick={() => setFormOpen(true)}>
            <Plus size={20} />
          </button>
        }
      />
      <div className={`module-summary ${meta.color}`}>
        <span>
          <Icon size={24} />
        </span>
        <div>
          <strong>{entries.length}</strong>
          <small>
            {entries.length === 1 ? "registro guardado" : "registros guardados"}
          </small>
        </div>
      </div>
      <div className="entry-list">
        {entries.map((entry) => (
          <EntryCard
            key={entry.id}
            entry={entry}
            color={meta.color}
            onDelete={() => setDeleteId(entry.id)}
          />
        ))}
      </div>
      <button className="add-outline" onClick={() => setFormOpen(true)}>
        <Plus size={18} /> Agregar {meta.singular}
      </button>
      {formOpen && (
        <EntryForm
          moduleKey={moduleKey}
          onClose={() => setFormOpen(false)}
          onSave={(entry) => {
            add(entry)
            setFormOpen(false)
          }}
        />
      )}
      {deleteId !== null && (
        <div className="sheet-backdrop alert-backdrop">
          <div className="alert-card">
            <span className="alert-icon">
              <Trash2 size={22} />
            </span>
            <h2>¿Eliminar este registro?</h2>
            <p>
              Esta acción no se puede deshacer y también quitará su evidencia
              del CV.
            </p>
            <button
              className="button danger-button"
              onClick={() => {
                remove(deleteId)
                setDeleteId(null)
              }}
            >
              Sí, eliminar
            </button>
            <button
              className="button cancel-button"
              onClick={() => setDeleteId(null)}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function SkillsScreen({
  back,
  notify,
}: {
  back: () => void
  notify: (text: string) => void
}) {
  const [skills, setSkills] = useState([
    "Comunicación",
    "Empatía",
    "React",
    "Diseño UI",
  ])
  const [interests, setInterests] = useState([
    "Desarrollo móvil",
    "Diseño de producto",
    "Accesibilidad",
  ])
  function toggle(
    value: string,
    list: string[],
    setter: (value: string[]) => void,
  ) {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value],
    )
  }
  return (
    <div className="page">
      <Header
        title="Habilidades e intereses"
        eyebrow="TU PERFIL"
        onBack={back}
      />
      <p className="page-intro">
        Selecciona todas las opciones que te representen. Puedes cambiarlas
        después.
      </p>
      <section className="chip-section">
        <div className="chip-title">
          <span className="row-icon pink">
            <Sparkles size={19} />
          </span>
          <div>
            <h2>Habilidades</h2>
            <p>{skills.length} seleccionadas</p>
          </div>
        </div>
        <div className="chip-grid">
          {allSkills.map((skill) => (
            <button
              key={skill}
              className={skills.includes(skill) ? "chip selected" : "chip"}
              onClick={() => toggle(skill, skills, setSkills)}
            >
              {skills.includes(skill) && <Check size={14} />}
              {skill}
            </button>
          ))}
        </div>
      </section>
      <section className="chip-section">
        <div className="chip-title">
          <span className="row-icon blue">
            <Heart size={19} />
          </span>
          <div>
            <h2>Intereses</h2>
            <p>{interests.length} seleccionados</p>
          </div>
        </div>
        <div className="chip-grid">
          {allInterests.map((interest) => (
            <button
              key={interest}
              className={
                interests.includes(interest) ? "chip selected" : "chip"
              }
              onClick={() => toggle(interest, interests, setInterests)}
            >
              {interests.includes(interest) && <Check size={14} />}
              {interest}
            </button>
          ))}
        </div>
      </section>
      <button
        className="button button-primary sticky-save"
        onClick={() => notify("Habilidades e intereses actualizados.")}
      >
        Guardar selección
      </button>
    </div>
  )
}

function CvScreen({ go, fotoPerfil }: { go: (screen: Screen) => void;
  fotoPerfil: string | null;
}) {
  
  const [sections, setSections] = useState({
    education: true,
    courses: true,
    experience: true,
    projects: true,
    skills: true,
  })
  const [preview, setPreview] = useState(false)
  const toggle = (key: keyof typeof sections) =>
    setSections({ ...sections, [key]: !sections[key] })
  return (
    <div className="page cv-page">
      <Header
        title="Mi currículum"
        eyebrow="VISTA PREVIA"
        action={
          <button className="icon-button" onClick={() => window.print()}>
            <Download size={19} />
          </button>
        }
      />
      <div className="cv-preview-wrap">
        <div className="cv-paper">
          <div className="cv-paper-head">
            <div>
              <h2>Jaqueline Aparicio</h2>
              <p>Desarrolladora de software</p>
            </div>
            <div
              className="cv-avatar"
              style={{
                width: "55px",
                height: "55px",
                minWidth: "55px",
                minHeight: "55px",
                borderRadius: "50%",
                overflow: "hidden",
                position: "relative",
                flexShrink: 0,
              }}
            >
              {fotoPerfil ? (
                <img
                  src={fotoPerfil}
                  alt="Foto de perfil"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    borderRadius: "50%",
                    display: "block",
                  }}
                />
              ) : (
                "DA"
              )}
            </div>


          </div>
          <div className="cv-contact">
            diana.aparicio@correo.com · 844 123 4567
          </div>
          <div className="cv-line" />
          {sections.experience && (
            <CvBlock
              title="Experiencia"
              heading="Practicante de desarrollo"
              copy="Nova Digital · Ago 2025 — Dic 2025"
            />
          )}
          {sections.education && (
            <CvBlock
              title="Educación"
              heading="Ing. Desarrollo de Software"
              copy="Universidad Tecnológica de Coahuila"
            />
          )}
          {sections.projects && (
            <CvBlock
              title="Proyectos"
              heading="Portal de evidencias"
              copy="Prototipo móvil para organizar trayectoria y documentos."
            />
          )}
          {sections.skills && (
            <div className="cv-tags">
              <span>React</span>
              <span>Diseño UI</span>
              <span>Comunicación</span>
            </div>
          )}
        </div>
        <button className="expand-preview" onClick={() => setPreview(true)}>
          Ver en pantalla completa
        </button>
      </div>
      <div className="cv-options">
        <div className="section-heading">
          <h2>Secciones incluidas</h2>
          <button onClick={() => go("modules")}>Editar datos</button>
        </div>
        {[
          ["education", "Formación académica"],
          ["courses", "Cursos y certificaciones"],
          ["experience", "Experiencia laboral"],
          ["projects", "Proyectos"],
          ["skills", "Habilidades"],
        ].map(([key, label]) => (
          <label className="switch-row" key={key}>
            <span>{label}</span>
            <input
              type="checkbox"
              checked={sections[(key as keyof typeof sections)]}
              onChange={() => toggle(key as keyof typeof sections)}
            />
            <i />
          </label>
        ))}
      </div>
      <button
        className="button button-primary cv-download"
        onClick={() => window.print()}
      >
        <Printer size={18} /> Generar CV en PDF
      </button>
      {preview && (
        <div className="full-preview">
          <button onClick={() => setPreview(false)}>
            <X size={20} />
          </button>
          <div className="cv-paper expanded">
            <div className="cv-paper-head">
              <div>
                <h2>Diana Aparicio</h2>
                <p>Desarrolladora de software</p>
              </div>
              <div className="cv-avatar" style={{ overflow: "hidden" }}>
                {fotoPerfil ? (
                  <img
                    src={fotoPerfil}
                    alt="Foto de perfil"
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      objectFit: "cover",
                      objectPosition: "center",
                      display: "block",
                    }}
                  />
                ) : (
                  "DA"
                )}
              </div>
            </div>
            <div className="cv-contact">
              diana.aparicio@correo.com · 844 123 4567
            </div>
            <div className="cv-line" />
            <CvBlock
              title="Experiencia"
              heading="Practicante de desarrollo"
              copy="Nova Digital · Ago 2025 — Dic 2025"
            />
            <CvBlock
              title="Educación"
              heading="Ing. Desarrollo de Software"
              copy="Universidad Tecnológica de Coahuila"
            />
            <CvBlock
              title="Proyectos"
              heading="Portal de evidencias"
              copy="Prototipo móvil para organizar trayectoria y documentos."
            />
          </div>
        </div>
      )}
    </div>
  )
}

function CvBlock({
  title,
  heading,
  copy,
}: {
  title: string
  heading: string
  copy: string
}) {
  return (
    <div className="cv-block">
      <h3>{title}</h3>
      <strong>{heading}</strong>
      <p>{copy}</p>
    </div>
  )
}

function AccountScreen({
  logout,
  go,
  fotoPerfil,
}: {
  logout: () => void
  go: (screen: Screen) => void
  fotoPerfil: string | null
}) {
  return (
    <div className="page account-page">
      <Header
        title="Cuenta"
        eyebrow="CONFIGURACIÓN"
        action={
          <button className="icon-button">
            <Settings size={19} />
          </button>
        }
      />
      <button className="account-profile" onClick={() => go("profile")}>

        <span
          className="large-avatar small"
          style={{
            width: "50px",
            height: "50px",
            minWidth: "50px",
            minHeight: "50px",
            borderRadius: "50%",
            overflow: "hidden",
            position: "relative",
            flexShrink: 0,
          }}
        >
          {fotoPerfil ? (
            <img
              src={fotoPerfil}
              alt="Foto de perfil"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                borderRadius: "50%",
                display: "block",
              }}
            />
          ) : (
            "DA"
          )}
        </span>
        <span>
          <strong>Jaqueline Aparicio</strong>
          <small>jaqueline.aparicio@correo.com</small>
        </span>
        <ChevronRight size={18} />
      </button>
      <div className="settings-group">
        <h2>Preferencias</h2>
        <button>
          <ShieldCheck size={19} />
          <span>
            <strong>Privacidad y seguridad</strong>
            <small>Documentos y visibilidad</small>
          </span>
          <ChevronRight size={17} />
        </button>
        <button>
          <FileText size={19} />
          <span>
            <strong>Mis documentos</strong>
            <small>6 archivos adjuntos</small>
          </span>
          <ChevronRight size={17} />
        </button>
        <button>
          <Mail size={19} />
          <span>
            <strong>Notificaciones</strong>
            <small>Recordatorios de perfil</small>
          </span>
          <ChevronRight size={17} />
        </button>
      </div>
      <div className="settings-group">
        <h2>Ayuda</h2>
        <button>
          <BookOpen size={19} />
          <span>
            <strong>Guía de uso</strong>
            <small>Aprende a completar tu perfil</small>
          </span>
          <ChevronRight size={17} />
        </button>
      </div>
      <button className="logout-button" onClick={logout}>
        <LogOut size={18} /> Cerrar sesión
      </button>
      <p className="version">Evidenza · Versión 1.0</p>
    </div>
  )
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(false)
  const [screen, setScreen] = useState<Screen>("home")
  const [entries, setEntries] = useState(initialEntries)
  const [toast, setToast] = useState("")

  // Fotografía compartida entre todas las pantallas
  const [fotoPerfil, setFotoPerfil] = useState<string | null>(
    () => localStorage.getItem("fotoPerfil")
  );

  const topLevel = ["home", "modules", "cv", "account"].includes(screen)

  const activeEntries = useMemo(() => {
    if (screen in moduleMeta) return entries[(screen as ModuleKey)]
    return []
  }, [screen, entries])

  function notify(text: string) {
    setToast(text)
    window.setTimeout(() => setToast(""), 2800)
  }

  function addEntry(key: ModuleKey, entry: Entry) {
    setEntries((current) => ({ ...current, [key]: [entry, ...current[key]] }))
    notify("El registro se guardó correctamente.")
  }

  function removeEntry(key: ModuleKey, id: number) {
    setEntries((current) => ({
      ...current,
      [key]: current[key].filter((entry) => entry.id !== id),
    }))
    notify("El registro se eliminó.")
  }

  if (!authenticated) {
    return (
      <div className="app-shell">
        <div className="phone">
          <StatusBar />
          <Welcome onEnter={() => setAuthenticated(true)} />
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <div className="phone">
        <StatusBar />
        <div className="screen-content">

          {screen === "home" && (
            <HomeScreen
              go={setScreen}
              fotoPerfil={fotoPerfil}
            />
          )}
          {screen === "modules" && <ModulesScreen go={setScreen} />}
          {screen === "profile" && (
            <ProfileScreen 
              back={() => setScreen("modules")} 
              notify={notify} 
              fotoPerfil={fotoPerfil} 
              setFotoPerfil={setFotoPerfil} 
            />
          )}
          {(screen === "academic" ||
            screen === "courses" ||
            screen === "experience" ||
            screen === "projects") && (
            <ModuleScreen
              moduleKey={screen}
              entries={activeEntries}
              back={() => setScreen("modules")}
              add={(entry) => addEntry(screen, entry)}
              remove={(id) => removeEntry(screen, id)}
            />
          )}
          {screen === "skills" && (
            <SkillsScreen back={() => setScreen("modules")} notify={notify} />
          )}
          {screen === "cv" && (
            <CvScreen
              go={setScreen}
              fotoPerfil={fotoPerfil}
            />
          )}

          {screen === "account" && (
            <AccountScreen
              go={setScreen}
              fotoPerfil={fotoPerfil}
              logout={() => {
                setAuthenticated(false)
                setScreen("home")
              }}
            />
          )}
        </div>
        {topLevel && <BottomNav current={screen} go={setScreen} />}
        {toast && (
          <div className="toast">
            <span>
              <Check size={15} />
            </span>
            {toast}
          </div>
        )}
      </div>
    </div>
  )
}
