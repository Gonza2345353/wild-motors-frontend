
import { useState } from 'react'

export default function useUsuario() {
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')

  const cambiarValor = (campo, valor) => {
    const opciones = {
      nombre: (valor) => setNombre(valor),
      correo: (valor) => setCorreo(valor),
      contrasena: (valor) => setContrasena(valor)
    }

    opciones[campo]?.(valor)
  }

  const limpiarFormulario = () => {
    setNombre('')
    setCorreo('')
    setContrasena('')
  }

  return [
    { nombre, correo, contrasena },
    cambiarValor,
    limpiarFormulario
  ]
}
