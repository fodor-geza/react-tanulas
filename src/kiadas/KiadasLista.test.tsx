import { describe, it, expect, beforeEach } from 'vitest'
import KiadasLista  from './KiadasLista'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

beforeEach(() => {
	localStorage.clear()
})

describe('KiadasLista', () => {
	it('hozzáadás után megjelenik a tétel, és eltűnik az üres-szöveg', async () => {
		render(<KiadasLista />)

		expect(screen.getByText('Még nincs kiadás.')).toBeTruthy()

		await userEvent.type(screen.getByLabelText('Megnevezés'), 'Kenyér')
		await userEvent.type(screen.getByLabelText('Összeg'), '800')
		await userEvent.click(screen.getByRole('button', { name: 'Hozzáadás' }))
		
		expect(screen.queryByText('Még nincs kiadás.')).toBeNull()
		expect(screen.getByText('Kenyér')).toBeTruthy()
	})
	it('szerkesztés és mentés után az új megnevezés látszik', async () => {
		render(<KiadasLista />)

		await userEvent.type(screen.getByLabelText('Megnevezés'), 'Kenyér')
		await userEvent.type(screen.getByLabelText('Összeg'), '800')
		await userEvent.click(screen.getByRole('button', { name: 'Hozzáadás' }))
		await userEvent.click(screen.getByRole('button', { name: 'Szerkesztés' }))

		const tetel = screen.getByRole('listitem')
		const mezo = within(tetel).getByLabelText('Megnevezés')

		await userEvent.clear(mezo)
		await userEvent.type((mezo), 'Rozskenyér')
		await userEvent.click(screen.getByRole('button', { name: 'Mentés' }))
		
		expect(screen.getByText('Rozskenyér')).toBeTruthy()
		expect(screen.queryByText('Kenyér')).toBeNull()
	})
	it('mégse után a régi megnevezés marad', async () => {
		render(<KiadasLista />)

		await userEvent.type(screen.getByLabelText('Megnevezés'), 'Kenyér')
		await userEvent.type(screen.getByLabelText('Összeg'), '800')
		await userEvent.click(screen.getByRole('button', { name: 'Hozzáadás' }))
		await userEvent.click(screen.getByRole('button', { name: 'Szerkesztés' }))

		const tetel = screen.getByRole('listitem')
		const mezo = within(tetel).getByLabelText('Megnevezés')

		await userEvent.clear(mezo)
		await userEvent.type((mezo), 'Rozskenyér')
		await userEvent.click(screen.getByRole('button', { name: 'Mégse' }))
		
		expect(screen.getByText('Kenyér')).toBeTruthy()
		expect(screen.queryByText('Rozskenyér')).toBeNull()
	})
	it('az oldal újratöltése után a kiadás megmarad', async () => {
		const { unmount } = render(<KiadasLista />)

		await userEvent.type(screen.getByLabelText('Megnevezés'), 'Kenyér')
		await userEvent.type(screen.getByLabelText('Összeg'), '800')
		await userEvent.click(screen.getByRole('button', { name: 'Hozzáadás' }))
		
		unmount()
		render(<KiadasLista />)

		expect(screen.getByText('Kenyér')).toBeTruthy()
	})
	it('sérült mentett adat esetén üres listával indul', async () => {
		localStorage.setItem('kiadasok', '[{"id":')
		render(<KiadasLista />)
		
		expect(screen.getByText('Még nincs kiadás.')).toBeTruthy()
	})
})	