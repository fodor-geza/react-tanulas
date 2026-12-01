import { useState } from 'react'

function LathatosagiPelda() {
	const [lathato, setLathato] = useState(true)

	return (
		<>
			<br />
			{lathato && <p>Ez egy elrejthető szöveg</p>}
			<button onClick={() => setLathato((elozoErtek) => !elozoErtek)}>
				{lathato ? 'Elrejtés' : 'Megjelenítés'}
			</button>
			<button onClick={() => setLathato(true)}
				disabled={lathato}
			>
			Mindig megjelenít
			</button>
		</>
	)
}

export default LathatosagiPelda
