import { useState } from 'react'

function Pelda() {
  const [ertek, setErtek] = useState(0)

  return (
	<>
		<p>{ertek}</p>
		{ertek === 0 ? <p>Nem csökkenthető tovább</p> : <p>A számláló módosítható</p> }
		<button onClick={() => setErtek((elozoErtek) => elozoErtek + 1)}>
		Növelés
		</button>
		<button onClick={() => setErtek((elozoErtek) => elozoErtek - 1)}
			disabled={ertek <= 0}
		>
		Csökkentés
		</button>
		<button onClick={() => setErtek(0)}>Nullázás</button>
	</>
  )
}

export default Pelda
