import type { KiadasTipus, KategoriaTipus } from './kiadasTipusok'

export function kategoriankentiOsszeg(kiadasok : KiadasTipus[], kategoria: KategoriaTipus): number {
	const kategoriaFilter	= kiadasok.filter((k) => k.kategoria === kategoria)
	const vegOsszeg = kategoriaFilter.reduce((reszosszeg, kiadas) => reszosszeg + kiadas.osszeg, 0)
	return vegOsszeg
}