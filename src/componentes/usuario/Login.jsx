
import '../../styles/Login.css'
import Logo from '../../imagenes/complementarias/Logo.png'
import axios from 'axios'
import useUsuario from '../Hooks/useUsuario'

export default function Login() {
  const [usuarioLogin, cambiarLogin] = useUsuario()
  const [usuarioRegistro, cambiarRegistro, limpiarRegistro] = useUsuario()

  const config = {
    headers: { Authorization: 48401155 }
  }

  const handleLogin = (e) => {
    e.preventDefault()

    axios.post(
      'http://localhost:3000/api/usuarios/login',
      {
        correo: usuarioLogin.correo,
        contrasena: usuarioLogin.contrasena
      },
      config
    )
      .then((respuesta) => {
        sessionStorage.setItem('token', respuesta.data.token)
        sessionStorage.setItem('rol', respuesta.data.rol)
        sessionStorage.setItem('nombre', respuesta.data.nombre)
        sessionStorage.setItem('correo', respuesta.data.correo)
        sessionStorage.setItem('usuario_id', respuesta.data.usuario_id)

        window.location.reload()
      })
      .catch((error) => {
        console.error(error)
        alert(error.response?.data || 'No se pudo iniciar sesión')
      })
  }

  const handleRegistro = (e) => {
    e.preventDefault()

    const datos = {
      nombre: usuarioRegistro.nombre,
      correo: usuarioRegistro.correo,
      contrasena: usuarioRegistro.contrasena
    }

    axios.post('http://localhost:3000/api/usuarios', datos, config)
      .then(() => {
        alert('Cuenta creada. Ya puedes iniciar sesión.')
        limpiarRegistro()
      })
      .catch((error) => {
        console.error(error)
        alert(error.response?.data || 'No se pudo crear la cuenta')
      })
  }

  return (
    <main className="login">
      <section className="login__lado login__lado--formulario">
        <h1 className="login__bienvenida">Bienvenido</h1>

        <form className="login__form" onSubmit={handleLogin}>
          <h2 className="login__titulo">Inicio de Sesión</h2>

          <div className="login__campo">
            <label htmlFor="login-correo">Correo:</label>
            <input
              id="login-correo"
              type="email"
              value={usuarioLogin.correo}
              onChange={(e) => cambiarLogin('correo', e.target.value)}
              required
            />
          </div>

          <div className="login__campo">
            <label htmlFor="login-contrasena">Contraseña:</label>
            <input
              id="login-contrasena"
              type="password"
              value={usuarioLogin.contrasena}
              onChange={(e) => cambiarLogin('contrasena', e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login__boton login__boton--oscuro">
            Continuar
          </button>
        </form>
      </section>

      <img className="login__logo" src={Logo} alt="Wild Motors" />

      <section className="login__lado login__lado--oscuro">
        <p className="login__invitacion">
          ¿No tenés una cuenta? Registrate aquí
        </p>

        <form className="login__form login__form--registro" onSubmit={handleRegistro}>
          <h2 className="login__titulo">Registrarse</h2>

          <div className="login__campo">
            <label htmlFor="registro-nombre">Nombre</label>
            <input
              id="registro-nombre"
              type="text"
              value={usuarioRegistro.nombre}
              onChange={(e) => cambiarRegistro('nombre', e.target.value)}
              required
            />
          </div>

          <div className="login__campo">
            <label htmlFor="registro-correo">Correo:</label>
            <input
              id="registro-correo"
              type="email"
              value={usuarioRegistro.correo}
              onChange={(e) => cambiarRegistro('correo', e.target.value)}
              required
            />
          </div>

          <div className="login__campo">
            <label htmlFor="registro-contrasena">Contraseña:</label>
            <input
              id="registro-contrasena"
              type="password"
              value={usuarioRegistro.contrasena}
              onChange={(e) => cambiarRegistro('contrasena', e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login__boton login__boton--claro">
            Continuar
          </button>
        </form>
      </section>
    </main>
  )
}
