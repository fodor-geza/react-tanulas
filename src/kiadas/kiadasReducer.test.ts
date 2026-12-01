import { describe, it, expect } from 'vitest'
import { kiadasReducer, kezdoAllapot } from './kiadasReducer'
import type { KiadasTipus, AllapotTipus } from './kiadasTipusok'

const pelda: KiadasTipus = { id: 1,	megnevezes: 'tesztPélda',	osszeg: 1,	kategoria: 'Élelmiszer' }
const pelda2: KiadasTipus = { id: 2,	megnevezes: 'tesztPélda2',	osszeg: 1,	kategoria: 'Élelmiszer' }

describe('kiadasReducer', () => {
	it('a hozzáadott kiadás bekerül a listába', () => {
		const uj = kiadasReducer(kezdoAllapot, {tipus: 'kiadasHozzaadva', kiadas: pelda})

		expect(uj.kiadasLista).toEqual([pelda])
	})
	it('a hozzáadott kiadás bekerül a már nem üres listába', () => {
		const regi = { ...kezdoAllapot, kiadasLista: [pelda] }
		const uj = kiadasReducer(regi, {tipus: 'kiadasHozzaadva', kiadas: pelda2})
		expect(uj.kiadasLista).toEqual([pelda, pelda2])
	})
	it('a kiadás törlésénél egy elem törlődik', () => {
		const kiinduloLista = { ...kezdoAllapot, kiadasLista: [pelda, pelda2] }
		const uj = kiadasReducer(kiinduloLista, {tipus: 'kiadasTorolve', id: 2})	
		expect(uj.kiadasLista).toEqual([pelda])
	})
	it('a összes törlésénél az összes elem törlődik', () => {
		const kiinduloLista = { ...kezdoAllapot, kiadasLista: [pelda] }
		const uj = kiadasReducer(kiinduloLista, {tipus: 'osszesTorolve'})	
		expect(uj.kiadasLista).toEqual([])
	})
	it('a szűrő átvált a kiválasztott kategóriára, a lista pedig megmarad', () => {
		const kiinduloLista = { ...kezdoAllapot, kiadasLista: [pelda] }
		const uj = kiadasReducer(kiinduloLista, {tipus: 'szuroValtozott', szuro: 'Rezsi'})
		expect(uj.szuro).toBe('Rezsi')
		expect(uj.kiadasLista).toEqual([pelda])
	})
	it('a szűrő kikapcsolható', () => {
		const kiinduloSzuro: AllapotTipus = { ...kezdoAllapot, kiadasLista: [pelda], szuro: 'Rezsi' }
		const uj = kiadasReducer(kiinduloSzuro, {tipus: 'szuroValtozott', szuro: null})
		expect(uj.szuro).toBe(null)
	})
	it('a kiadás módosítható', () => {
		const modositott: KiadasTipus = { ...pelda, osszeg: 9999 }
		const kiinduloLista = { ...kezdoAllapot, kiadasLista: [pelda, pelda2] }
		const uj = kiadasReducer(kiinduloLista, {tipus: 'kiadasModositva', kiadas: modositott})	
		expect(uj.kiadasLista).toEqual([modositott, pelda2])
	})
})	