import type { NaploBejegyzes, Cella } from './tipusok'
import { napSorszam } from './datumok'

export function cellakKeszitese(bejegyzesek: NaploBejegyzes[]): Cella[] {
	const cellak: Cella[] = []
	for (const bejegyzes of bejegyzesek) {
		const nap = napSorszam(bejegyzes.datum)

		const talalat = cellak.find((cella) => cella.nap === nap && cella.modul === bejegyzes.modul)

		if (talalat !== undefined) {
			talalat.darab = talalat.darab + 1
		} else {
			cellak.push({ nap: nap, modul: bejegyzes.modul, darab: 1 })
		}
	}

	return cellak
}