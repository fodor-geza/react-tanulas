import { useState, useReducer } from 'react'

interface Teendo{
	id: number
	szoveg: string
}

type Esemeny =
	| { tipus: 'hozzaad'; id: number; szoveg: string }
	| { tipus: 'torol'; id: number }
	| { tipus: 'mindTorol' }

function teendoReducer(lista: Teendo[], esemeny: Esemeny): Teendo[] {
	if (esemeny.tipus === 'hozzaad') {
		return [...lista, { id: esemeny.id, szoveg: esemeny.szoveg }]
	} else if (esemeny.tipus === 'torol') {
		return lista.filter((elem) => elem.id !== esemeny.id)
	} else if (esemeny.tipus === 'mindTorol') {
		return []	
	} else {
		const kimaradt: never = esemeny
		throw new Error(`Kezeletlen esemény: ${JSON.stringify(kimaradt)}`)
	}
}	

function TeendoLista() {
	const [nev, setNev] = useState('')
	const [lista, dispatch] = useReducer(teendoReducer, [])
	function hozzaad() {
		if (nev.trim() !== '') {
			dispatch({ tipus: 'hozzaad', id: Date.now(), szoveg: nev })
			setNev('')
		}
	}

	return (
		<>
			<br />
			<input value={nev} onChange={(event) => setNev(event.target.value)}/>
			<button onClick={hozzaad}
				disabled={nev === ''}
			>
			Hozzáadás
			</button>
			{lista.map((item) => (
				<div key={item.id}>
					{item.szoveg}
					<button onClick={() => dispatch({ tipus: 'torol', id: item.id})}>
						Törlés
					</button>
				</div>
			))}
			{lista.length === 0 && <p>Nincs még teendő</p>}
			{lista.length !== 0 &&
				<button onClick={() => dispatch({ tipus: 'mindTorol'})}>
					Összes törlése
				</button>
			}
			<br />
		</>
	)
}

export default TeendoLista
