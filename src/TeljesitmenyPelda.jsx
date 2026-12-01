import { useState, useMemo, useCallback } from 'react'
import GyerekGomb from './GyerekGomb'

function dragaSzamitas(n) {
	let osszeg = 0
	for (let i = 0; i < 300000000; i++) {
		osszeg += i % (n + 1)
	}
	return osszeg
}

function TeljesitmenyPelda() {
	const [szam, setSzam] = useState(2)
	const [nezetSzamlalo, setNezetSzamlalo] = useState(0)
	const eredmeny = useMemo(() => dragaSzamitas(szam), [szam])
	const gyerekKattintas = useCallback(() => {
		console.log('Gyerek gombra kattintottak')
	}, [])

	function novel() {
		setNezetSzamlalo((elozo) => elozo + 1)
	}

	return (
		<>
			<br />
			<input type="number" onChange={(event) => setSzam(Number(event.target.value))} />
			<button onClick={novel}>Egyéb frissítés</button>
			<GyerekGomb onKattint={gyerekKattintas} />
			<p>
				Szám: {szam}
				<br />
				Eredmény: {eredmeny}
				<br />
				Nézetszámláló: {nezetSzamlalo}
			</p>
		</>
	)
}

export default TeljesitmenyPelda
