
import { useState } from 'react'
import { Link } from 'wouter'
import '../../styles/Vista_producto.css'


// ---------- Formato de los datos ----------

const dato = (valor) =>
  valor === null || valor === undefined || valor === '' ? '—' : String(valor)

const entero = (valor, sufijo = '') => {
  const n = Number(valor)
  return Number.isFinite(n) && valor !== null && valor !== ''
    ? `${n.toLocaleString('en-US')}${sufijo}`
    : '—'
}

const cilindrada = (valor) => {
  const n = Number(valor)
  if (!Number.isFinite(n) || n <= 0) return '—'
  return n < 100 ? `${n} L` : `${n.toLocaleString('en-US')} cc`
}

const ocultarSiFalla = (e) => {
  e.currentTarget.style.display = 'none'
}

const parrafos = (texto, clase) =>
  String(texto ?? '')
    .split(/\n+/)
    .filter(Boolean)
    .map((parrafo, i) => (
      <p key={i} className={clase}>
        {parrafo}
      </p>
    ))

// ---------- Subcomponente ----------

function Razon({ posicion, titulo, imagen, texto }) {
  return (
    <article className={`razon razon--${posicion}`}>
      <div className="razon__cuerpo">
        <h3 className="razon__titulo">{titulo}</h3>
        {parrafos(texto, 'razon__texto')}
      </div>

      <div className={`razon__imagen${imagen ? '' : ' razon__imagen--vacia'}`}>
        {imagen ? (
          <img src={imagen} alt="" onError={ocultarSiFalla} />
        ) : (
          <span>Imagen</span>
        )}
      </div>
    </article>
  )
}

const imagenesDisponibles = import.meta.glob(
  '../../imagenes/vehiculos/**/*.{png,jpg,jpeg,webp}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

// ---------- Vista ---------- //

export default function VistaProducto({ auto }) {
  const [fotoActiva, setFotoActiva] = useState(0)

  if (!auto) {
    return (
      <main className="producto-vista producto-vacio">
        <h1>No hay un vehículo seleccionado</h1>
        <p>Elegí un auto desde el listado para ver su detalle.</p>
        <Link href="/Modelos" className="producto__boton">
          Ver modelos
        </Link>
      </main>
    )
  }

  const nombre = `${dato(auto.marca)} ${dato(auto.modelo)}`

  // Imágenes devueltas por el backend
  const imagenes = Array.isArray(auto.imagenes) ? auto.imagenes : []

  const urlImagen = (ruta) => {
    if (!ruta) return null

    const clave = `../../imagenes/vehiculos/${ruta}`

    return imagenesDisponibles[clave] || null
  }



  const fotos = [...imagenes]
    .sort((a, b) => a.orden - b.orden)
    .map((imagen) => urlImagen(imagen.url_imagen))
    .filter(Boolean)

  const fotoActual = fotos[fotoActiva]

  // Textos principales y secundarios devueltos por el backend
  const textos = Array.isArray(auto.textos)
    ? [...auto.textos].sort((a, b) => a.orden - b.orden)
    : []

  const principal = textos.find((t) => t.tipo === 'principal')

  const razones = textos
    .filter((t) => t.tipo === 'secundario')
    .map((t) => ({
      ...t,
      imagen: urlImagen(t.url_imagen),
    }))

  const precio = Number(auto.precio)
  const estadoClase = String(auto.estado ?? '').toLowerCase()

  const etiquetas = [
    auto.tipo,
    auto.motorizacion,
    auto.traccion,
    auto.transmision,
  ].filter(Boolean)

  const metricas = [
    { id: 'velocidad', etiqueta: 'Velocidad máxima', valor: dato(auto.velocidad_max) },
    { id: 'aceleracion', etiqueta: 'Aceleración 0 a 100 km/h', valor: dato(auto.aceleracion) },
    { id: 'potencia', etiqueta: 'Potencia', valor: entero(auto.potencia_cv, ' CV') },
    { id: 'kilometraje', etiqueta: 'Kilometraje', valor: dato(auto.kilometraje) },
  ]

  const ficha = [
    { etiqueta: 'Marca', valor: dato(auto.marca) },
    { etiqueta: 'Modelo', valor: dato(auto.modelo) },
    { etiqueta: 'Año', valor: dato(auto.anio) },
    { etiqueta: 'Tipo', valor: dato(auto.tipo) },
    { etiqueta: 'Motor', valor: dato(auto.motor) },
    { etiqueta: 'Motorización', valor: dato(auto.motorizacion) },
    { etiqueta: 'Cilindrada', valor: cilindrada(auto.cilindrada) },
    { etiqueta: 'Transmisión', valor: dato(auto.transmision) },
    { etiqueta: 'Tracción', valor: dato(auto.traccion) },
    { etiqueta: 'Color', valor: dato(auto.color) },
  ]

  return (
    <main className="producto-vista">
      <section className="producto">

        <div className="producto__arriba">
          <div className="pv-contenedor">
            <Link href="/Modelos" className="producto__volver">
              ← Volver al listado
            </Link>

            <div className="producto__principal">
              <div className="producto__galeria">
                <div className={`producto__foto${fotoActual ? '' : ' producto__foto--vacia'}`}>
                  {fotoActual ? (
                    <img
                      src={fotoActual}
                      alt={`${nombre} ${dato(auto.anio)}`}
                      onError={ocultarSiFalla}
                    />
                  ) : (
                    <span className="producto__foto-vacia">
                      Sin imagen disponible
                    </span>
                  )}
                </div>

                {fotos.length > 1 && (
                  <ul className="producto__miniaturas">
                    {fotos.map((foto, i) => (
                      <li key={i}>
                        <button
                          type="button"
                          className={`producto__miniatura${i === fotoActiva ? ' producto__miniatura--activa' : ''}`}
                          aria-label={`Ver foto ${i + 1}`}
                          aria-pressed={i === fotoActiva}
                          onClick={() => setFotoActiva(i)}
                        >
                          <img src={foto} alt="" onError={ocultarSiFalla} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="producto__info">
                <h1 className="producto__titulo">
                  {nombre} <span className="producto__anio">{dato(auto.anio)}</span>
                </h1>

                {auto.estado && (
                  <p className={`producto__estado producto__estado--${estadoClase}`}>
                    {auto.estado}
                  </p>
                )}

                {etiquetas.length > 0 && (
                  <ul className="producto__etiquetas">
                    {etiquetas.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                )}

                <p className="producto__precio">
                  <span className="producto__precio-etiqueta">Precio</span>
                  <span className="producto__precio-moneda">USD</span>
                  <span className="producto__precio-valor">
                    {Number.isFinite(precio)
                      ? precio.toLocaleString('en-US')
                      : '—'}
                  </span>
                </p>

                {principal && (
                  <>
                    <h2 className="producto__subtitulo">{principal.titulo}</h2>
                    {parrafos(principal.descripcion, 'producto__descripcion')}
                  </>
                )}

                <Link href="/Consultas" className="producto__boton">
                  Consultar
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Zona oscura: métricas y ficha técnica */}
        <div className="producto__datos">
          <div className="pv-contenedor">
            <ul className="metricas">
              {metricas.map((m) => (
                <li key={m.id} className="metricas__item">
                  <span className="metricas__etiqueta">{m.etiqueta}</span>
                  <span className="metricas__valor">{m.valor}</span>
                </li>
              ))}
            </ul>

            <div className="ficha">
              <h2 className="ficha__titulo">Ficha técnica</h2>
              <dl className="ficha__lista">
                {ficha.map((f) => (
                  <div key={f.etiqueta} className="ficha__dato">
                    <dt>{f.etiqueta}</dt>
                    <dd>{f.valor}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Textos secundarios */}
      {razones.length > 0 && (
        <section className="razones">
          <div className="pv-contenedor">
            <h2 className="razones__titulo">
              ¿Por qué elegir el {nombre}?
            </h2>

            <div className="razones__lista">
              {razones.map((t, i) => (
                <Razon
                  key={t.texto_id ?? i}
                  posicion={i % 2 === 0 ? 'derecha' : 'izquierda'}
                  titulo={t.titulo}
                  imagen={t.imagen}
                  texto={t.descripcion}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
