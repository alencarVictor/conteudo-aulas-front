import { useState, type ChangeEvent } from "react"
interface MyData{
    name: string
    email: string
}

const Exemple2 = () => {
    const[data, setData] = useState<MyData>({
        name: "",
        email: ""
    })

    const handleChange = (e: ChangeEvent<HTMLInputElement>) =>{
        const {name, value} = e.target
        setData({
            ...data,
            [name]: value
        })
    }
    return(<form>
                <h4>Form</h4>
                <label htmlFor = "name">
                    Name<br/>
                        <input onChange={handleChange} value={data.name} type= "text" name="name"/>
                </label>
                <br />
                <label htmlFor="email">
                    Email <br />
                         <input onChange={handleChange} value={data.email} type="text" name="email"/>
                </label>
                <br />
                <button type="submit">Enviar</button>
                <div>
                    <p>Nome: {data.name}</p>
                    <p>Email: {data.email}</p>

                </div>
    </form>
    )
}

export default Exemple2