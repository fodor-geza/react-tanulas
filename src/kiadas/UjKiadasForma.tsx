import { useState } from 'react'
import type { SubmitEvent } from 'react'
import type { KiadasTipus, KategoriaTipus } from './kiadasTipusok'
import { kategoriak } from './kiadasTipusok'
import './UjKiadasForma.css'

interface UjKiadasFormaProps {
	onHozzaadas: (kiadas: KiadasTipus) => void
	kezdoKiadas?: KiadasTipus
	onMegse?: () => void
}

function UjKiadasForma({ onHozzaadas, kezdoKiadas, onMegse }: UjKiadasFormaProps) {
	const [megnevezes, setMegnevezes] = useState(kezdoKiadas ? kezdoKiadas.megnevezes : '')
	const [osszeg, setOsszeg] = useState(kezdoKiadas ? String(kezdoKiadas.osszeg) : '')
	const [kategoria, setKategoria] = useState<KategoriaTipus>(kezdoKiadas ? kezdoKiadas.kategoria : 'Élelmiszer')
	const szam = Number(osszeg)
	const megnevezesHiba = megnevezes.trim().length < 1 ? 'A megnevezés nem lehet üres' : ''
	const osszegHiba = !(Number.isInteger(szam) && szam > 0) ? 'Az összeg pozitív egész legyen' : ''
	const formErvenyes = megnevezesHiba === '' && osszegHiba === ''
	const [kuldesMegprobalva, setKuldesMegprobalva] = useState(false)

	function kuldesKezelo(esemeny: SubmitEvent<HTMLFormElement>) {
		esemeny.preventDefault()
		setKuldesMegprobalva(true)
		if (!formErvenyes) {
			return
		}
		onHozzaadas({
			id: (kezdoKiadas ? kezdoKiadas.id : Date.now()),
			megnevezes: megnevezes,
			osszeg: szam,
			kategoria: kategoria,
		})
		setMegnevezes('')
		setOsszeg('')
		setKategoria('Élelmiszer')
		setKuldesMegprobalva(false)
	}

	return (
		<form className="uj-kiadas" onSubmit={kuldesKezelo}>
			<label className="mezo">
				<span>Megnevezés</span>
				<input value={megnevezes} onChange={(event) => setMegnevezes(event.target.value)}/>
			</label>	
			{kuldesMegprobalva && !formErvenyes && megnevezesHiba && <p className="mezo-hiba">{megnevezesHiba}</p>}
			<label className="mezo">
				<span>Összeg</span>
				<input value={osszeg} onChange={(event) => setOsszeg(event.target.value)}/>
			</label>	
			{kuldesMegprobalva && !formErvenyes && osszegHiba && <p className="mezo-hiba">{osszegHiba}</p>}
			<label className="mezo">
				<span>Kategória</span>
				<select value={kategoria} 
					onChange={(event) => {
						const talalat = kategoriak.find((k) => k === event.target.value)
						if (talalat !== undefined){
							setKategoria(talalat)
						}
					}}>
					{kategoriak.map((item) => (
						<option key={item} value={item}>{item}</option>
					))}	
				</select>
			</label>
			<button className="hozzaadas-gomb" type="submit" disabled={kuldesMegprobalva && !formErvenyes}>
				{kezdoKiadas ? 'Mentés' : 'Hozzáadás'}
			</button>
			{onMegse && 
			<button type="button" className="megse-gomb" onClick={() => onMegse()}>
				Mégse
			</button>
			}
		</form>
	)
}

export default UjKiadasForma