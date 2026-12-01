import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TeendoLista from './TeendoLista'

describe('TeendoLista', () => {
	it('a beírt teendő a Hozzáadás gomb után megjelenik a listában', async () => {
		render(<TeendoLista />)

		await userEvent.type(screen.getByRole('textbox'), 'Tej')
		await userEvent.click(screen.getByRole('button', { name: 'Hozzáadás' }))

		expect(screen.getByText('Tej')).toBeTruthy()
	})
	it('a hozzáadott teendő a Törlés gombra kattintva eltűnik', async () => {
		render(<TeendoLista />)

		await userEvent.type(screen.getByRole('textbox'), 'Tej')
		await userEvent.click(screen.getByRole('button', { name: 'Hozzáadás' }))
		await userEvent.click(screen.getByRole('button', { name: 'Törlés' }))

		expect(screen.queryByText('Tej')).toBeNull()
		expect(screen.getByText('Nincs még teendő')).toBeTruthy()
	})
	it('két teendő hozzáadása után az Összes törlése gomb mindkettőt eltávolítja', async () => {
		render(<TeendoLista />)

		await userEvent.type(screen.getByRole('textbox'), 'Tej')
		await userEvent.click(screen.getByRole('button', { name: 'Hozzáadás' }))
		await userEvent.type(screen.getByRole('textbox'), 'Kifli')
		await userEvent.click(screen.getByRole('button', { name: 'Hozzáadás' }))
		
		await userEvent.click(screen.getByRole('button', { name: 'Összes törlése' }))

		expect(screen.queryByText('Tej')).toBeNull()
		expect(screen.queryByText('Kifli')).toBeNull()
		expect(screen.queryByRole('button', { name: 'Összes törlése' })).toBeNull()
	})
})
