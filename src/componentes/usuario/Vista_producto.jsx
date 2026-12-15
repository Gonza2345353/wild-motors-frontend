import { useState, useEffect } from 'react'
import { Link, useParams } from 'wouter'
import axios from 'axios'
import '../../styles/Vista_producto.css'

// Vite importa todas las fotos de la carpeta
const FOTOS = import.meta.glob('../../imagenes/vehiculos/**/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

// De "vehiculo_5/foto.jpg" devuelve la imagen lista para usar en <img>
const urlImagen = (ruta) => FOTOS[`../../imagenes/vehiculos/${ruta}`]

export default function VistaProducto() {
  // 1. El id del auto viene en la dirección: /usuario/Vista_producto/5
  const { id } = useParams()

  // 2. Lo que la pantalla necesita recordar
  const [auto, setAuto] = useState(null)
  const [fotoActiva, setFotoActiva] = useState(0)

  // 3. Cada vez que cambia el id, se busca ese auto
  useEffect(() => {
    setAuto(null)
    setFotoActiva(0)

    axios.get('http://localhost:3000/api/vehiculos')
      .then((res) => setAuto(res.data.find((v) => String(v.vehiculo_id) === id)))
      .catch((error) => console.error(error))
  }, [id])

  // 4. Mientras no llega el auto, no hay nada para mostrar
  if (!auto) {
    return (
      <main className="producto-vista producto-vacio">
        <p>Cargando vehículo...</p>
        <Link href="/Modelos" className="producto__boton">Ver modelos</Link>
      </main>
    )
  }

  // 5. Preparamos lo que vamos a mostrar
  const nombre = `${auto.marca} ${auto.modelo}`
  const fotos = auto.imagenes.map((imagen) => urlImagen(imagen.url_imagen))
  const principal = auto.textos.find((texto) => texto.tipo === 'principal')
  const secundarios = auto.textos.filter((texto) => texto.tipo === 'secundario')

  // 6. La pantalla
  return (
    <main className="producto-vista">
      <section className="producto">
        <div className="producto__arriba">
          <div className="pv-contenedor">
            <Link href="/Modelos" className="producto__volver">← Volver al listado</Link>

            <div className="producto__principal">
              {/* Foto grande y miniaturas */}
              <div className="producto__galeria">
                <div className="producto__foto">
                  <img src={fotos[fotoActiva]} alt={nombre} />
                </div>

                <ul className="producto__miniaturas">
                  {fotos.map((foto, numero) => (
                    <li key={numero}>
                      <button
                        type="button"
                        className={numero === fotoActiva
                          ? 'producto__miniatura producto__miniatura--activa'
                          : 'producto__miniatura'}
                        onClick={() => setFotoActiva(numero)}
                      >
                        <img src={foto} alt={`Foto ${numero + 1}`} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Nombre, precio y texto principal */}
              <div className="producto__info">
                <h1 className="producto__titulo">
                  {nombre} <span className="producto__anio">{auto.anio}</span>
                </h1>

                <p className={`producto__estado producto__estado--${auto.estado.toLowerCase()}`}>
                  {auto.estado}
                </p>

                <ul className="producto__etiquetas">
                  <li>{auto.tipo}</li>
                  <li>{auto.motorizacion}</li>
                  <li>{auto.traccion}</li>
                  <li>{auto.transmision}</li>
                </ul>

                <p className="producto__precio">
                  <span className="producto__precio-etiqueta">Precio</span>
                  <span className="producto__precio-moneda">USD</span>
                  <span className="producto__precio-valor">
                    {Number(auto.precio).toLocaleString('en-US')}
                  </span>
                </p>

                <h2 className="producto__subtitulo">{principal?.titulo}</h2>
                <p className="producto__descripcion" style={{ whiteSpace: 'pre-line' }}>{principal?.descripcion}</p>

                <Link href="/Consultas" className="producto__boton">Consultar</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Zona oscura: números grandes y ficha técnica */}
        <div className="producto__datos">
          <div className="pv-contenedor">
            <ul className="metricas">
              <li className="metricas__item">
                <span className="metricas__etiqueta">Velocidad máxima</span>
                <span className="metricas__valor">{auto.velocidad_max}</span>
              </li>
              <li className="metricas__item">
                <span className="metricas__etiqueta">Aceleración 0 a 100 km/h</span>
                <span className="metricas__valor">{auto.aceleracion}</span>
              </li>
              <li className="metricas__item">
                <span className="metricas__etiqueta">Potencia</span>
                <span className="metricas__valor">{auto.potencia_cv} CV</span>
              </li>
              <li className="metricas__item">
                <span className="metricas__etiqueta">Kilometraje</span>
                <span className="metricas__valor">{auto.kilometraje}</span>
              </li>
            </ul>

            <div className="ficha">
              <h2 className="ficha__titulo">Ficha técnica</h2>
              <dl className="ficha__lista">
                <div className="ficha__dato">
                  <dt>Marca</dt>
                  <dd>{auto.marca}</dd>
                </div>
                <div className="ficha__dato">
                  <dt>Modelo</dt>
                  <dd>{auto.modelo}</dd>
                </div>
                <div className="ficha__dato">
                  <dt>Año</dt>
                  <dd>{auto.anio}</dd>
                </div>
                <div className="ficha__dato">
                  <dt>Tipo</dt>
                  <dd>{auto.tipo}</dd>
                </div>
                <div className="ficha__dato">
                  <dt>Motor</dt>
                  <dd>{auto.motor}</dd>
                </div>
                <div className="ficha__dato">
                  <dt>Motorización</dt>
                  <dd>{auto.motorizacion}</dd>
                </div>
                {/* Los eléctricos no tienen cilindrada */}
                {auto.motorizacion !== 'Eléctrico' && (
                  <div className="ficha__dato">
                    <dt>Cilindrada</dt>
                    <dd>{auto.cilindrada} cc</dd>
                  </div>
                )}
                <div className="ficha__dato">
                  <dt>Transmisión</dt>
                  <dd>{auto.transmision}</dd>
                </div>
                <div className="ficha__dato">
                  <dt>Tracción</dt>
                  <dd>{auto.traccion}</dd>
                </div>
                <div className="ficha__dato">
                  <dt>Color</dt>
                  <dd>{auto.color}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Textos secundarios: la imagen va alternando de lado */}
      <section className="razones">
        <div className="pv-contenedor">
          <h2 className="razones__titulo">¿Por qué elegir el {nombre}?</h2>

          <div className="razones__lista">
            {secundarios.map((texto, numero) => (
              <article
                key={numero}
                className={numero % 2 === 0 ? 'razon razon--derecha' : 'razon razon--izquierda'}
              >
                <div className="razon__cuerpo">
                  <h3 className="razon__titulo">{texto.titulo}</h3>
                  <p className="razon__texto" style={{ whiteSpace: 'pre-line' }}>{texto.descripcion}</p>
                </div>
                <div className="razon__imagen">
                  <img src={urlImagen(texto.url_imagen)} alt="" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}