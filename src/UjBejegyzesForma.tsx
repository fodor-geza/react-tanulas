import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import hibaSzoveg from './hibaSzoveg'
import type { SubmitEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { Bejegyzes } from './bejegyzesTipusok'

function UjBejegyzesForma() {
	const navigate = useNavigate()
	const [cim, setCim] = useState('')
	const [torzs, setTorzs] = useState('')
	const cimHiba = cim.trim().length < 3 ? 'A cím legalább 3 karakter legyen' : ''
	const torzsHiba = torzs.trim().length < 10 ? 'A szöveg legalább 10 karakter legyen' : ''
	const formErvenyes = cimHiba === '' && torzsHiba === ''
	const [kuldesMegprobalva, setKuldesMegprobalva] = useState(false)
	const queryClient = useQueryClient()

	const uj = useMutation({
		mutationFn: async (): Promise<Bejegyzes> => {
			const valasz = await fetch('https://jsonplaceholder.typicode.com/posts', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ title: cim, body: torzs })
			})
			return valasz.json()
		},
		onSuccess: (letrehozott) => {
			queryClient.setQueryData<Bejegyzes[]>(['postok'], (regi) => {
				if (regi === undefined) {
					return regi
				}
				return [...regi, letrehozott]
			})
			navigate('/bejegyzesek')
		},
		
	})

	function kuldesKezelo(esemeny: SubmitEvent<HTMLFormElement>) {
		esemeny.preventDefault()
		setKuldesMegprobalva(true)
		if (!formErvenyes) {
			return
		}
		uj.mutate()
	}

	function ellenorzes(){
		if (uj.isPending){
			return '...Küldés'
		} else if (uj.isError) {
			return `Hiba történt: ${hibaSzoveg(uj.error)}`
		} else {
			return null
		}
	}

	return (
		<>
			<br />
			<form onSubmit={kuldesKezelo}>
				<label>
					<span>Cím</span>
					<input value={cim} onChange={(event) => setCim(event.target.value)}/>
				</label>
				{kuldesMegprobalva && !formErvenyes && cimHiba && <p>{cimHiba}</p>}
				<br />
				<label>
					<span>Szöveg</span>
					<textarea value={torzs} onChange={(event) => setTorzs(event.target.value)} />
				</label>
				{kuldesMegprobalva && !formErvenyes && torzsHiba && <p>{torzsHiba}</p>}
				<br />
				<button type="submit" disabled={kuldesMegprobalva && !formErvenyes}>Küldés</button>
			</form>
			{ellenorzes()}
		</>
	)
}

export default UjBejegyzesForma

