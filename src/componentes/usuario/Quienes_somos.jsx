
import '../../styles/Quienes_somos.css'
import quienes from '../../imagenes/complementarias/quienes.png'
import curaduria from '../../imagenes/complementarias/curaduria.jpg'
import identidad from '../../imagenes/complementarias/identidad.jpg'
import exclusividad from '../../imagenes/complementarias/exclusividad.jpg'

export default function Quienes_somos() {
  return (
    <main className="nosotros">
      {/* Escena principal */}
      <section className="nosotros__escena">
        <h1 className="nosotros__titulo">Sobre Nosotros</h1>

        <article className="nosotros__tarjeta">
          <h2 className="nosotros__tarjeta-titulo">Quienes Somos</h2>

          <p>
            Somos una concesionaria dedicada a la venta y reventa activa de autos deportivos de
            lujo.
          </p>

          <p>
            Nos encargamos de ayudar al cliente a recorrer su camino hacia la elección de su
            vehículo, además contamos con un equipo de asesoramiento que está activo las 24hs listo
            para responder cualquier consulta o darle asesoría personalizada a cada cliente.
          </p>
        </article>

        <div className="nosotros__foto">
          <img
            src={quienes}
            alt="Asesor de Wild Motors pensativo, con un signo de pregunta a su lado"
          />
        </div>
      </section>

      {/* Franja azul */}
      <div className="nosotros__franja" aria-hidden="true" />

      {/* Qué nos diferencia */}
      <section className="diferencias">
        <h2 className="diferencias__titulo">Que nos diferencia del resto</h2>

        <div className="diferencias__grilla">

          {/* Curaduría automotriz */}
          <article className="diferencia">
            <div className="diferencia__imagen">
              <img
                src={curaduria}
                alt="Vehículos deportivos seleccionados por Wild Motors"
              />
            </div>

            <h3 className="diferencia__titulo">Curaduría automotriz</h3>

            <p className="diferencia__texto">
              En Wild Motors, seleccionamos vehículos que destacan por su ingeniería, diseño y personalidad. Desde la elegancia de BMW hasta la exclusividad de Pagani, cada modelo representa una forma única de vivir la pasión por el automovilismo. Nuestra propuesta va más allá de ofrecer automóviles: buscamos acercarte a vehículos que transmiten valor, carácter y detalle en una experiencia extraordinaria.
            </p>
          </article>

          {/* Elección con identidad */}
          <article className="diferencia">
            <div className="diferencia__imagen">
              <img
                src={identidad}
                alt="Cliente eligiendo su auto"
              />
            </div>

            <h3 className="diferencia__titulo">Elección con identidad</h3>

            <p className="diferencia__texto">
              Cada conductor tiene sus propias preferencias: potencia, elegancia, innovación o un diseño capaz de captar todas las miradas. En Wild Motors, te ayudamos a explorar las opciones disponibles para encontrar el vehículo que mejor se adapte a tus expectativas. A través de nuestras consultas por correo electrónico, podés recibir orientación personalizada y descubrir un automóvil que conecte con tu forma de entender la conducción.
            </p>
          </article>

          {/* Exclusividad sin fronteras */}
          <article className="diferencia">
            <div className="diferencia__imagen">
              <img
                src={exclusividad}
                alt="Envío de vehículos a todo el país"
              />
            </div>

            <h3 className="diferencia__titulo">Exclusividad sin fronteras</h3>

            <p className="diferencia__texto">
              En Wild Motors, queremos que la distancia no limite tu búsqueda. Por eso, acercamos nuestra selección de vehículos deportivos y de lujo a clientes de toda Argentina, con un 50% de descuento en los envíos a todo el país. Además, atendemos tus consultas con inmediatez y dedicación personalizada para que encuentres el auto ideal para vos.
            </p>
          </article>

        </div>
      </section>
    </main>
  )
}
