
import {Link, Outlet} from "react-router-dom"

function Layout () {



return(

    <div className="side">

        <h3>Sidebar</h3>

        <Link to="/">home</Link>
        <Link to="/dashboard">dashboard</Link>

        <Outlet />
    </div>
)
}

export default Layout

