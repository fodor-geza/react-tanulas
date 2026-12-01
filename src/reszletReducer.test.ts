import { describe, it, expect } from 'vitest'
import { reszletReducer, kezdoAllapot } from './reszletReducer'

const pelda = { userId: 1, id: 1, title: 'Cím', body: 'Törzs' }

describe('reszletReducer', () => {
	it('az ujTorzs esemény a törzset módosítja, a címet nem', () => {
		const uj = reszletReducer(kezdoAllapot, { tipus: 'ujTorzs', torzs: 'szöveg' })

		expect(uj.ujTorzs).toBe('szöveg')
		expect(uj.ujCim).toBe('')
	})
	it('a hibaTortent esemény beírja az üzenetet', () => {
		const uj = reszletReducer(kezdoAllapot, { tipus: 'hibaTortent', uzenet: 'Hálózati hiba' })

		expect(uj.hiba).toBe('Hálózati hiba')
	})
	it('a sikeresMentes esemény bezárja a szerkesztést', () => {
		const szerkesztes = { ...kezdoAllapot, szerkesztesMod: true }
		const uj = reszletReducer(szerkesztes, {tipus: 'sikeresMentes'})

		expect(uj.szerkesztesMod).toBe(false)
	})
	it('a szerkesztesIndult esemény elindítja a szerkesztést', () => {
		const uj = reszletReducer(kezdoAllapot, {tipus: 'szerkesztesIndult', bejegyzes: pelda})

		expect(uj.ujTorzs).toBe(pelda.body)
		expect(uj.ujCim).toBe(pelda.title)
		expect(uj.szerkesztesMod).toBe(true)
	})
	it('a megse bezárja a szerkesztést', () => {
		const szerkesztes = { ...kezdoAllapot, szerkesztesMod: true }
		const uj = reszletReducer(szerkesztes, {tipus: 'megse'})

		expect(uj.szerkesztesMod).toBe(false)
	})
	it('az ujCim esemény a címet módosítja, a törzset nem', () => {
		const uj = reszletReducer(kezdoAllapot, { tipus: 'ujCim', cim: 'szöveg' })

		expect(uj.ujCim).toBe('szöveg')
		expect(uj.ujTorzs).toBe('')
	})

})