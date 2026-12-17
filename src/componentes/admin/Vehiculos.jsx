
import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { FiPlus, FiSearch, FiX } from 'react-icons/fi'

import Listadoprod from '../UsuariosAdmin/Listadopord'
import useVehiculos from '../Hooks/useVehiculos'

import '../../styles/Vehiculos.css'

const API = 'http://localhost:3000/api/vehiculos'
const URL_IMAGENES = 'http://localhost:3000/imagenes/vehiculos'

const VISTAS = [
    { campo: 'imagen_frontal_3_4', vista: 'frontal_34', titulo: 'Frontal 3/4' },
    { campo: 'imagen_trasera_3_4', vista: 'trasera_34', titulo: 'Trasera 3/4' },
    { campo: 'imagen_lateral', vista: 'lateral', titulo: 'Lateral' },
    { campo: 'imagen_frontal', vista: 'frontal', titulo: 'Frontal' },
    { campo: 'imagen_trasera', vista: 'trasera', titulo: 'Trasera' },
    { campo: 'imagen_interior', vista: 'interior', titulo: 'Interior' }
]

const ANIO_MAX = new Date().getFullYear() + 1
const MAX_TEXTOS = 3
const MAX_MB = 5
const EXTENSIONES_PERMITIDAS = ['png', 'jpg', 'jpeg', 'webp']

const OPCIONES_VACIAS = {
    marcas: [], tipos: [], colores: [], motorizaciones: [],
    transmisiones: [], tracciones: [], estados: []
}

function VistaPrevia({ referencia }) {
    return <img ref={referencia} alt="Vista previa" className="formulario__vista-previa" />
}

export default function Vehiculos() {
    const [vehiculo, cambiarValor, cambiarTexto, agregarTexto, eliminarTexto, llenarFormulario] = useVehiculos()

    const [busqueda, setBusqueda] = useState('')
    const [formAbierto, setFormAbierto] = useState(null)
    const [recarga, setRecarga] = useState(0)
    const [enviando, setEnviando] = useState(false)
    const [opciones, setOpciones] = useState(OPCIONES_VACIAS)

    const referenciasImagenes = useRef({})

    const config = {
        headers: { Authorization: sessionStorage.getItem('token') }
    }

    useEffect(() => {
        axios.get(`${API}/opciones`, config)
            .then((res) => setOpciones(res.data))
            .catch((error) => console.error('Error al consultar opciones:', error))
    }, [])

    const imagenValida = (archivo) => {
        const extension = archivo.name.split('.').pop().toLowerCase()

        if (!EXTENSIONES_PERMITIDAS.includes(extension)) {
            alert('Solo se permiten imágenes PNG, JPG, JPEG o WEBP')
            return false
        }

        if (archivo.size > MAX_MB * 1024 * 1024) {
            alert('La imagen no puede superar los 5 MB')
            return false
        }

        return true
    }

    const cambiarDato = (campo, valor) => {
        if (valor === undefined) return
        if (valor instanceof File && !imagenValida(valor)) return

        cambiarValor(campo, typeof valor === 'string' ? valor.trimStart() : valor)
    }

    const cambiarDatoTexto = (index, campo, valor) => {
        if (valor === undefined) return
        if (valor instanceof File && !imagenValida(valor)) return

        cambiarTexto(
            index,
            campo,
            typeof valor === 'string' ? valor.trimStart() : valor
        )
    }

    useEffect(() => {
        const urlsTemporales = []

        VISTAS.forEach(({ campo }) => {
            const elemento = referenciasImagenes.current[campo]
            if (!elemento) return

            const imagen = vehiculo[campo]

            if (imagen instanceof File) {
                const url = URL.createObjectURL(imagen)
                elemento.src = url
                urlsTemporales.push(url)
            } else {
                elemento.src = imagen ? `${URL_IMAGENES}/${imagen}` : ''
            }
        })

        vehiculo.textos_secundarios.forEach((texto, index) => {
            const elemento = referenciasImagenes.current[`imagen_texto_secundario_${index + 1}`]
            if (!elemento) return

            if (texto.archivo instanceof File) {
                const url = URL.createObjectURL(texto.archivo)
                elemento.src = url
                urlsTemporales.push(url)
            } else {
                elemento.src = texto.url_imagen
                    ? `${URL_IMAGENES}/${texto.url_imagen}`
                    : ''
            }
        })

        return () => urlsTemporales.forEach(URL.revokeObjectURL)
    }, [vehiculo])

    const abrirNuevo = () => {
        llenarFormulario()
        setFormAbierto('nuevo')
    }

    const abrirEdicion = (auto) => {
        const textos = auto.textos || []
        const principal = textos.find((texto) => texto.tipo === 'principal')

        const secundarios = textos
            .filter((texto) => texto.tipo === 'secundario')
            .map((texto) => ({
                titulo: texto.titulo,
                texto: texto.descripcion,
                archivo: null,
                url_imagen: texto.url_imagen
            }))

        const imagenes = {}

        VISTAS.forEach(({ campo, vista }) => {
            imagenes[campo] = auto.imagenes?.find(
                (imagen) => imagen.tipo_vista === vista
            )?.url_imagen ?? null
        })

        llenarFormulario({
            ...auto,
            ...imagenes,
            titulo_principal: principal?.titulo ?? '',
            texto_principal: principal?.descripcion ?? '',
            textos_secundarios: secundarios.length
                ? secundarios
                : [{ titulo: '', texto: '', archivo: null, url_imagen: null }]
        })

        setFormAbierto(auto)
    }

    const cerrarFormulario = () => {
        llenarFormulario()
        setFormAbierto(null)
    }

    const obtenerRuta = (url) => {
        if (!url) return null
        return url.replace(/^https?:\/\/[^/]+\/imagenes\/vehiculos\//, '')
    }

    const guardar = async (e) => {
        e.preventDefault()
        if (enviando) return

        const faltan = VISTAS
            .filter(({ campo }) => !vehiculo[campo])
            .map(({ titulo }) => titulo)

        vehiculo.textos_secundarios.forEach((texto, index) => {
            if (!texto.archivo && !texto.url_imagen) {
                faltan.push(`Texto secundario ${index + 1}`)
            }
        })

        if (faltan.length) {
            alert(`Faltan imágenes: ${faltan.join(', ')}`)
            return
        }

        setEnviando(true)

        try {
            const formulario = new FormData()

            Object.entries(vehiculo).forEach(([campo, valor]) => {
                if (campo === 'textos_secundarios' ||
                    VISTAS.some((imagen) => imagen.campo === campo)) return

                formulario.append(campo, valor ?? '')
            })

            VISTAS.forEach(({ campo }) => {
                if (vehiculo[campo] instanceof File) {
                    formulario.append(campo, vehiculo[campo])
                }
            })

            const textos = vehiculo.textos_secundarios.map(({ archivo, ...texto }) => ({
                ...texto,
                url_imagen: obtenerRuta(texto.url_imagen)
            }))

            formulario.append('textos_secundarios', JSON.stringify(textos))

            vehiculo.textos_secundarios.forEach((texto, index) => {
                if (texto.archivo instanceof File) {
                    formulario.append(`imagen_texto_secundario_${index + 1}`, texto.archivo)
                }
            })

            if (formAbierto === 'nuevo') {
                await axios.post(API, formulario, config)
            } else {
                await axios.put(`${API}/${formAbierto.vehiculo_id}`, formulario, config)
            }

            alert(formAbierto === 'nuevo'
                ? 'Vehículo agregado correctamente'
                : 'Cambios guardados correctamente'
            )

            cerrarFormulario()
            setRecarga((anterior) => anterior + 1)

        } catch (error) {
            console.error('Error al guardar el vehículo:', error)
            alert(error.response?.data?.error || 'No se pudo guardar el vehículo')
        } finally {
            setEnviando(false)
        }
    }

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
                    <input
                        type="search"
                        placeholder="Buscar..."
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                    />
                </label>
            </div>

            {formAbierto && (
                <div className="vehiculos-admin__formulario">
                    <h2>{formAbierto === 'nuevo' ? 'Agregar vehículo' : 'Editar vehículo'}</h2>

                    <form onSubmit={guardar}>

                        <section className="formulario__seccion">
                            <h3>01 - Información general</h3>
                            <div className="formulario__grid">

                                <label>
                                    Marca
                                    <select value={vehiculo.marca} onChange={(e) => cambiarDato('marca', e.target.value)} required>
                                        <option value="">Seleccionar</option>
                                        {opciones.marcas.map((marca) => (
                                            <option key={marca.id} value={marca.nombre}>{marca.nombre}</option>
                                        ))}
                                    </select>
                                </label>

                                <label>
                                    Modelo
                                    <input type="text" maxLength={50} value={vehiculo.modelo}
                                        onChange={(e) => cambiarDato('modelo', e.target.value)} required />
                                </label>

                                <label>
                                    Año
                                    <input type="number" min="1900" max={ANIO_MAX} step="1"
                                        value={vehiculo.anio} onChange={(e) => cambiarDato('anio', e.target.value)} required />
                                </label>

                                <label>
                                    Precio
                                    <input type="number" min="1" max="999999999" step="1"
                                        value={vehiculo.precio} onChange={(e) => cambiarDato('precio', e.target.value)} required />
                                </label>

                                <label>
                                    Tipo de vehículo
                                    <select value={vehiculo.tipo} onChange={(e) => cambiarDato('tipo', e.target.value)} required>
                                        <option value="">Seleccionar</option>
                                        {opciones.tipos.map((tipo) => (
                                            <option key={tipo.id} value={tipo.nombre}>{tipo.nombre}</option>
                                        ))}
                                    </select>
                                </label>

                                <label>
                                    Color
                                    <select value={vehiculo.color} onChange={(e) => cambiarDato('color', e.target.value)} required>
                                        <option value="">Seleccionar</option>
                                        {opciones.colores.map((color) => (
                                            <option key={color.id} value={color.nombre}>{color.nombre}</option>
                                        ))}
                                    </select>
                                </label>

                            </div>
                        </section>

                        <section className="formulario__seccion">
                            <h3>02 - Características técnicas</h3>
                            <div className="formulario__grid">

                                <label>
                                    Motorización
                                    <select value={vehiculo.motorizacion} onChange={(e) => cambiarDato('motorizacion', e.target.value)} required>
                                        <option value="">Seleccionar</option>
                                        {opciones.motorizaciones.map((motorizacion) => (
                                            <option key={motorizacion.id} value={motorizacion.nombre}>{motorizacion.nombre}</option>
                                        ))}
                                    </select>
                                </label>

                                <label>
                                    Motor
                                    <input type="text" maxLength={60} value={vehiculo.motor}
                                        onChange={(e) => cambiarDato('motor', e.target.value)} required />
                                </label>

                                <label>
                                    Potencia (CV)
                                    <input type="number" min="1" max="3000" step="1"
                                        value={vehiculo.potencia_cv} onChange={(e) => cambiarDato('potencia_cv', e.target.value)} required />
                                </label>

                                <label>
                                    Cilindrada (cc)
                                    <input type="number" min="50" max="10000" step="1"
                                        value={vehiculo.cilindrada}
                                        disabled={vehiculo.motorizacion === 'Eléctrico'}
                                        onChange={(e) => cambiarDato('cilindrada', e.target.value)}
                                        required={vehiculo.motorizacion !== 'Eléctrico'} />
                                </label>

                                <label>
                                    Kilometraje
                                    <input type="number" min="0" max="1000000" step="1"
                                        value={vehiculo.kilometraje} onChange={(e) => cambiarDato('kilometraje', e.target.value)} required />
                                </label>

                                <label>
                                    Transmisión
                                    <select value={vehiculo.transmision} onChange={(e) => cambiarDato('transmision', e.target.value)} required>
                                        <option value="">Seleccionar</option>
                                        {opciones.transmisiones.map((transmision) => (
                                            <option key={transmision.id} value={transmision.nombre}>{transmision.nombre}</option>
                                        ))}
                                    </select>
                                </label>

                                <label>
                                    Tracción
                                    <select value={vehiculo.traccion} onChange={(e) => cambiarDato('traccion', e.target.value)} required>
                                        <option value="">Seleccionar</option>
                                        {opciones.tracciones.map((traccion) => (
                                            <option key={traccion.id} value={traccion.nombre}>{traccion.nombre}</option>
                                        ))}
                                    </select>
                                </label>

                                <label>
                                    Aceleración 0-100 km/h (s)
                                    <input type="number" min="1" max="30" step="0.1"
                                        value={vehiculo.aceleracion} onChange={(e) => cambiarDato('aceleracion', e.target.value)} required />
                                </label>

                                <label>
                                    Velocidad máxima (km/h)
                                    <input type="number" min="50" max="500" step="1"
                                        value={vehiculo.velocidad_max} onChange={(e) => cambiarDato('velocidad_max', e.target.value)} required />
                                </label>

                            </div>
                        </section>

                        <section className="formulario__seccion">
                            <h3>03 - Imágenes</h3>
                            <div className="formulario__imagenes">
                                {VISTAS.map(({ campo, titulo }) => (
                                    <label className="formulario__imagen" key={campo}>
                                        <span>{titulo}</span>
                                        <VistaPrevia referencia={(elemento) => {
                                            referenciasImagenes.current[campo] = elemento
                                        }} />
                                        <input type="file" accept=".png,.jpg,.jpeg,.webp"
                                            onChange={(e) => cambiarDato(campo, e.target.files[0])} />
                                        <small>
                                            {vehiculo[campo]?.name || (vehiculo[campo] ? 'Cambiar imagen' : 'Seleccionar imagen')}
                                        </small>
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section className="formulario__seccion">
                            <h3>04 - Texto principal</h3>

                            <label>
                                Título principal
                                <input type="text" maxLength={100} value={vehiculo.titulo_principal}
                                    onChange={(e) => cambiarDato('titulo_principal', e.target.value)} required />
                            </label>

                            <label>
                                Descripción
                                <textarea rows="4" maxLength={1000} value={vehiculo.texto_principal}
                                    onChange={(e) => cambiarDato('texto_principal', e.target.value)} required />
                            </label>
                        </section>

                        <section className="formulario__seccion">
                            <h3>05 - Textos secundarios</h3>

                            {vehiculo.textos_secundarios.map((texto, index) => (
                                <div className="formulario__texto-secundario" key={index}>
                                    <label>
                                        Título {index + 1}
                                        <input type="text" maxLength={100} value={texto.titulo}
                                            onChange={(e) => cambiarDatoTexto(index, 'titulo', e.target.value)} required />
                                    </label>

                                    <label>
                                        Descripción
                                        <textarea rows="3" maxLength={600} value={texto.texto}
                                            onChange={(e) => cambiarDatoTexto(index, 'texto', e.target.value)} required />
                                    </label>

                                    {vehiculo.textos_secundarios.length > 1 && (
                                        <button type="button" onClick={() => eliminarTexto(index)}>
                                            <FiX /> Eliminar
                                        </button>
                                    )}
                                </div>
                            ))}

                            {vehiculo.textos_secundarios.length < MAX_TEXTOS && (
                                <button type="button" onClick={agregarTexto}>+ Texto secundario</button>
                            )}
                        </section>

                        <section className="formulario__seccion">
                            <h3>06 - Imágenes complementarias</h3>
                            <div className="formulario__imagenes">
                                {vehiculo.textos_secundarios.map((texto, index) => {
                                    const nombre = `imagen_texto_secundario_${index + 1}`

                                    return (
                                        <label className="formulario__imagen" key={nombre}>
                                            <span>Texto secundario {index + 1}</span>
                                            <VistaPrevia referencia={(elemento) => {
                                                referenciasImagenes.current[nombre] = elemento
                                            }} />
                                            <input type="file" accept=".png,.jpg,.jpeg,.webp"
                                                onChange={(e) => cambiarDatoTexto(index, 'archivo', e.target.files[0])} />
                                            <small>
                                                {texto.archivo?.name || (texto.url_imagen ? 'Cambiar imagen' : 'Seleccionar imagen')}
                                            </small>
                                        </label>
                                    )
                                })}
                            </div>
                        </section>

                        <section className="formulario__seccion">
                            <h3>07 - Estado</h3>

                            <label>
                                Estado
                                <select value={vehiculo.estado} onChange={(e) => cambiarDato('estado', e.target.value)} required>
                                    <option value="">Seleccionar</option>
                                    {opciones.estados.map((estado) => (
                                        <option key={estado.id} value={estado.nombre}>{estado.nombre}</option>
                                    ))}
                                </select>
                            </label>
                        </section>

                        <div className="formulario__acciones">
                            <button type="submit" disabled={enviando}>
                                {enviando ? 'Guardando...' : formAbierto === 'nuevo' ? 'Guardar vehículo' : 'Guardar cambios'}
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
