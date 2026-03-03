"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { galeriaDb } from '../data/Galeria'; // Asegúrate de que esta ruta apunte a tu nueva carpeta de datos
import styles from './page.module.css';

export default function Galeria() {
  const [filtro, setFiltro] = useState('Todos');
  const [fotoAmpliada, setFotoAmpliada] = useState(null); 
  
  useEffect(() => {
    // Next.js ya hace el scroll to top automáticamente al cambiar de ruta, 
    // pero inicializamos AOS para las animaciones.
    AOS.init({ duration: 1000, once: true });
  }, []);

  const mensajeWhatsApp = encodeURI("¡Hola Amena's Pastelería! Vi su portafolio web y me gustaría pedir información sobre un diseño. 🍰");

  const fotosFiltradas = filtro === 'Todos' 
    ? galeriaDb 
    : galeriaDb.filter(foto => foto.categoria === filtro);

  return (
    <div className="pagina-publica">
      {/* --- NAVBAR (Clases Globales) --- */}
      <nav className="navbar">
        <Link href="/" className="nav-logo" style={{ textDecoration: 'none' }}>
          <Image 
            src="/images/Logo/Logo.png" 
            alt="Logo Amena's Pastelería" 
            width={40} 
            height={40} 
            style={{ marginRight: '10px' }} 
          />
          <span>Amena's</span>
        </Link>
        <div className="nav-links">
          <Link href="/">⬅ Volver al Inicio</Link>
        </div>
      </nav>

      {/* --- SECCIÓN GALERÍA --- */}
      <header className={styles.seccionGaleria} data-aos="fade-up">
        <h1 className="titulo-seccion">Nuestro Portafolio</h1>
        <p className={styles.subtituloGaleria}>
          Explora algunos de nuestros diseños personalizados. ¡Si ves algo que te gusta, dale clic para verlo a detalle!
        </p>

        {/* --- FILTROS --- */}
        <div className={styles.filtrosGaleria}>
          <button 
            className={`${styles.btnFiltro} ${filtro === 'Todos' ? styles.activo : ''}`} 
            onClick={() => setFiltro('Todos')}
          >
            Todos
          </button>
          <button 
            className={`${styles.btnFiltro} ${filtro === 'pasteles' ? styles.activo : ''}`} 
            onClick={() => setFiltro('pasteles')}
          >
            Pasteles
          </button>
          <button 
            className={`${styles.btnFiltro} ${filtro === 'galletas' ? styles.activo : ''}`} 
            onClick={() => setFiltro('galletas')}
          >
            Galletas
          </button>
          <button 
            className={`${styles.btnFiltro} ${filtro === 'cupcakes' ? styles.activo : ''}`} 
            onClick={() => setFiltro('cupcakes')}
          >
            Cupcakes
          </button>
        </div>

        {/* --- GRID DE FOTOS --- */}
        <div className={styles.gridGaleria}>
          {fotosFiltradas.map((foto) => (
            <div 
              key={foto.id} 
              data-aos="zoom-in" 
              onClick={() => setFotoAmpliada(foto)}
              style={{ cursor: 'pointer', position: 'relative', width: '100%', aspectRatio: '1/1' }}
            >
              <Image 
                src={foto.imagenUrl} 
                alt={foto.alt} 
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className={styles.fotoGaleria} 
              />
            </div>
          ))}
        </div>
      </header>

      {/* --- BOTÓN WHATSAPP (Global) --- */}
      <a href={`https://wa.me/528442075351?text=${mensajeWhatsApp}`} className="whatsapp-btn" target="_blank" rel="noreferrer">
        <span>💬 Preguntar por WhatsApp</span>
      </a>

      {/* --- LIGHTBOX --- */}
      {fotoAmpliada && (
        <div className={styles.lightboxFondo} onClick={() => setFotoAmpliada(null)}>
          <span className={styles.lightboxCerrar}>&times;</span>
          {/* Este div evita que al dar clic en la foto se cierre el lightbox */}
          <div onClick={(e) => e.stopPropagation()} style={{ position: 'relative', width: '90%', height: '90vh' }}>
            <Image 
              src={fotoAmpliada.imagenUrl} 
              alt={fotoAmpliada.alt} 
              fill
              style={{ objectFit: 'contain' }}
              className={styles.lightboxImagenGrande} 
            />
          </div>
        </div>
      )}

      {/* --- FOOTER (Clases Globales) --- */}
      <footer className="footer-sencillo">
        <div style={{ marginBottom: '25px', display: 'flex', justifyContent: 'center' }}>
          <Image 
            src="/images/Logo/Logo.png" 
            alt="Logo Amena's Pastelería" 
            width={90} 
            height={90} 
            style={{ opacity: 0.9 }} 
          />
        </div>
        <p className="copyright">© {new Date().getFullYear()} Amena's Pastelería. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}