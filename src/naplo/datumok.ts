export const kezdoNap = new Date('2026-08-10')
const napHossza = 1000 * 60 * 60 * 24

export function napSorszam(datum: Date): number{
	const kulonbseg = datum.getTime() - kezdoNap.getTime()
	const osztas = kulonbseg / napHossza
	const kerekit = Math.round(osztas)
	return kerekit
}

export function napDatuma(napSzama: number): Date {
	const szamitas = kezdoNap.getTime() + (napSzama * napHossza )
	const datum = new Date(szamitas)
	return datum
}
