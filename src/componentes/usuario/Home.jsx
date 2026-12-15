import Tarjetas from '../UsuariosAdmin/Tarjetas'
import Lambo from '../../imagenes/complementarias/lamborghini home.png'
import tasa0 from '../../imagenes/complementarias/pagatuautoencuotas.png'
import elecvs from '../../imagenes/complementarias/combustiblevselectricos.png'
import '../../styles/Home.css'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'wouter'

function IconoFlechaDerecha({ tamano = 26 }) {
  return (
    <svg width={tamano} height={tamano} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  )
}

export default function Home() {
  const [vehiculos, setVehiculos] = useState([])

  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
      'bd-Autorizacion': '48401155'
    }
  }

  useEffect(() => {
    axios.get('http://localhost:3000/api/vehiculos', config)
      .then((respuesta) => {
        setVehiculos(respuesta.data.slice(0, 3))
      })
      .catch((error) => {
        console.error(error)
      })
  }, [])

  return (
    <main>
      {/* ===== Hero ===== */}
      <section className="hero">
        <img
          className="hero__imagen"
          src={Lambo}
          alt="Lamborghini Revuelto"
        />

        <div className="hero__contenido">
          <h1 className="hero__titulo">Lamborghini Revuelto</h1>
          <p className="hero__specs">
            V12 HÍBRIDO &nbsp;-&nbsp; 1015 CV &nbsp;-&nbsp; TRACCIÓN INTEGRAL
          </p>

          <Link href={`/usuario/Vista_producto/${21}`} className="boton boton--blanco">
            Descubrir más
          </Link>
        </div>
      </section>

      {/* ===== Por qué elegirnos ===== */}
      <section className="elegirnos">
        <h2 className="titulo-seccion">¿Por qué elegirnos?</h2>

        <div className="elegirnos__textos">
          <p>
            En Wild Motors seleccionamos vehículos que combinan diseño,
            rendimiento y exclusividad, para ofrecerte una experiencia
            de compra a la altura de tus expectativas.
          </p>

          <p>
            Te acompañamos durante todo el proceso de compra con atención
            personalizada, asesoramiento y envíos a todo el país con un
            50% de descuento.
          </p>

          <p>
            Elegí Wild Motors y descubrí una nueva forma de encontrar
            tu próximo vehículo.
          </p>
        </div>
      </section>

      {/* ===== Financiación ===== */}
      <section className="financiacion">
        <div className="financiacion__imagen">
          <img src={tasa0} alt="Financiación de vehículos en cuotas" />
        </div>

        <div className="financiacion__panel">
          <h2 className="financiacion__titulo">
            Pagá tu auto en cuotas
            <br />
            ¡Con una tasa de interés del 0%!
          </h2>

          <div className="financiacion__textos">
            <p>
              Accedé a un plan de financiación que te permite distribuir
              el pago de tu vehículo en cuotas fijas, sin intereses
              financieros durante el plazo acordado.
            </p>

            <p>
              Conocé las condiciones, los plazos y los vehículos incluidos
              en la promoción.
            </p>
          </div>

          <button type="button" className="boton boton--gris">
            Ver más <IconoFlechaDerecha />
          </button>
        </div>
      </section>

      {/* ===== Autos eléctricos ===== */}
      <section className="electricos">
        <img
          className="electricos__imagen"
          src={elecvs}
          alt="Comparación entre vehículos eléctricos y de combustión"
        />

        <div className="electricos__contenido">
          <h2 className="electricos__titulo">
            ¿Autos eléctricos o de combustión?
          </h2>

          <p className="electricos__texto">
            La movilidad eléctrica está transformando la industria
            automotriz. Los vehículos eléctricos ofrecen conducción
            silenciosa y una respuesta inmediata, mientras que los
            motores de combustión siguen destacándose por su autonomía
            y tradición. Descubrí las diferencias y encontrá la opción
            que mejor se adapte a tu estilo de conducción.
          </p>

          <button type="button" className="boton boton--contorno">
            Descubrir más
          </button>
        </div>
      </section>

      {/* ===== Elegí tu auto ===== */}
      <section className="catalogo">
        <h2 className="titulo-seccion">
          ¡Elegí tu auto y aprovechá nuestra financiación!
        </h2>

        <Tarjetas autos={vehiculos} />
      </section>
    </main>
  )
}