
import { useState } from 'react'

export default function useConsultas() {
  const [datos, setDatos] = useState({
    nombre: sessionStorage.getItem('nombre') || '',
    correo_electronico: sessionStorage.getItem('correo') || '',
    telefono: '',
    asunto: 'Consultar por un auto',
    mensaje: ''
  })

  function cambiarValor(campo, valor) {
    setDatos(anteriores => ({
      ...anteriores,
      [campo]: valor
    }))
  }

  function llenarFormulario(consulta) {
    setDatos({
      nombre: consulta.nombre || sessionStorage.getItem('nombre') || '',
      correo_electronico: consulta.correo_electronico || sessionStorage.getItem('correo') || '',
      telefono: consulta.telefono || '',
      asunto: consulta.asunto || 'Consultar por un auto',
      mensaje: consulta.mensaje || ''
    })
  }

  function limpiarFormulario() {
    setDatos({
      nombre: sessionStorage.getItem('nombre') || '',
      correo_electronico: sessionStorage.getItem('correo') || '',
      telefono: '',
      asunto: 'Consultar por un auto',
      mensaje: ''
    })
  }

  return [datos, cambiarValor, llenarFormulario, limpiarFormulario]
}
