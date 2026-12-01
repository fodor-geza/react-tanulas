export interface Bejegyzes{
	userId: number
  	id: number
  	title: string
  	body: string
}

export type Lekeres<T> =
	| { allapot: 'betoltes' }
	| { allapot: 'hiba'; uzenet: string }
	| { allapot: 'kesz'; adat: T }