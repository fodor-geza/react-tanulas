import type { Bejegyzes, Lekeres } from './bejegyzesTipusok'
import { useQuery } from '@tanstack/react-query'
import hibaSzoveg from './hibaSzoveg'

function usePostok(): Lekeres<Bejegyzes[]> {
	const eredmeny = useQuery({
		queryKey: ['postok'],
		queryFn: async (): Promise<Bejegyzes[]> => {
			const valasz = await fetch('https://jsonplaceholder.typicode.com/posts')
			return valasz.json()
		},
		staleTime: 60 * 1000,
	})

	if (eredmeny.status === 'pending') {
		return { allapot: 'betoltes' }
	}
	if (eredmeny.status === 'error') {
		return { allapot: 'hiba', uzenet: hibaSzoveg(eredmeny.error)}
	}
	return { allapot: 'kesz', adat: eredmeny.data }
}	

export default usePostok