import { useState } from 'react'
import axios from 'axios'
import '../../styles/Consultas.css'
import ListadoConsultas from '../UsuariosAdmin/ListadoConsultas'
import useConsultas from '../Hooks/useConsultas'

export default function Consultas() {
  const [consultaEditar, setConsultaEditar] = useState(null)

  const [datos, cambiarValor, llenarFormulario, limpiarFormulario] = useConsultas()

  function guardar(e) {
    e.preventDefault()

    const config = {
      headers: { Authorization: sessionStorage.getItem('token') }
    }

    const URL = 'http://localhost:3000/api/consultas'

    const peticion = consultaEditar
      ? axios.put(`${URL}/${consultaEditar.consulta_id}`, datos, config)
      : axios.post(URL, datos, config)

    peticion
      .then(() => {
        setConsultaEditar(null)
        limpiarFormulario()
        location.reload()
      })
      .catch(error => {
        console.error(error)
        alert(error.response?.data?.message || 'No se pudo guardar la consulta')
      })
  }

  function editarConsulta(consulta) {
    llenarFormulario(consulta)
    setConsultaEditar(consulta)
  }

  function cancelarEdicion() {
    setConsultaEditar(null)
    limpiarFormulario()
  }

  return (
    <main className="consulta">
      <div className="consulta__contenedor">
        <h1 className="consulta__intro">
          Haz tus consultas y te responderemos lo antes posible. Gracias por tu atención
        </h1>

        <section className="consulta__tarjeta" aria-labelledby="consulta-titulo">
          <form onSubmit={guardar}>
            <h2 id="consulta-titulo" className="consulta__titulo">
              {consultaEditar ? 'Editar consulta' : 'Consulta'}
            </h2>

            <div className="consulta__campos">
              <div className="consulta__campo consulta__campo--izq">
                <label htmlFor="consulta-nombre">Nombre</label>
                <input
                  id="consulta-nombre"
                  type="text"
                  disabled
                  value={datos.nombre}
                />
              </div>

              <div className="consulta__campo">
                <label htmlFor="consulta-correo">Correo electrónico</label>
                <input
                  id="consulta-correo"
                  type="email"
                  disabled
                  value={datos.correo_electronico}
                />
              </div>

              <div className="consulta__campo consulta__campo--izq">
                <label htmlFor="consulta-telefono">Teléfono</label>
                <input
                  id="consulta-telefono"
                  type="tel"
                  autoComplete="tel"
                  disabled={!!consultaEditar && !!consultaEditar.telefono}
                  value={datos.telefono}
                  onChange={e => cambiarValor('telefono', e.target.value)}
                />
              </div>

              <div className="consulta__campo">
                <label htmlFor="consulta-asunto">Asunto</label>
                <select
                  id="consulta-asunto"
                  value={datos.asunto}
                  onChange={e => cambiarValor('asunto', e.target.value)}
                >
                  {[
                    'Consultar por un auto',
                    'Financiación en cuotas',
                    'Envíos a todo el pais',
                    'Otro motivo'
                  ].map(asunto => (
                    <option key={asunto} value={asunto}>
                      {asunto}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="consulta__campo consulta__campo--mensaje">
              <label htmlFor="consulta-mensaje">Mensaje:</label>
              <textarea
                id="consulta-mensaje"
                required
                value={datos.mensaje}
                onChange={e => cambiarValor('mensaje', e.target.value)}
              />
            </div>

            <div className="consulta__acciones">
              <button type="submit" className="consulta__boton consulta__boton--enviar">
                {consultaEditar ? 'Guardar cambios' : 'Enviar consulta'}
              </button>

              <button
                type="button"
                onClick={cancelarEdicion}
                className="consulta__boton consulta__boton--cancelar"
              >
                {consultaEditar ? 'Cancelar edición' : 'Cancelar'}
              </button>
            </div>
          </form>
        </section>

        <section className="consulta__tarjeta consultas-lista" aria-labelledby="consultas-lista-titulo">
          <h2 id="consultas-lista-titulo" className="consulta__titulo">
            Tus consultas
          </h2>

          <ListadoConsultas onEditar={editarConsulta} />
        </section>
      </div>
    </main>
  )
}