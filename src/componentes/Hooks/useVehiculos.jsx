import { useState, useEffect } from 'react'
import axios from 'axios'

const API = 'http://localhost:3000/api/vehiculos'
const API_MARCAS = 'http://localhost:3000/api/marcas' // la ruta de tus marcas

const MAX_TEXTOS = 3
const EXTENSIONES_PERMITIDAS = ['png', 'jpg', 'jpeg', 'webp']
const MAX_MB = 5

export const VISTAS = [
    { campo: 'imagen_frontal_3_4', vista: 'frontal_34', titulo: 'Frontal 3/4' },
    { campo: 'imagen_trasera_3_4', vista: 'trasera_34', titulo: 'Trasera 3/4' },
    { campo: 'imagen_lateral', vista: 'lateral', titulo: 'Lateral' },
    { campo: 'imagen_frontal', vista: 'frontal', titulo: 'Frontal' },
    { campo: 'imagen_trasera', vista: 'trasera', titulo: 'Trasera' },
    { campo: 'imagen_interior', vista: 'interior', titulo: 'Interior' },
]

const CAMPOS = [
    'marca', 'modelo', 'anio', 'precio', 'tipo', 'color',
    'motorizacion', 'motor', 'potencia_cv', 'cilindrada', 'kilometraje',
    'transmision', 'traccion', 'aceleracion', 'velocidad_max', 'estado',
    'titulo_principal', 'texto_principal',
]

const NUMERICOS = [
    'anio', 'precio', 'potencia_cv', 'cilindrada',
    'kilometraje', 'aceleracion', 'velocidad_max',
]

const campoImagenTexto = (numero) => `imagen_texto_secundario_${numero}`

const iniciales = () => ({
    marca: '', modelo: '', anio: '', precio: '',
    tipo: '', color: '', motorizacion: '', motor: '',
    potencia_cv: '', cilindrada: '', kilometraje: '',
    transmision: '', traccion: '', aceleracion: '', velocidad_max: '',
    titulo_principal: '', texto_principal: '', estado: 'Disponible',
    textos_secundarios: [{ titulo: '', texto: '' }],
})

export default function useVehiculo() {
    const [formAbierto, setFormAbierto] = useState(null) // null | 'nuevo' | auto a editar
    const [datos, setDatos] = useState(iniciales())
    const [imagenes, setImagenes] = useState({})         // fotos nuevas elegidas
    const [actuales, setActuales] = useState({})         // fotos ya guardadas
    const [marcas, setMarcas] = useState([])
    const [enviando, setEnviando] = useState(false)
    const [recarga, setRecarga] = useState(0)

    useEffect(() => {
        const config = {
            headers: { Authorization: `${localStorage.getItem('token')}` },
        }

        axios.get(API_MARCAS, config)
            .then((res) => setMarcas(Array.isArray(res.data) ? res.data : res.data.marcas ?? res.data.data ?? []))
            .catch((error) => console.error('No se pudieron cargar las marcas:', error))
    }, [])

    const cambiarValor = (campo, valor) => {
        setDatos((datosAnteriores) => ({
            ...datosAnteriores,
            [campo]: valor.trimStart(),
        }))
    }

    const abrirNuevo = () => {
        setDatos(iniciales())
        setImagenes({})
        setActuales({})
        setFormAbierto('nuevo')
    }

    const abrirEdicion = (auto) => {
        const textos = auto.textos || []

        const principal = textos.find((t) => t.tipo === 'principal')

        const secundarios = textos
            .filter((t) => t.tipo === 'secundario')
            .map((t) => ({ titulo: t.titulo, texto: t.descripcion, url_imagen: t.url_imagen }))

        const mapa = {}
        VISTAS.forEach(({ campo, vista }) => {
            const img = (auto.imagenes || []).find((i) => i.tipo_vista === vista)
            if (img) mapa[campo] = img.url_imagen
        })

        setDatos({
            ...iniciales(),
            ...auto,
            titulo_principal: principal ? principal.titulo : '',
            texto_principal: principal ? principal.descripcion : '',
            textos_secundarios: secundarios.length > 0 ? secundarios : [{ titulo: '', texto: '' }],
        })
        setImagenes({})
        setActuales(mapa)
        setFormAbierto(auto)
    }

    const cambiarImagen = (campo, archivos) => {
        const archivo = archivos[0]

        if (!archivo) return

        const extension = archivo.name.split('.').pop().toLowerCase()

        if (!EXTENSIONES_PERMITIDAS.includes(extension)) {
            alert('Solo se permiten imágenes png, jpg, jpeg o webp')
            return
        }

        if (archivo.size > MAX_MB * 1024 * 1024) {
            alert(`La imagen no puede superar los ${MAX_MB} MB`)
            return
        }

        setImagenes((imagenesAnteriores) => ({
            ...imagenesAnteriores,
            [campo]: archivo,
        }))
    }

    const cambiarTexto = (index, campo, valor) => {
        setDatos((datosAnteriores) => {
            const nuevosTextos = [...datosAnteriores.textos_secundarios]
            nuevosTextos[index] = { ...nuevosTextos[index], [campo]: valor.trimStart() }

            return { ...datosAnteriores, textos_secundarios: nuevosTextos }
        })
    }

    const agregarTexto = () => {
        if (datos.textos_secundarios.length >= MAX_TEXTOS) return

        setDatos((datosAnteriores) => ({
            ...datosAnteriores,
            textos_secundarios: [
                ...datosAnteriores.textos_secundarios,
                { titulo: '', texto: '' },
            ],
        }))
    }

    const eliminarTexto = (index) => {
        setDatos((datosAnteriores) => ({
            ...datosAnteriores,
            textos_secundarios: datosAnteriores.textos_secundarios.filter(
                (_, posicion) => posicion !== index
            ),
        }))

        setImagenes((anteriores) => {
            const nuevas = { ...anteriores }

            for (let n = index + 1; n <= MAX_TEXTOS; n++) {
                const siguiente = anteriores[campoImagenTexto(n + 1)]

                if (siguiente) nuevas[campoImagenTexto(n)] = siguiente
                else delete nuevas[campoImagenTexto(n)]
            }

            return nuevas
        })
    }

    const cerrarFormulario = () => {
        setFormAbierto(null)
        setDatos(iniciales())
        setImagenes({})
        setActuales({})
    }

    const guardar = async (e) => {
        e.preventDefault()
        if (enviando) return

        // Las imágenes se revisan acá; el resto lo controla el formulario con "required"
        const faltan = VISTAS
            .filter(({ campo }) => !imagenes[campo] && !actuales[campo])
            .map(({ titulo }) => titulo)

        datos.textos_secundarios.forEach((texto, index) => {
            if (!imagenes[campoImagenTexto(index + 1)] && !texto.url_imagen) {
                faltan.push(`Texto secundario ${index + 1}`)
            }
        })

        if (faltan.length > 0) {
            alert(`Faltan imágenes: ${faltan.join(', ')}`)
            return
        }

        const esNuevo = formAbierto === 'nuevo'
        const id = esNuevo ? null : formAbierto.vehiculo_id ?? formAbierto.id

        const formData = new FormData()

        CAMPOS.forEach((campo) => {
            let valor = String(datos[campo] ?? '').trim()

            if (NUMERICOS.includes(campo)) valor = valor.replace(',', '.')
            if (campo === 'cilindrada' && datos.motorizacion === 'Eléctrico') valor = ''

            formData.append(campo, valor)
        })

        formData.append('textos_secundarios', JSON.stringify(datos.textos_secundarios))

        Object.entries(imagenes).forEach(([campo, archivo]) => {
            formData.append(campo, archivo)
        })

        const config = {
            headers: { Authorization: `${localStorage.getItem('token')}` },
        }

        setEnviando(true)

        try {
            if (esNuevo) {
                await axios.post(API, formData, config)
            } else {
                await axios.put(`${API}/${id}`, formData, config)
            }

            alert(esNuevo ? 'Vehículo agregado correctamente' : 'Cambios guardados correctamente')
            cerrarFormulario()
            setRecarga((numeroAnterior) => numeroAnterior + 1)

        } catch (error) {
            console.error('Error al guardar:', error)
            const mensaje = typeof error.response?.data === 'string' ? error.response.data : null
            alert(mensaje || 'No se pudo guardar el vehículo')

        } finally {
            setEnviando(false)
        }
    }

    return {
        formAbierto, recarga, datos, imagenes, actuales, marcas, enviando,
        abrirNuevo, abrirEdicion, cerrarFormulario, cambiarValor,
        cambiarImagen, cambiarTexto, agregarTexto, eliminarTexto, guardar,
    }
}