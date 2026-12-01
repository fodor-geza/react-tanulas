import { useState, useEffect } from 'react'

function useMasodpercSzamlalo() {
	const [masodperc, setMasodperc] = useState(0)
	const [fut, setFut] = useState(true)

	useEffect(() => {
		if (fut) {
			const id = setInterval(() => {
				setMasodperc((elozo) => elozo + 1)
			}, 1000)
			return () => clearInterval(id)
		}
	}, [fut])

	function futChange() {
		setFut((elozo) => !elozo)
	}

	function nullaz(){
		setMasodperc(0)
	}

	return {masodperc, fut, futChange, nullaz}
}

export default useMasodpercSzamlalo
