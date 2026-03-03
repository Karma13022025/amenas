"use client";

import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { especialidadesDb } from './data/Especialidades.js';
import styles from './page.module.css';

// Componente de estrella SVG
function Estrella({ filled = true }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? "#f59e0b" : "#e5e7eb"} xmlns="http://www.w3.org/2000/svg" style={{ display: 'inline-block', marginRight: '2px' }}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function EstrellasRating({ cantidad = 5 }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '2px', marginBottom: '18px' }}>
      {Array.from({ length: cantidad }, (_, i) => <Estrella key={i} />)}
    </div>
  );
}

// Componente FAQ
function PreguntaFAQ({ pregunta, respuesta }) {
  const [abierta, setAbierta] = useState(false);
  return (
    <div className={styles.faqItem} onClick={() => setAbierta(!abierta)}>
      <div className={styles.faqPregunta}>
        <span>{pregunta}</span>
        <span className={`${styles.faqIcono} ${abierta ? styles.faqIconoAbierto : ''}`}>+</span>
      </div>
      <div className={`${styles.faqRespuesta} ${abierta ? styles.faqRespuestaAbierta : ''}`}>
        <p>{respuesta}</p>
      </div>
    </div>
  );
}

// Componente Contador animado
function Contador({ numero, sufijo = "", label, icono }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const animado = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animado.current) {
          animado.current = true;
          let inicio = 0;
          const duracion = 2000;
          const paso = Math.ceil(numero / (duracion / 30));
          const timer = setInterval(() => {
            inicio += paso;
            if (inicio >= numero) {
              setCount(numero);
              clearInterval(timer);
            } else {
              setCount(inicio);
            }
          }, 30);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numero]);

  return (
    <div className={styles.contadorItem} ref={ref}>
      <span className={styles.contadorIcono}>{icono}</span>
      <span className={styles.contadorNumero}>{count}{sufijo}</span>
      <span className={styles.contadorLabel}>{label}</span>
    </div>
  );
}

export default function Inicio() {
  const carruselRef = useRef(null);
  const [menuAbierto, setMenuAbierto] = useState(false);

  const moverIzq = () => carruselRef.current?.scrollBy({ left: -340, behavior: 'smooth' });
  const moverDer = () => carruselRef.current?.scrollBy({ left: 340, behavior: 'smooth' });

  const mensajeWhatsApp = encodeURI("¡Hola Amena's Pastelería! Vi su página web y me gustaría pedir información. 🍰");

  // Intersection Observer para animaciones de scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const elementos = document.querySelectorAll('.animar-entrada');
    elementos.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Cerrar menú al hacer scroll
  useEffect(() => {
    const handleScroll = () => setMenuAbierto(false);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const resenasDb = [
    {
      id: 1,
      nombre: "Ana Laura T.",
      texto: "¡El pastel de mi hijo quedó increíble! No solo el diseño de Cars estaba idéntico a lo que pedí, sino que el pan de chocolate estaba súper suavecito. Súper recomendados.",
      estrellas: 5
    },
    {
      id: 2,
      nombre: "Carlos M.",
      texto: "Pedimos una caja de cupcakes personalizados para un aniversario y superaron nuestras expectativas. La presentación impecable y el betún de queso crema es el mejor que he probado.",
      estrellas: 5
    },
    {
      id: 3,
      nombre: "Valeria G.",
      texto: "Excelente servicio desde la cotización hasta la entrega. El pastel de bodas quedó hermoso, súper elegante y todos los invitados nos preguntaron de dónde era.",
      estrellas: 5
    }
  ];

  const preguntasFrecuentes = [
    {
      pregunta: "¿Con cuánta anticipación debo hacer mi pedido?",
      respuesta: "Recomendamos de 3 a 5 días de anticipación para pasteles personalizados. Para temporadas altas (Día de las Madres, Navidad, San Valentín) sugerimos al menos 1 semana."
    },
    {
      pregunta: "¿Hacen envíos a domicilio?",
      respuesta: "¡Sí! Realizamos entregas en la zona de Saltillo y área metropolitana. El costo de envío varía según la distancia. Contáctanos por WhatsApp para más detalles."
    },
    {
      pregunta: "¿Qué métodos de pago aceptan?",
      respuesta: "Aceptamos efectivo, transferencia bancaria y depósito. Para confirmar tu pedido solicitamos un anticipo del 50%."
    },
    {
      pregunta: "¿Puedo enviar una foto de inspiración para mi pastel?",
      respuesta: "¡Por supuesto! Puedes enviarnos tu imagen de referencia por WhatsApp y te daremos una cotización personalizada. Nos encanta hacer realidad tus ideas."
    },
    {
      pregunta: "¿Los pasteles contienen algún alérgeno?",
      respuesta: "Nuestros productos pueden contener gluten, huevo, lácteos y frutos secos. Si tienes alguna alergia específica, indícanoslo y buscaremos la mejor opción para ti."
    }
  ];

  return (
    <div className="pagina-publica">
      {/* --- NAVBAR CON HAMBURGUESA --- */}
      <nav className="navbar">
        <Link href="/" className="nav-logo" style={{ textDecoration: 'none' }}>
          <Image
            src="/images/Logo/Logo.png"
            alt="Logo Amena's Pastelería"
            width={40}
            height={40}
            className="logo-img"
            style={{ marginRight: '10px' }}
            priority
          />
          <span>Amena's</span>
        </Link>

        {/* Botón hamburguesa (solo móvil) */}
        <button
          className={`hamburguesa ${menuAbierto ? 'hamburguesa-activa' : ''}`}
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Abrir menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-links ${menuAbierto ? 'nav-links-abierto' : ''}`}>
          <a href="#catalogo" onClick={() => setMenuAbierto(false)}>Menú</a>
          <Link href="/galeria" onClick={() => setMenuAbierto(false)}>Galería</Link>
          <a href="#resenas" onClick={() => setMenuAbierto(false)}>Reseñas</a>
          <a href="#faq" onClick={() => setMenuAbierto(false)}>FAQ</a>
        </div>
      </nav>

      {/* --- PORTADA --- */}
      <header className={styles.heroSection}>
        <div className={styles.heroContenido}>
          <h1>Amena's Pastelería</h1>
          <p>Horneando momentos inolvidables con los mejores ingredientes.</p>
          <Link href="/cotizador" className="btn-primario">✨ Armar mi pastel</Link>
        </div>
        <div className={styles.olaDecorativa}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className={styles.rellenoOla}></path>
          </svg>
        </div>
      </header>

      {/* --- BANNER DE TEMPORADA --- */}
      <section className={styles.bannerTemporada}>
        <div className={styles.bannerContenido}>
          <span className={styles.bannerIcono}>🎂</span>
          <div>
            <p className={styles.bannerTexto}>
              <strong>¡Temporada de graduaciones y cumpleaños!</strong> — Pide con 5 días de anticipación y asegura tu fecha.
            </p>
          </div>
          <Link href="/cotizador" className={styles.bannerBtn}>Apartar fecha →</Link>
        </div>
      </section>

      {/* --- MENÚ PRINCIPAL --- */}
      <main id="catalogo" className={styles.contenedorCatalogo}>
        <h2 className="titulo-seccion">Nuestras Especialidades</h2>
        <p className={styles.subtituloSeccion}>Cada creación está hecha con ingredientes de primera calidad y mucho amor artesanal.</p>
        <div className={styles.carruselWrapper}>
          <button className={`${styles.flechaCarrusel} ${styles.izq}`} onClick={moverIzq} aria-label="Anterior">❮</button>
          <div className={styles.carruselPasteles} ref={carruselRef}>
            {especialidadesDb.map((pastel) => (
              <div key={pastel.id} className={styles.tarjetaPastel}>
                <Image
                  src={pastel.imagenUrl}
                  alt={`Pastel ${pastel.nombre}`}
                  width={320}
                  height={230}
                  className={styles.fotoPastel}
                />
                <div className={styles.infoPastel}>
                  <h3>{pastel.nombre}</h3>
                  <p className={styles.desc}>{pastel.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
          <button className={`${styles.flechaCarrusel} ${styles.der}`} onClick={moverDer} aria-label="Siguiente">❯</button>
        </div>
      </main>

      {/* --- CONTADORES DE CONFIANZA --- */}
      <section className={`${styles.seccionContadores} animar-entrada`}>
        <Contador icono="🎂" numero={200} sufijo="+" label="Pasteles entregados" />
        <Contador icono="⭐" numero={50} sufijo="+" label="Reseñas 5 estrellas" />
        <Contador icono="💜" numero={3} sufijo="" label="Años de experiencia" />
        <Contador icono="🎨" numero={100} sufijo="%" label="Diseños personalizados" />
      </section>

      {/* --- CÓMO PEDIR --- */}
      <section className={`${styles.seccionPasos} animar-entrada`}>
        <h2 className="titulo-seccion">¿Cómo hacer tu pedido?</h2>
        <div className={styles.gridPasos}>
          <div className={styles.tarjetaPaso}>
            <div className={styles.numeroPaso}>1</div>
            <div className={styles.iconoPaso}>🎂</div>
            <h3>Elige tu diseño</h3>
            <p>Revisa nuestro menú o la galería para inspirarte con tu idea.</p>
          </div>
          <div className={styles.tarjetaPaso}>
            <div className={styles.numeroPaso}>2</div>
            <div className={styles.iconoPaso}>💬</div>
            <h3>Contáctanos</h3>
            <p>
              Contáctanos por WhatsApp o arma tu pedido en nuestra <Link href="/cotizador" style={{ color: '#d81b60', fontWeight: 'bold', textDecoration: 'none' }}>sección de cotización</Link>.
            </p>
          </div>
          <div className={styles.tarjetaPaso}>
            <div className={styles.numeroPaso}>3</div>
            <div className={styles.iconoPaso}>📍</div>
            <h3>Recoge y disfruta</h3>
            <p>Pasa por tu pastel o agenda envío a domicilio. ¡Listo para sorprender!</p>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN COTIZAR (MINIMALISTA) --- */}
      <section className={`${styles.seccionCotizarMinimalista} animar-entrada`}>
        <hr className={styles.lineaDivisora} />
        <h2 className={styles.tituloMinimalistaCotizar}>¿Tienes un diseño único en mente?</h2>
        <p className={styles.textoMinimalistaCotizar}>
          Nosotros horneamos tus sueños. Personaliza el tamaño, sabor y diseño de tu pastel ideal.
        </p>
        <Link href="/cotizador" className="btn-primario" style={{ marginTop: '10px', padding: '15px 35px' }}>
          ✨ Crear pedido personalizado
        </Link>
        <hr className={styles.lineaDivisoraInferior} />
      </section>

      {/* --- TRABAJOS PERSONALIZADOS --- */}
      <section className={`${styles.seccionGaleria} animar-entrada`}>
        <h2 className="titulo-seccion">Trabajos Personalizados</h2>
        <div className={styles.gridGaleria}>
          <Image
            src="/images/Personalizados/Pastel_vaca.webp"
            alt="Pastel personalizado temático animales"
            width={400}
            height={400}
            className={styles.fotoGaleria}
          />
          <Image
            src="/images/Personalizados/CupcakesMD.webp"
            alt="Cupcakes dia de las madres"
            width={400}
            height={400}
            className={styles.fotoGaleria}
          />
          <Image
            src="/images/Personalizados/beisbol.webp"
            alt="Pastel personalizado beisbol"
            width={400}
            height={400}
            className={styles.fotoGaleria}
          />
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link href="/galeria" className="btn-primario">Ver más diseños</Link>
        </div>
      </section>

      {/* --- SECCIÓN DE RESEÑAS (SVG Stars) --- */}
      <section className={`${styles.seccionResenas} animar-entrada`} id="resenas">
        <h2 className="titulo-seccion">Lo que dicen nuestros clientes</h2>
        <div className={styles.contenedorTarjetas}>
          {resenasDb.map((resena) => (
            <div key={resena.id} className={styles.tarjetaResena}>
              <EstrellasRating cantidad={resena.estrellas} />
              <p className={styles.textoResena}>"{resena.texto}"</p>
              <p className={styles.autorResena}>— {resena.nombre}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- FAQ --- */}
      <section className={`${styles.seccionFAQ} animar-entrada`} id="faq">
        <h2 className="titulo-seccion">Preguntas Frecuentes</h2>
        <div className={styles.faqContenedor}>
          {preguntasFrecuentes.map((item, index) => (
            <PreguntaFAQ key={index} pregunta={item.pregunta} respuesta={item.respuesta} />
          ))}
        </div>
      </section>

      {/* --- SECCIÓN INSTAGRAM --- */}
      <section className={`${styles.seccionInstagram} animar-entrada`}>
        <h2 className="titulo-seccion">Síguenos en Instagram</h2>
        <p className={styles.instagramSubtitulo}>¡Mira nuestros diseños más recientes y pide el tuyo!</p>
        <a
          href="https://www.instagram.com/amenas_pasteleria"
          target="_blank"
          rel="noreferrer"
          className={styles.instagramBtn}
        >
          <span className={styles.instagramIcono}>📸</span>
          <span>@amenas_pasteleria</span>
        </a>
        <div className={styles.instagramGrid}>
          <Image src="/images/Pasteles/Pastel_corazon_rosa.webp" alt="Pastel corazón rosa" width={250} height={250} className={styles.instagramFoto} />
          <Image src="/images/Pasteles/Pastel_Golden.webp" alt="Pastel dorado elegante" width={250} height={250} className={styles.instagramFoto} />
          <Image src="/images/Pasteles/PastelHB_BobEsponja.webp" alt="Pastel Bob Esponja" width={250} height={250} className={styles.instagramFoto} />
          <Image src="/images/Pasteles/Pastel_Dancing_queen.webp" alt="Pastel Dancing Queen" width={250} height={250} className={styles.instagramFoto} />
        </div>
      </section>

      {/* --- WHATSAPP & FOOTER --- */}
      <a href={`https://wa.me/528442075351?text=${mensajeWhatsApp}`} className="whatsapp-btn" target="_blank" rel="noreferrer" aria-label="Enviar mensaje por WhatsApp">
        <span>💬 Preguntar por WhatsApp</span>
      </a>

      <footer className="footer-sencillo">
        <div className="footer-contenido">
          {/* Columna Izquierda: Logo y Redes */}
          <div className="footer-izq">
            <div className="footer-logo-container">
              <Image
                src="/images/Logo/Logo.png"
                alt="Logo Amena's Pastelería"
                width={120}
                height={80}
                className="footer-logo"
                style={{ objectFit: 'contain' }}
              />
            </div>
            <div className="redes-sociales">
              <a href="https://www.instagram.com/amenas_pasteleria" target="_blank" rel="noreferrer" className="icono-red">📸 Instagram</a>
            </div>
            <p className="copyright">© {new Date().getFullYear()} Amena's Pastelería. Todos los derechos reservados.</p>
          </div>

          {/* Columna Derecha: Horarios y contacto (reemplaza mapa) */}
          <div className="footer-der">
            <div className="info-contacto-card">
              <h4 className="info-contacto-titulo">📍 Información de contacto</h4>
              <div className="info-contacto-item">
                <span>🕐</span>
                <div>
                  <strong>Horario de atención</strong>
                  <p>Lunes a Sábado: 9:00 AM - 7:00 PM</p>
                </div>
              </div>
              <div className="info-contacto-item">
                <span>📱</span>
                <div>
                  <strong>WhatsApp</strong>
                  <p>844 207 5351</p>
                </div>
              </div>
              <div className="info-contacto-item">
                <span>📍</span>
                <div>
                  <strong>Ubicación</strong>
                  <p>Saltillo, Coahuila</p>
                </div>
              </div>
              <a
                href={`https://wa.me/528442075351?text=${mensajeWhatsApp}`}
                className="footer-whatsapp-link"
                target="_blank"
                rel="noreferrer"
              >
                💬 ¿Dudas? Escríbenos
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}