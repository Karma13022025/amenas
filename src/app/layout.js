import { Montserrat, Playfair_Display } from 'next/font/google';
import './globals.css';

// Configuración de fuentes para la pastelería
const montserrat = Montserrat({ 
  subsets: ['latin'], 
  variable: '--font-main',
  display: 'swap',
});

const playfair = Playfair_Display({ 
  subsets: ['latin'], 
  variable: '--font-accent',
  display: 'swap',
});

export const metadata = {
  title: "Amena's Pastelería | Saltillo",
  description: "Pasteles personalizados y repostería artesanal en Saltillo. Diseños únicos, sabores irresistibles. ¡Horneamos tus sueños!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body className={`${montserrat.variable} ${playfair.variable}`}>
        {children}
      </body>
    </html>
  );
}