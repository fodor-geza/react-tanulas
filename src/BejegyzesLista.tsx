import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import usePostok from './usePostok'
import Panel from './Panel'

function BejegyzesLista() {
	const lekeres = usePostok()
	const [kereses, setKereses] = useState('')
	const szurtLista = useMemo(() =>  {
		if (lekeres.allapot !== 'kesz') {
			return []
		}
		return lekeres.adat.filter((post) =>
			post.title.toLowerCase().includes(kereses.toLowerCase())
		)
	}, [lekeres, kereses])

	function ellenorzes(){
		if (lekeres.allapot === 'betoltes'){
			return '...Betöltés'
		} else if (lekeres.allapot === 'hiba') {
			return `Hiba történt: ${lekeres.uzenet}`
		} else if (lekeres.allapot === 'kesz'){
			return(
				<>
					{szurtLista.map((post) => (
						<Panel key={post.id} cim={post.title}>
							<Link to={`/bejegyzes/${post.id}`}>Megnyitás</Link>
						</Panel>
					))}
				</>
			)
		} else {
			const kimaradt: never = lekeres
			throw new Error(`Kezeletlen állapot: ${JSON.stringify(kimaradt)}`)
		}
	}
	
	return (
		<>
			<br />
			<Link to="/uj">Új bejegyzés létrehozása</Link>
			<br />
			<input value={kereses} onChange={(event) => setKereses(event.target.value)}/>
			<div> 
				<br />
				{ellenorzes()}
			</div>
		</>
	)
}

export default BejegyzesLista