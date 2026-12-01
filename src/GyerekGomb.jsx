import { memo } from 'react'
const GyerekGomb = memo(function GyerekGomb({ onKattint }) {
	console.log('GyerekGomb renderelődik')
	return <button onClick={onKattint}>Gyerek gomb</button>
})
export default GyerekGomb