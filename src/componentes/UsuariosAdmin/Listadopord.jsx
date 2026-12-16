
import '../../styles/Listadoprod.css'
import Filrosprod from '../usuario/Filtroprod'
import Tarjetas from './Tarjetas'
import { useState, useEffect } from 'react'
import axios from 'axios'

const URL_BASE = 'http://localhost:3000/api/vehiculos'

export default function Listadoprod({ admin = false, busqueda = '', onEditar }) {
  const [vehiculos, setVehiculos] = useState([])
  const [filtros, setFiltros] = useState({
    categoria: '',
    marcas: [],
    precioMinimo: '',
    precioMaximo: ''
  })
  const [motorizacion, setMotorizacion] = useState('todos')

  const config = {
    headers: {
      Authorization: localStorage.getItem('token')
    }
  }

  useEffect(() => {
    const params = admin ? {} : {
      tipo_id: filtros.categoria,
      marcas: filtros.marcas.join(','),
      precioMinimo: filtros.precioMinimo,
      precioMaximo: filtros.precioMaximo,
      motorizacion
    }

    axios.get(URL_BASE, { ...config, params })
      .then((res) => setVehiculos(res.data))
      .catch((error) => {
        console.error(error)
        alert(error.response?.data || 'No se pudieron cargar los vehículos')
      })
  }, [filtros, motorizacion, admin])

  function Eliminar(id) {
    if (!window.confirm('¿Estás seguro de eliminar este vehículo?')) return

    axios.delete(`${URL_BASE}/${id}`, config)
      .then(() => {
        axios.get(URL_BASE, config)
          .then((res) => setVehiculos(res.data))
      })
      .catch((error) => {
        console.error(error)
        alert('No se pudo eliminar el vehículo')
      })
  }

  const autosMostrar = admin
    ? vehiculos.filter((auto) =>
        auto.marca.toLowerCase().includes(busqueda.toLowerCase()) ||
        auto.modelo.toLowerCase().includes(busqueda.toLowerCase())
      )
    : vehiculos

  return (
    <main className={`listado ${admin ? 'listado--admin' : ''}`}>

      {!admin && (
        <header className="listado__encabezado">
          <h1 className="listado__titulo">
            Encuentra tu Auto acá y disfruta de las mejores ofertas
          </h1>
          <p className="listado__subtitulo">
            Elegí tu auto y recibilo en todo el país con una tasa de interés del 0%.
          </p>
        </header>
      )}

      <div className="listado__cuerpo">

        {!admin && (
          <Filrosprod
            onCambios={setFiltros}
            onLimpiar={() => setMotorizacion('todos')}
          />
        )}

        <section className="listado__resultados" aria-label="Autos disponibles">

          {!admin && (
            <div className="listado__barra">
              <label>
                <span className="listado__oculto">Tipo de motorización</span>
                <select
                  className="listado_select"
                  value={motorizacion}
                  onChange={(e) => setMotorizacion(e.target.value)}
                >
                  <option value="todos">Todos</option>
                  <option value="Eléctrico">Eléctricos</option>
                  <option value="Nafta">Nafteros</option>
                  <option value="Híbrido">Híbridos</option>
                </select>
              </label>
            </div>
          )}

          <div className="listado__panel">
            <div className="listado__grid">
              <Tarjetas
                autos={autosMostrar}
                admin={admin}
                onEditar={onEditar}
                onEliminar={Eliminar}
              />
            </div>
          </div>

        </section>
      </div>
    </main>
  )
}
