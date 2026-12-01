import { useState, useRef } from 'react'

function RefPelda() {
	const inputRef = useRef(null)
	const kattintasokRef = useRef(0)
	const [szam, setSzam ] = useState(0)

	return (
		<>
			<br />
			<input ref={inputRef}/>
			<button onClick={() => inputRef.current.focus()}>Fókusz</button>
			<button onClick={() => {
				kattintasokRef.current += 1
				console.log(kattintasokRef.current)
			}}>Kattints</button>
			<button onClick={() => setSzam((elozo) => elozo + 1)}>Renderelés kiváltása</button>
			<p>Számláló: {kattintasokRef.current}, {szam}</p>
		</>
	)
}

export default RefPelda
