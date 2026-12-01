import { MemoryRouter, Routes, Route, Link } from 'react-router-dom'
import Fooldal from './Fooldal'
import Rolunk from './Rolunk'
import Kapcsolat from './Kapcsolat'

function OldalValtoPelda() {
	return (
		<MemoryRouter>
			<br />
			<Link to="/">Főoldal</Link>
			<br />
			<Link to="/Rolunk">Rólunk</Link>
			<br />
			<Link to="/Kapcsolat">Kapcsolat</Link>
			<Routes>
				<Route path="/" element={<Fooldal />} />
				<Route path="/Rolunk" element={<Rolunk />} />
				<Route path="/Kapcsolat" element={<Kapcsolat />} />
			</Routes>
		</MemoryRouter>
	)
}

export default OldalValtoPelda