
const Saludo = ({producto})=> {

    const {nombre , hayStock} = producto
return (
   
    <h1> {hayStock? <button> Disponible</button>: <button Disabled> ssssfa </button>}

    </h1>
)
}

export {Saludo}
