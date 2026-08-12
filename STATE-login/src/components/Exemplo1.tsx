import { useState } from "react"

const Exemple1 = () =>{
    const[name, setName] = useState("")
    return(<>
        <h6> Exemplo UseState 1</h6>
        <p>
            Nome:
            <span>
                {name}
            </span>
        </p>
        <button
            onClick = {() => setName("Victor")}
            >
            Clique Aqui
        </button>
    </>)
}
export default Exemple1