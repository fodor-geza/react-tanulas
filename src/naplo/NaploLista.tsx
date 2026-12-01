import { naplo, modulok } from './naploAdatok'
import './NaploLista.css'
import NaploSor from './NaploSor'
import NaploRacs from './NaploRacs'
import VisszateroHibak from './VisszateroHibak'
import utolsoElem from './segedek'

function NaploLista() {
	const sessionokSzama = naplo.length
	const modulokSzama = modulok.length
	const utolsoBejegyzes = utolsoElem(naplo)
	const utolsoDatum = utolsoBejegyzes === undefined ? 'Nincs bejegyzés' : utolsoBejegyzes.datum.toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' })

	return(
		<div className="naplo">
			<h1>React-napló</h1>
			<p>{sessionokSzama} session, {modulokSzama} modul, 2026. aug. 10. – {utolsoDatum}</p>
			<div className="hero-sav">
				<NaploRacs />
			</div>
			{modulok.map((modul) => (
				<section key={modul.szam}>
					<h2>Modul {modul.szam} – {modul.nev}</h2>
					<ol className="naplo-lista">
						{naplo.filter((bejegyzes) => bejegyzes.modul === modul.szam ).map((item) => (
							<NaploSor key={item.sorszam} bejegyzes={item} />
						))}
					</ol>
				</section>
			))}
			<VisszateroHibak />
		</div>
	)
}

export default NaploLista