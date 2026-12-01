import { MemoryRouter, Routes, Route } from 'react-router-dom'
import FelhasznaloListaNezet from './FelhasznaloListaNezet'
import FelhasznaloReszletNezet from './FelhasznaloReszletNezet'

function FelhasznaloBongeszo() {
	return (
		<MemoryRouter>
			<Routes>
				<Route path="/" element={<FelhasznaloListaNezet />} />
				<Route path="/felhasznalo/:id" element={<FelhasznaloReszletNezet />} />
			</Routes>
		</MemoryRouter>
	)
}

export default FelhasznaloBongeszo