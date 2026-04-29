

import { Outlet, Link } from "react-router-dom"

function Dashboard ({vermögen}) {


    return(

        <div className="fn">

            <p>wähle einen Link</p>

             <p>vermögen:            {vermögen}</p>
            
            <Link to="profile">profile</Link>
            <Link to="settings">einstelungen</Link>


            <Outlet/>
        </div>
    )
}

export default Dashboard