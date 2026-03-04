import { useState } from "react";

function BotonLike(){
    const [likes, setLikes]=useState(0);
    const darLikes =() =>{
        setLikes(likes+1);
    }
    return(
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <h2>post:¿La Pizza con piña es buena? </h2>
          <button onClick={darLikes} style={{fontSize:'20px', padding:'10px'}}>Me gusta({likes})</button>
          {likes >10 && <p>¡wow,esto se esta volviendo viral!</p>}
        </div>
    )
}

export default BotonLike