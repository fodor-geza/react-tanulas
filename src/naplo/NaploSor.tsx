import type { NaploBejegyzes } from './tipusok'

interface NaploSorProps {
	bejegyzes: NaploBejegyzes
}

function NaploSor({bejegyzes}: NaploSorProps) {
	return (
		<li>
			<span className="sorszam">{bejegyzes.sorszam}</span> 
			<span className="datum">{bejegyzes.datum.toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' })}</span>
			<span className="leckeCim">{bejegyzes.leckeCim}</span>
			{bejegyzes.javitasiKorok !== undefined && <span className="javitasiKorok">{bejegyzes.javitasiKorok}</span>}
		</li>
	)
}

export default NaploSor