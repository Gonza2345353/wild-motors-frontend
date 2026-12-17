
import { useEffect, useState } from 'react'
import axios from 'axios'
import '../../styles/Filtroprod.css'

import suvdeportivo from '../../imagenes/Filtrocategoria/suvdeportivo.png'
import sedan from '../../imagenes/Filtrocategoria/sedan.png'
import coupe from '../../imagenes/Filtrocategoria/coupe.png'
import descapotable from '../../imagenes/Filtrocategoria/descapotable.png'
import superdeportivo from '../../imagenes/Filtrocategoria/superdeportivo.png'

const API = 'http://localhost:3000/api/vehiculos'

const OPCIONES_VACIAS = {
    marcas: [],
    tipos: []
}

const FILTROS_VACIOS = {
    categoria: '',
    marcas: [],
    precioMinimo: '',
    precioMaximo: ''
}

const imagenesCategorias = {
    'SUV Deportivo': suvdeportivo,
    'Sedán': sedan,
    'Coupé': coupe,
    'Descapotable': descapotable,
    'SuperDeportivo': superdeportivo
}

export default function Filrosprod({ onCambios, onLimpiar }) {
    const [opciones, setOpciones] = useState(OPCIONES_VACIAS)
    const [filtros, setFiltros] = useState(FILTROS_VACIOS)

    useEffect(() => {
        axios.get(`${API}/opciones`)
            .then((res) => setOpciones(res.data))
            .catch((error) => console.error('Error al consultar opciones:', error))
    }, [])

    function cambiarFiltro(campo, valor) {
        const nuevosFiltros = {
            ...filtros,
            [campo]: valor
        }

        setFiltros(nuevosFiltros)
        onCambios(nuevosFiltros)
    }

    function cambiarMarca(id) {
        const marcas = filtros.marcas.includes(String(id))
            ? filtros.marcas.filter((marca) => marca !== String(id))
            : [...filtros.marcas, String(id)]

        cambiarFiltro('marcas', marcas)
    }

    function limpiarFiltros() {
        setFiltros({ ...FILTROS_VACIOS })
        onCambios({ ...FILTROS_VACIOS })
        onLimpiar?.()
    }

    return (
        <aside className="filtros" aria-label="Filtros de búsqueda">
            <form onSubmit={(e) => e.preventDefault()}>

                <fieldset className="filtros__grupo">
                    <legend className="filtros__titulo">Categoría</legend>

                    <div className="filtros__categorias">
                        {opciones.tipos.map((cat) => (
                            <label key={cat.id} className="filtros__opcion">
                                <input
                                    className="filtros__control"
                                    type="radio"
                                    name="categoria"
                                    value={cat.id}
                                    checked={String(filtros.categoria) === String(cat.id)}
                                    onChange={() => cambiarFiltro('categoria', String(cat.id))}
                                />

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

                    <div className="filtros__marcas" >
                        {opciones.marcas.map((marca) => (
                            <label key={marca.id} className="filtros__opcion" title={marca.des}>
                                <input
                                    className="filtros__control"
                                    type="checkbox"
                                    name="marca"
                                    value={marca.id}
                                    checked={filtros.marcas.includes(String(marca.id))}
                                    onChange={() => cambiarMarca(marca.id)}
                                />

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
                            <input
                                type="number"
                                min="0"
                                placeholder="USD"
                                value={filtros.precioMinimo}
                                onChange={(e) => cambiarFiltro('precioMinimo', e.target.value)}
                            />
                        </label>

                        <label>
                            <span>Máximo</span>
                            <input
                                type="number"
                                min="0"
                                placeholder="USD"
                                value={filtros.precioMaximo}
                                onChange={(e) => cambiarFiltro('precioMaximo', e.target.value)}
                            />
                        </label>
                    </div>
                </fieldset>

                <button
                    type="button"
                    className="filtros__limpiar"
                    onClick={limpiarFiltros}
                >
                    Limpiar filtros
                </button>

            </form>
        </aside>
    )
}
