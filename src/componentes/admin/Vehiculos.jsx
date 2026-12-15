import { useState, useEffect } from 'react'
import { FiPlus, FiSearch, FiX } from 'react-icons/fi'
import Listadoprod from '../UsuariosAdmin/Listadopord'
import useVehiculo, { VISTAS } from '../Hooks/useVehiculos'
import { OPCIONES } from '../Hooks/opcionesVehiculos'
import '../../styles/Vehiculos.css'

const ANIO_MAX = new Date().getFullYear() + 1;

const FOTOS = import.meta.glob('../../imagenes/vehiculos/**/*.{png,jpg,jpeg,webp}', {
    eager: true,
    import: 'default',
})

const urlImagen = (ruta) => FOTOS[`../../imagenes/vehiculos/${ruta}`]

function VistaPrevia({ archivo, actual }) {
    const [nueva, setNueva] = useState(null)

    useEffect(() => {
        if (!archivo) { setNueva(null); return }
        const url = URL.createObjectURL(archivo)
        setNueva(url)
        return () => URL.revokeObjectURL(url)
    }, [archivo])

    const src = nueva || (actual ? urlImagen(actual) : null)

    return src ? <img className="formulario__preview" src={src} alt="" /> : null
}

function Selector({ etiqueta, campo, valor, opciones = [], onCambio }) {
    return (
        <label>{etiqueta}
            <select value={valor ?? ''} onChange={(e) => onCambio(campo, e.target.value)} required>
                <option value="">Seleccionar</option>
                {opciones.map(({ nombre }) => (
                    <option key={nombre} value={nombre}>{nombre}</option>
                ))}
            </select>
        </label>
    )
}

export default function Vehiculos() {
    const [busqueda, setBusqueda] = useState('')

    const {
        formAbierto, recarga, datos, imagenes, actuales, marcas, enviando,
        abrirNuevo, abrirEdicion, cambiarValor, cambiarImagen,
        cambiarTexto, agregarTexto, eliminarTexto, guardar, cerrarFormulario,
    } = useVehiculo()

    return (
        <section className="vehiculos-admin">

            <div className="vehiculos-admin__cabecera">
                <h1 className="vehiculos-admin__titulo">Vehículos</h1>
                <button type="button" className="vehiculos-admin__agregar" onClick={abrirNuevo}>
                    Agregar <FiPlus size={14} />
                </button>
            </div>

            <div className="vehiculos-admin__barra">
                <label className="vehiculos-admin__buscador">
                    <span className="vehiculos-admin__oculto">Buscar vehículo</span>
                    <FiSearch size={16} />
                    <input type="search" placeholder="Buscar..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
                </label>
            </div>

            {formAbierto && (
                <div className="vehiculos-admin__formulario">
                    <h2>{formAbierto === 'nuevo' ? 'Agregar vehículo' : 'Editar vehículo'}</h2>

                    <form onSubmit={guardar}>

                        <section className="formulario__seccion">
                            <h3>01 - Información general</h3>
                            <div className="formulario__grid">

                                <Selector etiqueta="Marca" campo="marca" valor={datos.marca}
                                    opciones={marcas} onCambio={cambiarValor} />

                                <label>Modelo
                                    <input type="text" maxLength={50} value={datos.modelo ?? ''}
                                        onChange={(e) => cambiarValor('modelo', e.target.value)} required />
                                </label>

                                <label>Año
                                    <input type="number" min="1900" max={ANIO_MAX} step="1" value={datos.anio ?? ''}
                                        onChange={(e) => cambiarValor('anio', e.target.value)} required />
                                </label>

                                <label>Precio
                                    <input type="number" min="1" max="999999999" step="1" value={datos.precio ?? ''}
                                        onChange={(e) => cambiarValor('precio', e.target.value)} required />
                                </label>

                                <Selector etiqueta="Tipo de vehículo" campo="tipo" valor={datos.tipo}
                                    opciones={OPCIONES.tipo} onCambio={cambiarValor} />

                                <Selector etiqueta="Color" campo="color" valor={datos.color}
                                    opciones={OPCIONES.color} onCambio={cambiarValor} />

                            </div>
                        </section>

                        <section className="formulario__seccion">
                            <h3>02 - Características técnicas</h3>
                            <div className="formulario__grid">

                                <Selector etiqueta="Motorización" campo="motorizacion" valor={datos.motorizacion}
                                    opciones={OPCIONES.motorizacion} onCambio={cambiarValor} />

                                <label>Motor
                                    <input type="text" maxLength={60} value={datos.motor ?? ''}
                                        onChange={(e) => cambiarValor('motor', e.target.value)} required />
                                </label>

                                <label>Potencia (CV)
                                    <input type="number" min="1" max="3000" step="1" value={datos.potencia_cv ?? ''}
                                        onChange={(e) => cambiarValor('potencia_cv', e.target.value)} required />
                                </label>

                                {/* Un eléctrico no tiene cilindrada */}
                                <label>Cilindrada (cc)
                                    <input type="number" min="50" max="10000" step="1"
                                        value={datos.cilindrada ?? ''} disabled={datos.motorizacion === 'Eléctrico'}
                                        onChange={(e) => cambiarValor('cilindrada', e.target.value)} required />
                                </label>

                                <label>Kilometraje
                                    <input type="number" min="0" max="1000000" step="1" value={datos.kilometraje ?? ''}
                                        onChange={(e) => cambiarValor('kilometraje', e.target.value)} required />
                                </label>

                                <Selector etiqueta="Transmisión" campo="transmision" valor={datos.transmision}
                                    opciones={OPCIONES.transmision} onCambio={cambiarValor} />

                                <Selector etiqueta="Tracción" campo="traccion" valor={datos.traccion}
                                    opciones={OPCIONES.traccion} onCambio={cambiarValor} />

                                <label>Aceleración 0-100 km/h (s)
                                    <input type="number" min="1" max="30" step="0.1" value={datos.aceleracion ?? ''}
                                        onChange={(e) => cambiarValor('aceleracion', e.target.value)} required />
                                </label>

                                <label>Velocidad máxima (km/h)
                                    <input type="number" min="50" max="500" step="1" value={datos.velocidad_max ?? ''}
                                        onChange={(e) => cambiarValor('velocidad_max', e.target.value)} required />
                                </label>

                            </div>
                        </section>

                        <section className="formulario__seccion">
                            <h3>03 - Imágenes</h3>
                            <div className="formulario__imagenes">
                                {VISTAS.map(({ campo, titulo }) => (
                                    <label className="formulario__imagen" key={campo}>
                                        <span>{titulo}</span>
                                        <VistaPrevia archivo={imagenes[campo]} actual={actuales[campo]} />
                                        <input type="file" accept=".png,.jpg,.jpeg,.webp"
                                            onChange={(e) => cambiarImagen(campo, e.target.files)} />
                                        <small>
                                            {imagenes[campo]?.name || (actuales[campo] ? 'Cambiar imagen' : 'Seleccionar imagen')}
                                        </small>
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section className="formulario__seccion">
                            <h3>04 - Texto principal</h3>

                            <label>Título principal
                                <input type="text" maxLength={100} value={datos.titulo_principal ?? ''}
                                    onChange={(e) => cambiarValor('titulo_principal', e.target.value)} required />
                            </label>

                            <label>Descripción
                                <textarea rows="4" maxLength={1000} value={datos.texto_principal ?? ''}
                                    onChange={(e) => cambiarValor('texto_principal', e.target.value)} required />
                            </label>
                        </section>

                        <section className="formulario__seccion">
                            <h3>05 - Textos secundarios</h3>

                            {datos.textos_secundarios.map((texto, index) => (
                                <div className="formulario__texto-secundario" key={index}>
                                    <label>Título {index + 1}
                                        <input type="text" maxLength={100} value={texto.titulo ?? ''}
                                            onChange={(e) => cambiarTexto(index, 'titulo', e.target.value)} required />
                                    </label>

                                    <label>Descripción
                                        <textarea rows="3" maxLength={600} value={texto.texto ?? ''}
                                            onChange={(e) => cambiarTexto(index, 'texto', e.target.value)} required />
                                    </label>

                                    {datos.textos_secundarios.length > 1 && (
                                        <button type="button" onClick={() => eliminarTexto(index)}>
                                            <FiX /> Eliminar
                                        </button>
                                    )}
                                </div>
                            ))}

                            {datos.textos_secundarios.length < 3 && (
                                <button type="button" onClick={agregarTexto}>
                                    + Texto secundario
                                </button>
                            )}
                        </section>

                        <section className="formulario__seccion">
                            <h3>06 - Imágenes complementarias</h3>
                            <div className="formulario__imagenes">
                                {datos.textos_secundarios.map((texto, index) => {
                                    const nombre = `imagen_texto_secundario_${index + 1}`

                                    return (
                                        <label className="formulario__imagen" key={index}>
                                            <span>Texto secundario {index + 1}</span>
                                            <VistaPrevia archivo={imagenes[nombre]} actual={texto.url_imagen} />
                                            <input type="file" accept=".png,.jpg,.jpeg,.webp"
                                                onChange={(e) => cambiarImagen(nombre, e.target.files)} />
                                            <small>
                                                {imagenes[nombre]?.name || (texto.url_imagen ? 'Cambiar imagen' : 'Seleccionar imagen')}
                                            </small>
                                        </label>
                                    )
                                })}
                            </div>
                        </section>

                        <section className="formulario__seccion">
                            <h3>07 - Estado</h3>
                            <Selector etiqueta="Estado" campo="estado" valor={datos.estado}
                                opciones={OPCIONES.estado} onCambio={cambiarValor} />
                        </section>

                        <div className="formulario__acciones">
                            <button type="submit" disabled={enviando}>
                                {enviando
                                    ? 'Guardando...'
                                    : formAbierto === 'nuevo' ? 'Guardar vehículo' : 'Guardar cambios'}
                            </button>
                            <button type="button" onClick={cerrarFormulario}>Cancelar</button>
                        </div>

                    </form>
                </div>
            )}

            <ul className="vehiculos-admin__lista">
                <li className="vehiculos-admin__item">
                    <Listadoprod key={recarga} admin busqueda={busqueda} onEditar={abrirEdicion} />
                </li>
            </ul>
        </section>
    )
}