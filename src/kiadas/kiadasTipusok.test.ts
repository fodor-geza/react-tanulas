import { describe, it, expect } from 'vitest'
import { kiadasE } from './kiadasTipusok'
import type { KiadasTipus } from './kiadasTipusok'

const pelda: KiadasTipus = { id: 1,	megnevezes: 'tesztPélda',	osszeg: 1,	kategoria: 'Élelmiszer' }

describe('kiadasE', () => {
	it('egy jó kiadást elfogad', () => {
		expect(kiadasE(pelda)).toBe(true)
	})
	it('a szöveges összeget elutasítja', () => {
		const rossz = { ...pelda, osszeg: '800' }
		expect(kiadasE(rossz)).toBe(false)
	})
	it('a kiadás null', () => {
		expect(kiadasE(null)).toBe(false)
	})
	it('egy szöveget elutasít', () => {
		expect(kiadasE('Kenyér')).toBe(false)
	})
	it('egy számot elutasít', () => {
		expect(kiadasE(42)).toBe(false)
	})
	it('ismeretlen kategória', () => {
		const rossz = { ...pelda, kategoria: 'Utazás' }
		expect(kiadasE(rossz)).toBe(false)
	})
	it('hiányzó összeg', () => {
		const hibasPelda = { id: 1, megnevezes: 'tesztPélda', kategoria: 'Élelmiszer' }
		expect(kiadasE(hibasPelda)).toBe(false)
	})
})	