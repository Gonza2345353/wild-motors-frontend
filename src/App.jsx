import './App.css'
import { Router, Switch, Route } from 'wouter'
import { useState } from 'react'

import Home from './componentes/usuario/Home'
import Header from './componentes/UsuariosAdmin/Header'
import Footer from './componentes/UsuariosAdmin/Footer'
import Login from './componentes/usuario/Login'
import Listadoprod from './componentes/UsuariosAdmin/Listadopord'
import Quienes_somos from './componentes/usuario/Quienes_somos'
import Consultas from './componentes/usuario/Consultas'
import Tendencias from './componentes/usuario/Tendencias'
import Vista_producto from './componentes/usuario/Vista_producto'

import Aside from './componentes/admin/Aside'
import Panel from './componentes/admin/Panel'
import ConsultasAdmin from './componentes/admin/Consultas'
import Vehiculos from './componentes/admin/Vehiculos'
import Usuarios from './componentes/admin/usuarios'


export default function App() {

  const [usuario] = useState(() => {
    const token = localStorage.getItem('token')
    const rol = localStorage.getItem('rol')
    if (!token || !rol) return null
    return { rol }
  })

  const [auto, setAuto] = useState(() => {
    const guardado = sessionStorage.getItem('autoSeleccionado')
    return guardado ? JSON.parse(guardado) : null
  })

  function seleccionarAuto(autoElegido) {
    setAuto(autoElegido)
    sessionStorage.setItem('autoSeleccionado', JSON.stringify(autoElegido))
  }

  return (
    <Router>

      {!usuario ? (

        <Login />

      ) : usuario.rol === 'cliente' ? (

        <>
          <Header />

          <Switch>
            <Route path="/" component={Home} />
            <Route path="/Modelos">
              <Listadoprod onSeleccionarAuto={seleccionarAuto} />
            </Route>
            <Route path="/Quienes_somos" component={Quienes_somos} />
            <Route path="/Consultas" component={Consultas} />
            <Route path="/Tendencias" component={Tendencias} />

            <Route path="/usuario/Vista_producto/:id">
              <Vista_producto auto={auto} />
            </Route>
            
            <Route>
              <h1>Página no encontrada</h1>
            </Route>
          </Switch>

          <Footer />
        </>

      ) : usuario.rol === 'admin' ? (

        <div className="admin">

          <Header admin={true} />

          <div className="admin__estructura">

            <Aside />

            <main className="admin__contenido">
              <Switch>
                <Route path="/" component={Panel} />
                <Route path="/admin/vehiculos" component={Vehiculos} />

                <Route path="/admin/vehiculos/:id/editar">
                  <h1>Editar vehículo</h1>
                </Route>

                <Route path="/admin/usuarios" component={Usuarios} />
                <Route path="/admin/consultas" component={ConsultasAdmin} />

                <Route>
                  <h1>Página no encontrada</h1>
                </Route>
              </Switch>
            </main>

          </div>
          <Footer />
        </div>

      ) : (

        <h1>Rol no autorizado</h1>

      )}

    </Router>
  )
}