import { useReducer } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import Panel from './Panel'
import hibaSzoveg from './hibaSzoveg'
import type { SubmitEvent } from 'react'
import { reszletReducer, kezdoAllapot } from './reszletReducer'
import usePoszt from './usePoszt'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { Bejegyzes } from './bejegyzesTipusok'

function BejegyzesReszlet() {
	const [allapot, dispatch] = useReducer(reszletReducer, kezdoAllapot)
	const { hiba, szerkesztesMod, ujCim, ujTorzs } = allapot
	const { id } = useParams()
	const navigate = useNavigate()
	const lekeres = usePoszt(id)
	const queryClient = useQueryClient()

	const mentes = useMutation({
		mutationFn: async (): Promise<Bejegyzes> => {
			const valasz = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ title: ujCim, body: ujTorzs })
			})
			return valasz.json()
		},
		onSuccess: (mentett) => {
			queryClient.setQueryData(['poszt', id], mentett)
			queryClient.setQueryData<Bejegyzes[]>(['postok'], (regi) => {
				if (regi === undefined) {
					return regi
				}
				return regi.map((ertek) => ertek.id === mentett.id ? mentett : ertek)
			})
			dispatch({ tipus: 'sikeresMentes' })
		},
		onError: (elkapott) => {
			dispatch({ tipus: 'hibaTortent', uzenet: hibaSzoveg(elkapott) })
		},
	})

	const torles = useMutation({
		mutationFn: async (): Promise<void> => {
			await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
				method: 'DELETE'
			})
		},
		onSuccess: () => {
			queryClient.setQueryData<Bejegyzes[]>(['postok'], (regi) => {
				if (regi === undefined) {
					return regi
				}
				return regi.filter((ertek) => ertek.id !== Number(id))
			})
			navigate('/bejegyzesek')
		},
		onError: (elkapott) => {
			dispatch({ tipus: 'hibaTortent', uzenet: hibaSzoveg(elkapott) })
		},
	})

	function ellenorzes(){
		if (lekeres.allapot === 'betoltes'){
			return '...Betöltés'
		} else if (lekeres.allapot === 'hiba') {
			return `Hiba történt: ${lekeres.uzenet}`
		} else if (lekeres.allapot === 'kesz'){
			return(
				<>
					<br />
					<Panel cim={lekeres.adat.title}>
						{lekeres.adat.body}
						<br />
						{!szerkesztesMod && (
							<div>
								<button onClick={() => dispatch({ tipus: 'szerkesztesIndult', bejegyzes: lekeres.adat})}>Szerkesztés</button>
								<button onClick={torlesKezelo}>Törlés</button>
							</div>
						)}
						<br />
						<Link to="/bejegyzesek">Vissza a listához</Link>
						{hiba !== null && <p>{hiba}</p>}
					</Panel>
				</>
			)
		}
	}

	function mentesKezelo(esemeny: SubmitEvent<HTMLFormElement>) {
		esemeny.preventDefault()
		mentes.mutate()
	}

	function torlesKezelo() {
		torles.mutate()
	}

	return (
		<div>
			<br /> 
			{szerkesztesMod && (
				<form onSubmit={mentesKezelo}>
					<input value={ujCim} onChange={(event) => dispatch({ tipus: 'ujCim', cim: event.target.value})}/>
					<br />
					<textarea value={ujTorzs} onChange={(event) => dispatch({ tipus: 'ujTorzs', torzs: event.target.value})}/>
					<br />
					<button type="submit">Mentés</button>
					<button type="button" onClick={() => dispatch({ tipus: 'megse'})}>Mégse</button>
				</form>
			)}
			<br />
			{ellenorzes()}
		</div>
	)

}

export default BejegyzesReszlet