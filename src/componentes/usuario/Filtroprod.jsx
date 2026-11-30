import { useEffect, useState } from 'react'
import axios from 'axios'
import '../../styles/Filtroprod.css'

import suvdeportivo from '../../imagenes/Filtrocategoria/suvdeportivo.png'
import sedan from '../../imagenes/Filtrocategoria/sedan.png'
import coupe from '../../imagenes/Filtrocategoria/coupe.png'
import descapotable from '../../imagenes/Filtrocategoria/descapotable.png'
import superdeportivo from '../../imagenes/Filtrocategoria/superdeportivo.png'

const imagenesCategorias = {
  'SUV Deportivo': suvdeportivo,
  'Sedán': sedan,
  'Coupé': coupe,
  'Descapotable': descapotable,
  'SuperDeportivo': superdeportivo
}

export default function Filrosprod({ onCambios, onLimpiar }) {
  const [categorias, setCategorias] = useState([])
  const [marcas, setMarcas] = useState([])

  const config = {
    headers: { Authorization: localStorage.getItem('token') }
  }

  useEffect(() => {
    axios.get('http://localhost:3000/api/tipo-vehiculo', config)
      .then((res) => setCategorias(res.data.tipo_vehiculos))
      .catch((error) => console.error(error))

    axios.get('http://localhost:3000/api/marcas', config)
      .then((res) => setMarcas(res.data.marcas))
      .catch((error) => console.error(error))
  }, [])

  function leerFiltros(e) {
    const datos = new FormData(e.currentTarget)
    onCambios({
      categoria: datos.get('categoria'),
      marcas: datos.getAll('marca'),
      precioMinimo: datos.get('precio-minimo'),
      precioMaximo: datos.get('precio-maximo')
    })
  }

  function limpiarFiltros() {
    onCambios({categoria: '', marcas: [], precioMinimo: '', precioMaximo: ''})
    onLimpiar?.()
  }

  return (
    <aside className="filtros" aria-label="Filtros de búsqueda">
      <form onChange={leerFiltros} onReset={limpiarFiltros}>

        <fieldset className="filtros__grupo">
          <legend className="filtros__titulo">Categoría</legend>

          <div className="filtros__categorias">
            {categorias.map((cat) => (
              <label key={cat.tipo_id} className="filtros__opcion">
                <input className="filtros__control" type="radio" name="categoria" value={cat.tipo_id} />
                <span className="filtros__tile">
                  <img src={imagenesCategorias[cat.nombre]} alt="" />
                  <span>{cat.nombre}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="filtros__grupo">
          <legend className="filtros__titulo">Marca</legend>

          <div className="filtros__marcas">
            {marcas.map((marca) => (
              <label key={marca.marca_id} className="filtros__opcion">
                <input className="filtros__control" type="checkbox" name="marca" value={marca.marca_id} />
                <span className="filtros__chip">{marca.nombre}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="filtros__grupo">
          <legend className="filtros__titulo">Precio</legend>

          <div className="filtros__precio">
            <label>
              <span>Mínimo</span>
              <input type="number" name="precio-minimo" min="0" placeholder="USD" />
            </label>

            <label>
              <span>Máximo</span>
              <input type="number" name="precio-maximo" min="0" placeholder="USD" />
            </label>
          </div>
        </fieldset>

        <button type="reset" className="filtros__limpiar">
          Limpiar filtros
        </button>

      </form>
    </aside>
  )
}