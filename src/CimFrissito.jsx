import { useState, useEffect } from 'react'

function CimFrissito() {
	const [szamlalo, setSzamlalo] = useState(0)

	function novel() {
		setSzamlalo((elozo) => elozo + 1)
	}

	useEffect(() => {
		document.title = "Számláló: " + szamlalo
	}, [szamlalo])

	return (
		<>
			<br />
			<button onClick={novel}>Növelés</button>
			<p>Számláló: {szamlalo}</p>
		</>
	)
}

export default CimFrissito
