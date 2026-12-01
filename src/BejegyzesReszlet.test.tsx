import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import BejegyzesReszlet from './BejegyzesReszlet'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const pelda = { userId: 1, id: 1, title: 'Példa cím', body: 'Példa törzs' }
const masik = { userId: 2, id: 2, title: 'Másik példa cím', body: 'Másik példa törzs' }

function kirajzol() {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	})
	render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={['/bejegyzes/1']}>
				<Routes>
					<Route path="/bejegyzes/:id" element={<BejegyzesReszlet />} />
					<Route path="/bejegyzesek" element={<p>Lista oldal</p>} />
				</Routes>
			</MemoryRouter>
		</QueryClientProvider>
	)
	return queryClient
}

afterEach(() => {
	vi.unstubAllGlobals()
})

describe('BejegyzesReszlet', () => {
	it('betöltés közben jelzi a töltést, utána megjeleníti a bejegyzést', async () => {
		vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ json: async () => pelda }))

		kirajzol()

		expect(screen.getByText('...Betöltés')).toBeTruthy()
		expect(await screen.findByText('Példa cím')).toBeTruthy()
	})
	it('ha a fetch elbukik, a hibaüzenet jelenik meg', async () => {
		vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Nincs net')))

		kirajzol()

		expect(await screen.findByText('Hiba történt: Nincs net')).toBeTruthy()
	})
	it('a mentés után az új cím látszik, és az űrlap bezárul', async () => {
		const mentett = { ...pelda, title: 'Új cím' }

		const fetchMock = vi.fn()
			.mockResolvedValueOnce({ json: async () => pelda })
			.mockResolvedValueOnce({ json: async () => mentett })
		vi.stubGlobal('fetch', fetchMock)
		
		const queryClient = kirajzol()
		queryClient.setQueryData(['postok'], [pelda, masik])

		await userEvent.click(await screen.findByRole('button', { name: 'Szerkesztés' }))
		
		const cimMezo = screen.getByDisplayValue('Példa cím')
		await userEvent.clear(cimMezo)
		await userEvent.type(cimMezo, 'Új cím')

		await userEvent.click(screen.getByRole('button', { name: 'Mentés' })) 

		
		expect(await screen.findByText('Új cím')).toBeTruthy()
		expect(screen.queryByRole('button', { name: 'Mentés' })).toBeNull()
		expect(fetchMock).toHaveBeenCalledTimes(2)
		expect(fetchMock).toHaveBeenLastCalledWith(
			'https://jsonplaceholder.typicode.com/posts/1',
			expect.objectContaining({ method: 'PATCH', body: JSON.stringify({ title: 'Új cím', body: 'Példa törzs' }) })
		)
		expect(queryClient.getQueryData(['postok'])).toEqual([mentett, masik]) 
	})
	it('a törlés kiveszi a bejegyzést a listából, és visszanavigál', async () => {
		const fetchMock = vi.fn()
			.mockResolvedValueOnce({ json: async () => pelda })
			.mockResolvedValueOnce({ json: async () => ({}) })
		vi.stubGlobal('fetch', fetchMock)

		const queryClient = kirajzol()
		queryClient.setQueryData(['postok'], [pelda, masik])
		await userEvent.click(await screen.findByRole('button', { name: 'Törlés' }))
				
		expect(await screen.findByText('Lista oldal')).toBeTruthy()
		expect(queryClient.getQueryData(['postok'])).toEqual([masik])
		expect(fetchMock).toHaveBeenCalledTimes(2)
		expect(fetchMock).toHaveBeenLastCalledWith(
			'https://jsonplaceholder.typicode.com/posts/1',
			expect.objectContaining({ method: 'DELETE' }) 
		)
	})
})
