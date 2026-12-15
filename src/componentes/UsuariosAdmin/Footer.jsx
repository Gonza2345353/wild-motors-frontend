import '../../styles/Footer.css'
import { Link } from 'wouter'
import { FaFacebook, FaInstagram, FaGithub } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__columnas">

        <nav className="footer__columna" aria-label="Wild Motors">
          <h3 className="footer__titulo">Wild Motors</h3>

          <ul>
            {/* Los enlaces con # llevan a una sección del Home (usan <a>, no <Link>) */}
            <li><a href="/Quienes_somos">Quienes somos y que hacemos</a></li>
            <li><a href="/financiacion">Propuesta</a></li>
            <li><Link href="/Consultas">Atención por correo</Link></li>
            <li><Link href="/Modelos">Ver catálogo</Link></li>
          </ul>
        </nav>

        <nav className="footer__columna" aria-label="Categorías">
          <h3 className="footer__titulo">Categorías</h3>

          <ul>
            <li><Link href="/Modelos">Eléctricos</Link></li>
            <li><Link href="/Modelos">SUV de alta gama</Link></li>
            <li><Link href="/Modelos">Naftenos</Link></li>
            <li><Link href="/Tendencias">Modelos destacados</Link></li>
          </ul>
        </nav>

        <nav className="footer__columna" aria-label="Políticas y ayuda">
          <h3 className="footer__titulo">Políticas y ayuda</h3>

          <ul>
            {/* Estas páginas todavía no existen: quedan con # hasta crearlas */}
            <li><a href="#">Políticas de privacidad</a></li>
            <li><a href="#">Términos y condiciones</a></li>
            <li><a href="#">Preguntas frecuentes</a></li>
            <li><Link href="/Consultas">Consulta por ayuda</Link></li>
          </ul>
        </nav>

        <div className="footer__columna footer__columna--redes">
          <h3 className="footer__titulo">Seguinos</h3>

          <ul className="footer__redes">
            <li>
              <a href="#" aria-label="Facebook">
                <FaFacebook style={{ width: '30px', height: '30px' }} />
              </a>
            </li>

            <li>
              <a href="#" aria-label="Instagram">
                <FaInstagram style={{ width: '30px', height: '30px' }} />
              </a>
            </li>

            <li>
              <a href="#" aria-label="GitHub">
                <FaGithub style={{ width: '30px', height: '30px' }} />
              </a>
            </li>
          </ul>
        </div>

      </div>

      <p className="footer__legal">
        Todos los derechos reservados - Wild Motors 2026 -
        Programación 7°1 - Gonzalo German Oliva
      </p>
    </footer>
  )
}