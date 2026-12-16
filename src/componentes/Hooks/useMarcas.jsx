
import { useState } from 'react'

export default function useMarcas() {
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')

  const cambiarValor = (campo, valor) => {
    const opciones = {
      nombre: (valor) => setNombre(valor),
      descripcion: (valor) => setDescripcion(valor)
    }

    opciones[campo]?.(valor)
  }

  const llenarFormulario = (marca) => {
    setNombre(marca.nombre)
    setDescripcion(marca.descripcion || '')
  }

  const limpiarFormulario = () => {
    setNombre('')
    setDescripcion('')
  }

  return [
    { nombre, descripcion },
    cambiarValor,
    llenarFormulario,
    limpiarFormulario
  ]
}
