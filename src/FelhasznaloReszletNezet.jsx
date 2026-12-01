import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

function FelhasznaloReszletNezet() {
	const [felhasznalo, setFelhasznalo] = useState(null)
	const [betoltes, setBetoltes] = useState(true)
	const [hiba, setHiba] = useState(null)
	const { id } = useParams()

	useEffect(() => {
		async function betoltEgyFelhasznalot() {
			try {
				const valasz = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
				const adat = await valasz.json()
				setFelhasznalo(adat)
			} catch (hibaUzenet) {
				setHiba(hibaUzenet.message)
			} finally {
				setBetoltes(false)
			}
		}
		betoltEgyFelhasznalot()
	}, [id])

	function ellenorzes(){
		if (betoltes){
			return '...Betöltés'
		} else if (hiba !== null) {
			return `Hiba történt: ${hiba}`
		} else {
			return(
				<>
					<br />
					{felhasznalo.name} 
					<br />
					{felhasznalo.email} 
					<br />
					{felhasznalo.phone} 
					<br />
					{felhasznalo.company.name}
					<br />
					<Link to="/">Vissza a listához</Link>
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

export default FelhasznaloReszletNezet