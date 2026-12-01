import './KiadasLista.css'
import { useState } from 'react'
import UjKiadasForma from './UjKiadasForma'
import { kategoriak } from './kiadasTipusok'
import { useKiadasok } from './useKiadasok'
import { formazottOsszeg } from './formazas'
import { kategoriankentiOsszeg } from './osszesites'

function KiadasLista() {
	const { allapot, dispatch } = useKiadasok()
	const lathatoLista = allapot.szuro === null ? allapot.kiadasLista : allapot.kiadasLista.filter((k) => k.kategoria === allapot.szuro)
	const vegosszeg = lathatoLista.reduce((reszosszeg, kiadas) => reszosszeg + kiadas.osszeg, 0)
	const [szerkesztettId, setSzerkesztettId] = useState<number | null>(null)
	
	return (
		<>
		<br />
		<div className="kiadas">
			<label className="mezo">
				<span>Szűrés</span>
				<select value={allapot.szuro === null ? '' : allapot.szuro} 
					onChange={(event) => {
						const talalat = kategoriak.find((k) => k === event.target.value)
						if (talalat !== undefined){
							dispatch({ tipus: 'szuroValtozott', szuro: talalat})
						} else {
							dispatch({ tipus: 'szuroValtozott', szuro: null})
						}

					}}>
					<option value=''>Mindegyik</option>	
					{kategoriak.map((item) => (
						<option key={item} value={item}>{item}</option>
					))}	
				</select>
			</label>
			<ul className="kiadas-lista">
				{lathatoLista.map((kiadas) => (
					<li className="kiadas-tetel" key={kiadas.id}>
						{kiadas.id === szerkesztettId ? (
							<UjKiadasForma onMegse={() => setSzerkesztettId(null)}  kezdoKiadas={kiadas} onHozzaadas={(modositott) => 
								{
									dispatch({ tipus: 'kiadasModositva', kiadas: modositott})
									setSzerkesztettId(null)
								}	
							} 
							/>
						) : (
							<>
								<p className="tetel-nev">{kiadas.megnevezes}</p>
								<p className="tetel-osszeg">{formazottOsszeg(kiadas.osszeg)}</p>
								<p className="tetel-kategoria">{kiadas.kategoria}</p>
								<button className="torles-gomb" onClick={() => dispatch({ tipus: 'kiadasTorolve', id: kiadas.id})}>
									Törlés
								</button>
								<button className="szerkesztes-gomb" onClick={() => setSzerkesztettId(kiadas.id)}>
									Szerkesztés
								</button>
							</>
						)}
					</li>
				))}
			</ul>
			{allapot.kiadasLista.length === 0 && <p className="ures-uzenet">Még nincs kiadás.</p>}
			{allapot.kiadasLista.length !== 0 && lathatoLista.length === 0 && <p className="ures-uzenet">Ebben a kategóriában nincs kiadás.</p>}
			<div className="osszesites">
				{kategoriak.map((item) => (
					<p key={item} className="osszesites-sor">
						<span>{item}</span>
						<span>{formazottOsszeg(kategoriankentiOsszeg(allapot.kiadasLista, item ))}</span>
					</p>
				))}

				<p className="vegosszeg">
					<span>Összesen</span>
					<span>{formazottOsszeg(vegosszeg)}</span>
				</p>
			</div>
			{allapot.kiadasLista.length !== 0 &&
				<button className="osszes-torles" onClick={() => dispatch({ tipus: 'osszesTorolve'})}>
					Összes felvitt adat törlése
				</button>
			}
			<UjKiadasForma onHozzaadas={(kiadas) => dispatch({ tipus: 'kiadasHozzaadva', kiadas})} />
		</div>
		
		</>
	)	
}

export default KiadasLista