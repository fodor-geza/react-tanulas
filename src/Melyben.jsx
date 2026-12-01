import { useContext } from 'react'
import { TemaContext } from './TemaContext'
function Melyben() {
	const tema = useContext(TemaContext)

	return (
		<>
			<br />
			<p style={{
				backgroundColor: tema === 'sotet' ? '#222' : '#fff',
				color: tema === 'sotet' ? '#fff' : '#222'
			}}>
				Az aktuális téma: {tema}
			</p>
		</>     
	)
	

}

export default Melyben