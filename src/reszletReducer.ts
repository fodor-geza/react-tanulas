import type { Bejegyzes } from './bejegyzesTipusok'

type Esemeny =
	| { tipus: 'szerkesztesIndult'; bejegyzes: Bejegyzes }
	| { tipus: 'hibaTortent'; uzenet: string }
	| { tipus: 'sikeresMentes' }
	| { tipus: 'megse' }
	| { tipus: 'ujCim'; cim: string }
	| { tipus: 'ujTorzs'; torzs: string }
	
interface Allapot{
	hiba: string | null
	szerkesztesMod: boolean
	ujCim: string
	ujTorzs: string
}

export const kezdoAllapot: Allapot = {
	hiba: null,
	szerkesztesMod: false,
	ujCim: '',
	ujTorzs: ''
}

export function reszletReducer(allapot: Allapot, esemeny: Esemeny): Allapot {
	if (esemeny.tipus === 'szerkesztesIndult') {
		return {
			...allapot,
			szerkesztesMod: true,
			ujCim: esemeny.bejegyzes.title,
			ujTorzs: esemeny.bejegyzes.body,
		}
	} else if (esemeny.tipus === 'megse') {
		return { ...allapot, szerkesztesMod: false }
	} else if (esemeny.tipus === 'hibaTortent') {
		return { ...allapot, hiba: esemeny.uzenet }
	} else if (esemeny.tipus === 'sikeresMentes') {
		return { ...allapot, szerkesztesMod: false }
	} else if (esemeny.tipus === 'ujCim') {
		return { ...allapot, ujCim: esemeny.cim	}
	} else if (esemeny.tipus === 'ujTorzs') {
		return { ...allapot, ujTorzs: esemeny.torzs }		
	}
	else {
		const kimaradt: never = esemeny
		throw new Error(`Kezeletlen esemény: ${JSON.stringify(kimaradt)}`)
	}
}