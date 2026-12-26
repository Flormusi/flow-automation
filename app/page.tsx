import { ArrowRight, MessagesSquare } from "lucide-react"
import WhatsAppCTA from "@/components/whatsapp-cta"
import styles from "./home.module.css"

const whatsappUrl =
  "https://wa.me/5491178180837?text=Hola%20Flor%2C%20llegu%C3%A9%20desde%20la%20web%20y%20quiero%20la%20medici%C3%B3n%20gratis%20de%20mi%20negocio."

const services = [
  {
    number: "01",
    title: "Respuesta al instante",
    description: "Quien pregunta recibe enseguida precios, horarios y cómo reservar. Ninguna consulta queda escondida entre Instagram y WhatsApp.",
    fit: "Las consultas llegan a un solo lugar, también desde el celular o la tablet.",
  },
  {
    number: "02",
    title: "Seguimiento que no depende de vos",
    description: "Si no responde, le llega un mensaje a las 24 horas y otro a los 3 días, desde tu número. Si contesta, la secuencia se corta y sigue la conversación con vos.",
    fit: "Los mensajes los escribimos juntos, con tu forma de hablar.",
  },
  {
    number: "03",
    title: "Sabés cuántos se recuperan",
    description: "Una lista con quién consultó, en qué paso está y quién reservó. A fin de mes ves cuántas consultas se convirtieron.",
    fit: "Sin cargar nada a mano.",
  },
]

const packs = [
  {
    number: "Profesional",
    title: "Consultorios y estudios chicos",
    description: "Menos de 20 consultas por semana. Respuesta inicial, seguimiento a las 24 horas y a los 3 días, y registro mensual.",
    price: "desde $250.000",
    fit: "Mantenimiento opcional desde $40.000 por mes.",
  },
  {
    number: "Negocio",
    title: "Estudios, inmobiliarias y centros",
    description: "De 20 a 50 consultas por semana. Todo lo anterior, más registro automático de los contactos que llegan por anuncios o portales y un tercer seguimiento a los 7 días.",
    price: "desde $575.000",
    fit: "Mantenimiento opcional desde $80.000 por mes.",
  },
  {
    number: "Alto volumen",
    title: "Salones de eventos y equipos de venta",
    description: "Más de 50 consultas por semana o distintos tipos de cliente. Respuestas según fecha, paquete o tipo de consulta, y aviso solo cuando alguien quiere cerrar.",
    price: "desde $740.000",
    fit: "Mantenimiento opcional desde $99.000 por mes.",
  },
]

const faqs = [
  { title: "¿Necesito una computadora?", text: "No. Las consultas te llegan a una app y respondés desde el celular o la tablet, como hoy." },
  { title: "¿Tocás mis redes o mi contenido?", text: "No. Trabajo solo sobre los mensajes: cómo llegan, cómo se responden y cómo se les hace seguimiento." },
  { title: "¿Qué pasa cuando alguien responde?", text: "La secuencia automática se corta y la conversación sigue con vos, en el mismo chat." },
  { title: "¿Hay costos aparte?", text: "Si alguna herramienta tiene abono mensual, lo pagás directo y te lo detallo antes de arrancar. Mi trabajo se paga en dos partes: al empezar y al entregar." },
]

const process = [
  { number: "1", title: "Medición gratis", text: "Te escribo como cliente, mido cuánto tardás en responder y si hay seguimiento, y te paso el resultado por chat." },
  { number: "2", title: "Propuesta por escrito", text: "En 24 horas te mando qué armaría, cuánto tarda y cuánto cuesta. Sin llamadas. Vos decidís." },
  { number: "3", title: "Funcionando en 10 días", text: "Lo armo, lo pruebo y queda a tu nombre. Incluye 30 días de ajustes." },
]

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className="brand" href="#inicio" aria-label="Flow Automation Studio, inicio">
          <img className="brand-mark" src="/flow-automation-mark.svg" alt="" width="38" height="38" />
          <span><strong>Flow Automation</strong><small>Studio</small></span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#servicios">Qué armo</a>
          <a href="#packs">Packs</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#preguntas">Preguntas</a>
        </nav>
        <WhatsAppCTA className="button button-small" href={whatsappUrl} target="_blank" rel="noreferrer" contentName="home_header_whatsapp">
          Medición gratis <ArrowRight size={16} />
        </WhatsAppCTA>
      </header>

      <section className={styles.hero} id="inicio">
        <p className="eyebrow">Seguimiento de consultas por WhatsApp e Instagram</p>
        <h1>Te escriben, preguntan el precio<br /><span>y desaparecen.</span></h1>
        <p className={styles.heroText}>
          Armo que cada consulta de WhatsApp e Instagram tenga respuesta al instante y seguimiento hasta que reserve.
          Queda funcionando a tu nombre y vos solo contestás cuando alguien quiere avanzar.
        </p>
        <div className={styles.actions}>
          <WhatsAppCTA className="button" href={whatsappUrl} target="_blank" rel="noreferrer" contentName="home_hero_whatsapp">
            Pedí tu medición gratis por WhatsApp <ArrowRight size={18} />
          </WhatsAppCTA>
          <a className={styles.secondaryButton} href="#packs">Ver packs y precios</a>
        </div>
        <p className={styles.microcopy}>Sin llamadas · Todo por chat</p>
      </section>

      <section className={styles.pains} aria-labelledby="pains-title">
        <div className={styles.inner}>
          <h2 id="pains-title">No es que no les interesó. Nadie les volvió a escribir.</h2>
          <div className={styles.painGrid}>
            <article><h3>Mensajes escondidos</h3><p>Instagram por un lado, WhatsApp por otro. Algunas consultas quedan en solicitudes y nadie las ve.</p></article>
            <article><h3>Respuestas a la noche</h3><p>Preguntan a las 10 y les contestás a las 19. Para entonces ya le escribieron a otro.</p></article>
            <article><h3>Sin segundo mensaje</h3><p>El precio sale bien. El seguimiento depende del tiempo y las ganas de cada día.</p></article>
          </div>
        </div>
      </section>

      <section className={styles.section} id="servicios">
        <p className="eyebrow">Qué armo</p>
        <h2>Ninguna consulta sin respuesta, ninguna sin seguimiento</h2>
        <div className={styles.serviceGrid}>
          {services.map((service) => (
            <article className={styles.serviceCard} key={service.number}>
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <strong>{service.fit}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} id="packs">
        <p className="eyebrow">Packs</p>
        <h2>Precio claro desde el primer mensaje</h2>
        <div className={styles.serviceGrid}>
          {packs.map((pack) => (
            <article className={styles.serviceCard} key={pack.number}>
              <span>{pack.number}</span>
              <h3>{pack.title}</h3>
              <p>{pack.description}</p>
              <p className={styles.price}>{pack.price}</p>
              <strong>{pack.fit}</strong>
            </article>
          ))}
        </div>
        <p className={styles.packNote}>Pago único en dos partes: al empezar y al entregar. Incluye 30 días de ajustes. El precio exacto va en la propuesta.</p>
      </section>

      <section className={`${styles.section} ${styles.projectsSection}`} id="proyectos">
        <h2>Proyectos</h2>
        <div className={styles.projectGrid}>
          <article className={styles.projectCard}>
            <div className={styles.tags}><span>CRM omnicanal</span><span>Seguimiento comercial</span></div>
            <h3>Virtual Golf</h3>
            <p><strong>El problema:</strong> las consultas llegaban por WhatsApp, Instagram y Facebook, y el seguimiento dependía de revisar cada canal por separado.</p>
            <p><strong>Lo que hice:</strong> centralicé las conversaciones en una sola bandeja, con estados, responsables y un proceso claro para dar seguimiento a cada oportunidad.</p>
          </article>
          <article className={styles.projectCard}>
            <div className={styles.tags}><span>Reservas online</span><span>Agenda conectada</span></div>
            <h3>Gero Masajes</h3>
            <p><strong>El problema:</strong> coordinar disponibilidad y reservas requería responder cada consulta y controlar la agenda manualmente.</p>
            <p><strong>Lo que hice:</strong> construí un sistema de reservas conectado con la agenda, con horarios disponibles, gestión de turnos y confirmaciones.</p>
          </article>
          <article className={styles.projectCard}>
            <div className={styles.tags}><span>Gestión de turnos</span><span>Recordatorios</span></div>
            <h3>Renova Terapia Manual</h3>
            <p><strong>El problema:</strong> organizar solicitudes, disponibilidad y confirmaciones consumía tiempo fuera de cada sesión.</p>
            <p><strong>Lo que hice:</strong> desarrollé una experiencia de reserva con agenda conectada, confirmación de turnos y recordatorios para cada paciente.</p>
          </article>
          <article className={styles.projectCard}>
            <div className={styles.tags}><span>Producto propio</span><span>Full stack</span></div>
            <h3>TrainFit</h3>
            <p>Plataforma para entrenadores personales, diseñada y desarrollada de punta a punta: turnos, clientes, rutinas y pagos.</p>
            <p>Es la prueba de que no solo conecto herramientas: también construyo sistemas completos cuando hace falta.</p>
          </article>
        </div>
      </section>

      <section className={styles.section} id="como">
        <h2>Cómo trabajo</h2>
        <div className={styles.processGrid}>
          {process.map((item) => (
            <article key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className={styles.fitGrid}>
          <article><h3>Es para vos si</h3><p>Tenés un estudio, consultorio, salón, inmobiliaria o negocio que recibe consultas todos los días y no llegás a seguirlas.</p></article>
          <article><h3>Probablemente no si</h3><p>Recibís pocas consultas por mes o ya tenés a alguien que responde rápido y hace seguimiento a cada una.</p></article>
        </div>
      </section>

      <section className={styles.section} id="preguntas">
        <h2>Preguntas frecuentes</h2>
        <div className={styles.fitGrid}>
          {faqs.map((faq) => (
            <article key={faq.title}><h3>{faq.title}</h3><p>{faq.text}</p></article>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.founder}`}>
        <div className={styles.founderPhoto}>
          <img src="/flor-musitani.png" alt="Flor, desarrolladora y fundadora de Flow Automation Studio" width="300" height="300" />
        </div>
        <div className={styles.founderCopy}>
          <p className="eyebrow">Quién está detrás</p>
          <h2>Hola, soy Flor.</h2>
          <p>Soy desarrolladora full stack y fundadora de Flow Automation Studio. Antes pasé más de 10 años en selección de perfiles técnicos, entendiendo cómo trabajan los equipos por dentro.</p>
          <p>Esa mezcla es la que traigo a cada proyecto: primero entiendo el proceso y los números, después construyo la solución. Te acompaño desde el primer mensaje hasta que todo queda funcionando, sin que tengas que configurar nada.</p>
          <a className="text-link" href="https://www.linkedin.com/company/flow-automation-studio/" target="_blank" rel="noreferrer">
            Ver Flow Automation Studio en LinkedIn <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className={styles.finalCta}>
        <div>
          <h2>¿Cuántas consultas se te escapan por mes?</h2>
          <p>Escribime el nombre de tu negocio. Te escribo como cliente, mido cuánto tardás en responder y si hay seguimiento, y te paso el resultado por chat. Sin costo.</p>
        </div>
        <div className={styles.actions}>
          <WhatsAppCTA className="button button-light" href={whatsappUrl} target="_blank" rel="noreferrer" contentName="home_final_whatsapp">
            Pedí tu medición gratis <MessagesSquare size={18} />
          </WhatsAppCTA>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>Flow Automation Studio · Argentina · Latinoamérica</span>
        <a href="/politica-de-privacidad">Política de privacidad</a>
        <span>© 2026</span>
      </footer>
    </main>
  )
}
