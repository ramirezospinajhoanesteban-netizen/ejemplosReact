import{useState,useEffect} from 'react'

function PostConEfecto(){
    const [mensajes,setMensajes] = useState(0)
    useEffect (() => {
        document.title= 'tienes ${mensajes} mensajes nuevos';
    },[mensajes])

    return (
        <div>
            <h2>Bandeja de Entrada</h2>
            <p>Mensajes sin leer:{mensajes}</p>
            <button onClick={()=>setMensajes(mensajes+1)}>Recibir nievo mensaje</button>
        </div>
    )
}

export default PostConEfecto;