export type KategoriaTipus =
	| 'Élelmiszer'
	| 'Rezsi'
	| 'Szórakozás'
	| 'Vegyi áru'
	| 'Egyéb kiadás'

export interface KiadasTipus{
  	id: number
  	megnevezes: string
  	osszeg: number
	kategoria: KategoriaTipus
}

export type EsemenyTipus =
	| { tipus: 'kiadasHozzaadva'; kiadas: KiadasTipus }
	| { tipus: 'kiadasTorolve'; id: number }
	| { tipus: 'osszesTorolve' }
	| { tipus: 'szuroValtozott'; szuro: KategoriaTipus | null }
	| { tipus: 'kiadasModositva'; kiadas: KiadasTipus }
	
export interface AllapotTipus{
	szuro: KategoriaTipus | null
	kiadasLista: KiadasTipus[]
}

export const kategoriak: KategoriaTipus[] = ['Élelmiszer', 'Rezsi', 'Szórakozás', 'Vegyi áru', 'Egyéb kiadás']

export function kiadasE(ertek: unknown): ertek is KiadasTipus {
	return typeof ertek === 'object' && ertek !== null && 
	'id' in ertek && typeof ertek.id === 'number' &&
	'megnevezes' in ertek && typeof ertek.megnevezes === 'string' &&
	'osszeg' in ertek && typeof ertek.osszeg === 'number' && 
	'kategoria' in ertek && kategoriak.some((k) => k === ertek.kategoria) 
}