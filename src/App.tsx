import { BrowserRouter, Routes, Route } from 'react-router-dom'
import BejegyzesLista from './BejegyzesLista'
import BejegyzesReszlet from './BejegyzesReszlet'
import UjBejegyzesForma from './UjBejegyzesForma'
import KiadasLista from './kiadas/KiadasLista'
import NaploLista from './naplo/NaploLista'
import Nyitolap from './Nyitolap'
import Keret from './Keret'

function App() {
	return (
		<BrowserRouter basename={import.meta.env.BASE_URL}>
			<Routes>
				<Route path="/" element={<Nyitolap />} />
				<Route element={<Keret />}>
					<Route path="/bejegyzesek" element={<BejegyzesLista />} />
					<Route path="/bejegyzes/:id" element={<BejegyzesReszlet />} />
					<Route path="/uj" element={<UjBejegyzesForma />} />
					<Route path="/kiadasok" element={<KiadasLista />} />
					<Route path="/naplo" element={<NaploLista />} />
				</Route>
			</Routes>
		</BrowserRouter>
	)
}
export default App