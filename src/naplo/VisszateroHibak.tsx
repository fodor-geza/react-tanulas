import { visszateroHibak } from './naploAdatok'

function VisszateroHibak() {
	return(
		<section>
			<h2>Visszatérő hibák</h2>
			<ul className="hibak">
				{visszateroHibak.map((hiba) => (
					<li key={hiba.nev}>
						<span className="hiba-nev">{hiba.nev}</span>
						<code>{hiba.pelda}</code>
						<div className="strigulak" aria-label={`${hiba.elofordulasok.length} előfordulás`}>
							{hiba.elofordulasok.map((elem, index) => (
								<span className="strigula" key={index}>{elem}</span>
							))}
						</div>
					</li>
					
				))}
			</ul>
		</section>
	)
}

export default VisszateroHibak