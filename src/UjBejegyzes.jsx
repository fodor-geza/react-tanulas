import { useState } from 'react'

function UjBejegyzes() {
	const [cim, setCim] = useState('')
	const [torzs, setTorzs] = useState('')
	const [eredmeny, setEredmeny] = useState(null)
	const [kuldes, setKuldes] = useState(false)
	const [hibaUzenet, setHibaUzenet] = useState(false)
	const cimHiba = cim.trim().length < 3 ? 'A cím legalább 3 karakter legyen' : ''
	const torzsHiba = torzs.trim().length < 10 ? 'A szöveg legalább 10 karakter legyen' : ''
	const formErvenyes = cimHiba === '' && torzsHiba === ''
	const [kuldesMegprobalva, setKuldesMegprobalva] = useState(false)

	async function kuldesKezelo(esemeny) {
		esemeny.preventDefault()
		setKuldesMegprobalva(true)
		if (!formErvenyes) {
			return
		}
		setKuldes(true)
		try {
			const valasz = await fetch('https://jsonplaceholder.typicode.com/posts', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ title: cim, body: torzs })
			})
			const adat = await valasz.json()
			setEredmeny(adat)
		} catch (hibaUzenet) {
			setHibaUzenet(hibaUzenet.message)
		} finally {
			setKuldes(false)
		}
	}

	function ellenorzes(){
		if (kuldes){
			return '...Küldés'
		} else if (hibaUzenet != '') {
			return `Hiba történt: ${hibaUzenet}`
		} else if (eredmeny === null) {
			return 'Még nincs küldött adat'
		} else {
			return(
				<>
					{eredmeny.id}, {eredmeny.title}, {eredmeny.body}
				</>
			)
		}
	}

	return (
		<>
			<br />
			<form onSubmit={kuldesKezelo}>
				<input value={cim} onChange={(event) => setCim(event.target.value)}/>
				{kuldesMegprobalva && !formErvenyes && cimHiba && <p>{cimHiba}</p>}
				<br />
				<textarea value={torzs} onChange={(event) => setTorzs(event.target.value)} />
				{kuldesMegprobalva && !formErvenyes && torzsHiba && <p>{torzsHiba}</p>}
				<br />
				<button type="submit" disabled={kuldesMegprobalva && !formErvenyes}>Küldés</button>
			</form>
			{ellenorzes()}
		</>
	)
}

export default UjBejegyzes