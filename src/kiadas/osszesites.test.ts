import { describe, it, expect } from 'vitest'
import { kategoriankentiOsszeg } from './osszesites'
import type { KiadasTipus } from './kiadasTipusok'

const pelda: KiadasTipus = { id: 1,	megnevezes: 'tesztPélda',	osszeg: 10,	kategoria: 'Élelmiszer' }
const pelda2: KiadasTipus = { id: 2, megnevezes: 'tesztPélda2',	osszeg: 20,	kategoria: 'Élelmiszer' }
const pelda3: KiadasTipus = { id: 3, megnevezes: 'tesztPélda3',	osszeg: 30,	kategoria: 'Rezsi' }

describe('kategoriankentiOsszeg', () => {
	it('csak az adott kategória összege', () => {
		const lista = [pelda, pelda2, pelda3]
		expect(kategoriankentiOsszeg(lista, 'Élelmiszer')).toBe(30)
	})
	it('a kategóriában nincs tétel', () => {
		const lista = [pelda, pelda2, pelda3]
		expect(kategoriankentiOsszeg(lista, 'Szórakozás')).toBe(0)
	})
	it('üres listánál 0', () => {
		expect(kategoriankentiOsszeg([], 'Élelmiszer')).toBe(0)
	})
})	