import type { AllapotTipus, EsemenyTipus } from './kiadasTipusok'

export const kezdoAllapot: AllapotTipus = {
	szuro: null,
	kiadasLista: []
}

export function kiadasReducer(allapot: AllapotTipus, esemeny: EsemenyTipus): AllapotTipus {
	if (esemeny.tipus === 'kiadasHozzaadva') {
		return { ...allapot, kiadasLista: [...allapot.kiadasLista, esemeny.kiadas]}
	} else if (esemeny.tipus === 'kiadasTorolve') {
		return { ...allapot, kiadasLista: allapot.kiadasLista.filter((elem) => elem.id !== esemeny.id)}
	} else if (esemeny.tipus === 'osszesTorolve') {
		return { ...allapot, kiadasLista: []}
	} else if (esemeny.tipus === 'szuroValtozott') {
		return {...allapot, szuro: esemeny.szuro}
	} else if (esemeny.tipus === 'kiadasModositva') {
		return { ...allapot, kiadasLista: allapot.kiadasLista.map((elem) => elem.id === esemeny.kiadas.id ? esemeny.kiadas : elem )}
	} else {
		const kimaradt: never = esemeny
		throw new Error(`Kezeletlen esemény: ${JSON.stringify(kimaradt)}`)
	}
}