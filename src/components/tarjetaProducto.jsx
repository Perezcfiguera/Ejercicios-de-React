import PropTypes from 'prop-types'; 

export const TarjetaProducto = (props) => {
 return (
    <div className="card" style={{width: "18rem"}}>
    <img src="https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1600417640708-DAFMFBNHV2IAO7C4Q4UE/art-mg-mclarenf1lm1.jpg" className="card-img-top" alt="..."/>
    <div className="card-body">
    <h5 className="card-title">{props.nombre}</h5>
    <p className="card-text">{props.precio}</p>
    <p className="card-text">{ props.disponible == true ? ('disponible') : ("no esta disponible") }</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
    </div>
    </div>
 )

 

}

TarjetaProducto.propTypes = {
    nombre: PropTypes.string,
    precio: PropTypes.number,
    disponible: PropTypes.bool,
 }

