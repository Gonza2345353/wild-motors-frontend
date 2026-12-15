import '../../styles/Tarjetas.css'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'wouter'

const imagenesDisponibles = import.meta.glob(
  '../../imagenes/vehiculos/**/*.{png,jpg,jpeg,webp}',
  {eager: true, query: '?url', import: 'default',} 
)

export default function Tarjetas({ autos = [], admin = false, onEditar, onEliminar, onSeleccionarAuto}) {

  const urlImagen = (imagen) => {
    if (!imagen) return null

    const ruta = typeof imagen === 'object' ? imagen.url_imagen : imagen
    const clave = `../../imagenes/vehiculos/${ruta}`
    return clave ? imagenesDisponibles[clave] : null
  }

  return (
    <div className="tarjetas">
      {autos.map((auto) => {

       const primeraImagen = auto.imagenes[0];

       const imagen = urlImagen(primeraImagen)

        return (
          <article className="tarjeta" key={auto.vehiculo_id}>
            <div className="tarjeta__imagen">
              {imagen && (
                <img src={imagen} alt={auto.modelo} />
              )}
            </div>

            <div className="tarjeta__info">
              <p className="tarjeta__categoria">{auto.tipo}</p>
              <h3 className="tarjeta__nombre">{auto.modelo}</h3>

              <p className="tarjeta__specs">
                {[
                  auto.motor,
                  auto.potencia_cv ? `${auto.potencia_cv}CV` : null,
                  auto.traccion
                ].filter(Boolean).join(' · ')}
              </p>

              <p className="tarjeta__precio">{auto.precio}</p>

              {auto.estado && (
                <p className={`tarjeta__estado tarjeta__estado--${auto.estado.toLowerCase()}`}>
                  {auto.estado}
                </p>
              )}

              {admin ? (
                <div className="tarjeta__acciones">
                  <button
                    type="button"
                    className="boton boton--azul"
                    onClick={() => onEditar?.(auto)}
                  >
                    Editar
                  </button>

                  <button
                    type="button"
                    className="boton boton--rojo"
                    onClick={() => onEliminar?.(auto.vehiculo_id)}
                  >
                    Eliminar
                  </button>
                </div>
              ) : (
                <Link
                  href={`/usuario/Vista_producto/${auto.vehiculo_id}`}
                  className="boton boton--rojo"
                  onClick={() => onSeleccionarAuto?.(auto)}
                >
                  Saber más <FiArrowRight size={12} strokeWidth={2.5} />
                </Link>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}