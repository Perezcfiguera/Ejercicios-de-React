import PropTypes from 'prop-types'; 



export const BotonPersonalizado = (props) => {

    return (

   <div style={{display: 'flex'}}>
      <BotonPersonalizado  {props.texto} />

   </div>

    )


}

   BotonPersonalizado.propTypes = {
    texto: PropTypes.string,
    color: PropTypes.string,
    handleClick: PropTypes.function,
 }