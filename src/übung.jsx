/* import { useEffect, useState } from "react";


function App () {

const [users, setusers] = useState([])

 const ding = useEffect(()=>{
  
fetch("https://jsonplaceholder.typicode.com/users")
.then((res)=> res.json())
.then((data)=> setusers(data))
},[])


return(

    <div>

        {users.slice((0,3).map((user)=> {
            <p key={user.id}>{user.name} {user.email}</p>
        }))}


        <button onClick={ding}>reload</button>
    </div>
)
}*/

import { useEffect, useState } from "react";

/* import { useEffect, useState } from "react";

function App() {

    const [users, setusers] = useState([])
    const [state, setstate] = useState(false)
    const [error, seterror] = useState(null)
 
    const laden = () => (fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => setusers(data)))

    useEffect(()=>{
        laden()
    },[])

    return(

        <div>


        {users.slice(0,3).map(user => (
            <p key={user.id}>{user.name}</p>
        ))}

        <button onClick={laden}>reload</button>
        </div>
    )

}

export default App; */



function App () {

    const [users, setusers] = useState([])
    const [loading, setloading] = useState(false)
    const [error, seterror] = useState(null)

    const laden = async () => {
        seterror(null)
        setloading(true)
        

        try {

        const daten = await fetch("https://jsonplaceholder.typicode.com/users")

        if (!daten.ok) {throw new Error("fehlercode")}
        const li = await daten.json();
        setusers(li)}


        catch(err) {

            seterror ("fehler beim laden")
        } 

        finally {setloading (false)}
    }

    useEffect(()=> {

        laden()
    },[])

    return(

        <div>

            <p>{loading ? "...laden" : "fertig"}</p>

            {users.slice(0, 3).map(user=>
                <p key={user.id}>{user.name}</p>
            )}

            <p>{error}</p>
        </div>
    )
}                                                                            