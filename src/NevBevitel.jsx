import { useState } from 'react'

function NevBevitel(){
	const [nev, setNev] = useState('')
	return (
		<>
			<br />
			<input value={nev} onChange={(event) => setNev(event.target.value)} maxLength={10}/>
			<button onClick={() => setNev('')}
				disabled={nev === ''}
			>
			Törlés
			</button>
			{nev === '' ? <p>Írd be a neved!</p> : <p>Szia, {nev}!</p>}
			<p>Karakterszám: {nev.length} / 10</p>
			{nev.length === 10 && <p>Elérted a maximumot!</p>}
		</>
	)
}

export default NevBevitel
