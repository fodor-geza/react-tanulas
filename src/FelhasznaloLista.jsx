import { useState, useEffect } from 'react'

function FelhasznaloLista() {
	const [felhasznalok, setFelhasznalok] = useState([])
	const [betoltes, setBetoltes] = useState(true)
	const [hibaUzenet, setHibaUzenet] = useState(false)

	useEffect(() => {
		async function betoltAdatok(){
			try {
				const valasz = await fetch('https://jsonplaceholder.typicode.com/users')
				const adat = await valasz.json()
				setFelhasznalok(adat)
			} catch (hibaUzenet) {
				setHibaUzenet(hibaUzenet.message)
			} finally {
				setBetoltes(false)
			}
		}
		betoltAdatok()
	}, [])

	function ellenorzes(){
		if (betoltes){
			return '...Betöltés'
		} else if (hibaUzenet != '') {
			return `Hiba történt: ${hibaUzenet}`
		} else {
			return(
				<>
					{felhasznalok.map((item) => (
						<div key={item.id}>
							{item.name}, {item.email}
						</div>
					))}
				</>
			)
		}
	}

	return (
		<div> 
			<br />
			{ellenorzes()}
		</div>
	)
}

export default FelhasznaloLista