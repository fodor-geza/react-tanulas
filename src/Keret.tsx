import { Link, Outlet } from 'react-router-dom'
import './Keret.css'

function Keret() {
	return (
		<>
			<header className="keret-fejlec">
				<Link to="/">← Főoldal</Link>
			</header>
			<Outlet/>
		</>
	)
}

export default Keret