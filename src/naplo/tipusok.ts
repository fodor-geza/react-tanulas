export interface NaploBejegyzes{
	sorszam: number
	modul: ModulSzam
	datum: Date
	leckeCim: string
	javitasiKorok?: number //opcionális legyen, mert nem biztos, hogy szükség volt rá
}

export type ModulSzam = 1 | 2 | 3 | 4 | 5 | 6

export interface Honap{
	nev: string
	kezdet: Date
}

export interface Modul{
	szam: ModulSzam
	nev: string
}

export interface Cella{
	nap: number
	modul: ModulSzam
	darab: number
}

export interface VisszateroHiba{
	nev: string
	pelda: string
	elofordulasok: number[]
}