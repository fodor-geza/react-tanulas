import { useState } from 'react'
import { TemaContext } from './TemaContext'
import Kozepso from './Kozepso'

function Temavalto() {
	const [tema, setTema] = useState('vilagos')

	function temaValt(){
		if (tema === 'vilagos'){
			setTema(() => 'sotet')
		} else {
			setTema(() => 'vilagos')
		}
	}

	return (
		<>
			<br />
			<button onClick={temaValt}>Témaváltás</button>
			<TemaContext.Provider value={tema}>
				<Kozepso />
			</TemaContext.Provider>
		</>    
	)
}

export default Temavalto