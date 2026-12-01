import type { CSSProperties } from 'react'
import { cellakKeszitese } from './racs'
import { naplo, honapok, modulok } from './naploAdatok'
import { napSorszam, napDatuma } from './datumok'

function NaploRacs() {
	const cellak = cellakKeszitese(naplo)
	const maxDarab = Math.max(...cellak.map((cella) => cella.darab))
	const napokSzama = new Set(cellak.map((cella) => cella.nap)).size
	const oszlopokSzama = Math.max(...cellak.map((cella) => cella.nap)) + 1
	const sorokSzama = modulok.length

	return(
		<div className="hero" style={{ '--oszlopok': oszlopokSzama, '--sorok': sorokSzama } as CSSProperties}>
			<div className="honapok">
				{honapok.map((honapCella) => (
					<span className="honap" key={honapCella.nev} style={{gridColumn: napSorszam(honapCella.kezdet) + 1}}>{honapCella.nev}</span>
				))}
			</div>
			<div className="modul-feliratok">
				{modulok.map((modul) => (
					<span className="modul-felirat" key={modul.szam} title={modul.nev}>M{modul.szam}</span>
				))}
			</div>
			<div className="naplo-racs" role="img" aria-label={`${naplo.length} session ${napokSzama} napon, 2026. augusztus és október között`}>
				{cellak.map((cella) => (
					<div className="nap" key={`${cella.nap}-${cella.modul}`} style={{gridRow: cella.modul, gridColumn: cella.nap + 1, opacity: 0.35 + 0.65 * (cella.darab - 1) / (maxDarab - 1)}} title={`${napDatuma(cella.nap).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' })} – ${cella.darab} session` } />
				))}
			</div>
		</div>
	)
}

export default NaploRacs