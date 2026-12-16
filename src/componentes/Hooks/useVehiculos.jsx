
import { useState } from 'react'

const MAX_TEXTOS = 3


export default function useVehiculos() {

    // 02 - Información general
    const [marca, setMarca] = useState('')
    const [modelo, setModelo] = useState('')
    const [anio, setAnio] = useState('')
    const [precio, setPrecio] = useState('')
    const [tipo, setTipo] = useState('')
    const [color, setColor] = useState('')

    // 03 - Características técnicas
    const [motorizacion, setMotorizacion] = useState('')
    const [motor, setMotor] = useState('')
    const [potencia_cv, setPotencia] = useState('')
    const [cilindrada, setCilindrada] = useState('')
    const [kilometraje, setKilometraje] = useState('')
    const [transmision, setTransmision] = useState('')
    const [traccion, setTraccion] = useState('')
    const [aceleracion, setAceleracion] = useState('')
    const [velocidad_max, setVelocidad] = useState('')

    // 04 - Imágenes de galería
    const [imagen_frontal_3_4, setFrontal34] = useState(null)
    const [imagen_trasera_3_4, setTrasera34] = useState(null)
    const [imagen_lateral, setLateral] = useState(null)
    const [imagen_frontal, setFrontal] = useState(null)
    const [imagen_trasera, setTrasera] = useState(null)
    const [imagen_interior, setInterior] = useState(null)

    // 05 - Texto principal
    const [titulo_principal, setTituloPrincipal] = useState('')
    const [texto_principal, setTextoPrincipal] = useState('')

    // 06 - Textos secundarios
    const [textos_secundarios, setTextos] = useState([
        { titulo: '', texto: '', archivo: null, url_imagen: null }
    ])

    // 07 - Estado
    const [estado, setEstado] = useState('Disponible')

    // 08 - Todos los datos del formulario
    const vehiculo = {
        marca, modelo, anio, precio, tipo, color,
        motorizacion, motor, potencia_cv, cilindrada, kilometraje,
        transmision, traccion, aceleracion, velocidad_max,
        imagen_frontal_3_4, imagen_trasera_3_4, imagen_lateral,
        imagen_frontal, imagen_trasera, imagen_interior,
        titulo_principal, texto_principal, textos_secundarios, estado
    }

    // 09 - Cambiar cualquier dato del formulario
    const cambiarValor = (campo, valor) => {
        const opciones = {
            marca: setMarca, modelo: setModelo, anio: setAnio,
            precio: setPrecio, tipo: setTipo, color: setColor,
            motorizacion: setMotorizacion, motor: setMotor,
            potencia_cv: setPotencia, cilindrada: setCilindrada,
            kilometraje: setKilometraje, transmision: setTransmision,
            traccion: setTraccion, aceleracion: setAceleracion,
            velocidad_max: setVelocidad,
            imagen_frontal_3_4: setFrontal34, imagen_trasera_3_4: setTrasera34,
            imagen_lateral: setLateral, imagen_frontal: setFrontal,
            imagen_trasera: setTrasera, imagen_interior: setInterior,
            titulo_principal: setTituloPrincipal, texto_principal: setTextoPrincipal,
            textos_secundarios: setTextos, estado: setEstado
        }

        if (opciones[campo]) opciones[campo](valor)
    }

    // 10 - Agregar un texto secundario
    const agregarTexto = () => {
        if (textos_secundarios.length >= MAX_TEXTOS) return

        setTextos([...textos_secundarios, {
            titulo: '', texto: '', archivo: null, url_imagen: null
        }])
    }

    // 11 - Modificar un texto secundario
    const cambiarTexto = (index, campo, valor) => {
        setTextos((anteriores) => anteriores.map((texto, i) =>
            i === index ? { ...texto, [campo]: valor } : texto
        ))
    }

    // 12 - Eliminar un texto secundario
    const eliminarTexto = (index) => {
        setTextos((anteriores) => anteriores.filter((_, i) => i !== index))
    }

    // 13 - Restablecer o cargar los datos de un vehículo
    const llenarFormulario = (auto = {}) => {
        setMarca(auto.marca ?? '')
        setModelo(auto.modelo ?? '')
        setAnio(auto.anio ?? '')
        setPrecio(auto.precio ?? '')
        setTipo(auto.tipo ?? '')
        setColor(auto.color ?? '')

        setMotorizacion(auto.motorizacion ?? '')
        setMotor(auto.motor ?? '')
        setPotencia(auto.potencia_cv ?? '')
        setCilindrada(auto.cilindrada ?? '')
        setKilometraje(auto.kilometraje ?? '')
        setTransmision(auto.transmision ?? '')
        setTraccion(auto.traccion ?? '')
        setAceleracion(auto.aceleracion ?? '')
        setVelocidad(auto.velocidad_max ?? '')

        setFrontal34(auto.imagen_frontal_3_4 ?? null)
        setTrasera34(auto.imagen_trasera_3_4 ?? null)
        setLateral(auto.imagen_lateral ?? null)
        setFrontal(auto.imagen_frontal ?? null)
        setTrasera(auto.imagen_trasera ?? null)
        setInterior(auto.imagen_interior ?? null)

        setTituloPrincipal(auto.titulo_principal ?? '')
        setTextoPrincipal(auto.texto_principal ?? '')

        setTextos(auto.textos_secundarios?.length
            ? auto.textos_secundarios
            : [{ titulo: '', texto: '', archivo: null, url_imagen: null }]
        )

        setEstado(auto.estado ?? 'Disponible')
    }

    // 14 - Retornar datos y funciones
    return [
        vehiculo, cambiarValor, cambiarTexto,
        agregarTexto, eliminarTexto, llenarFormulario
    ]
}
