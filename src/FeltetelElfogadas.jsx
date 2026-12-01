import { useState } from 'react'

function FeltetelElfogadas() {
	const [elfogadva, setElfogadva] = useState(false)

	return (
		<>
			<br />
			<input type="checkbox" checked={elfogadva} onChange={(event) => setElfogadva(event.target.checked)} />
			<button disabled={!elfogadva}>Folytatás</button>
			{elfogadva ? <p>Feltételek elfogadva</p> : <p>Kérlek, fogadd el a feltételeket!</p>}
		</>
	)
}

export default FeltetelElfogadas
