import { kezdoAllapot, kiadasReducer, } from './kiadasReducer'
import { useReducer, useEffect } from 'react'
import { kiadasE } from './kiadasTipusok'
import type { AllapotTipus } from './kiadasTipusok'

function betoltes(kezdo: AllapotTipus): AllapotTipus {
	const szoveg = localStorage.getItem('kiadasok')
	if (szoveg === null){
		return kezdo
	}
	let adat: unknown
	try {
		adat = JSON.parse(szoveg)
	}
	catch {
		return kezdo
	}
	if (!Array.isArray(adat) || !adat.every(kiadasE)){
		return kezdo
	}
	return { ...kezdo, kiadasLista: adat }
}


export function useKiadasok() {
	const [allapot, dispatch] = useReducer(kiadasReducer, kezdoAllapot, betoltes)
	
	useEffect(() => {
		localStorage.setItem('kiadasok', JSON.stringify(allapot.kiadasLista))
	}, [allapot.kiadasLista])
	return { allapot, dispatch }
}