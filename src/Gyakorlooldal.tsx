import { useState } from 'react'
import KiadasLista from './kiadas/KiadasLista'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Udvozlo from './Udvozlo'
import KartyaComp from './KartyaComp'
import ProductCard from './ProductCard'
import CustomButton from './CustomButton'
import FilmList from './FilmList'
import UserCard from './UserCard'
import Rating from './Rating'
import Badge from './Badge'
import KosarPelda from './KosarPelda'
import Pelda from './Pelda'
import LathatosagiPelda from './LathatosagiPelda'
import NevBevitel from './NevBevitel'
import FeltetelElfogadas from './FeltetelElfogadas'
import Szinvalaszto from './Szinvalaszto'
import TeendoLista from './TeendoLista'
import CimFrissito from './CimFrissito'
import Idozito from './Idozito'
import RefPelda from './RefPelda'
import TemaValto from './TemaValto'
import FelhasznaloLista from './FelhasznaloLista'
import OldalValtoPelda from './OldalValtoPelda'
import FelhasznaloBongeszo from './FelhasznaloBongeszo'
import UjBejegyzes from './UjBejegyzes'
import Panel from './Panel'
import TeljesitmenyPelda from './TeljesitmenyPelda'
import NaploLista from './naplo/NaploLista'
import './App.css'

function Gyakorlooldal() {
	const [count, setCount] = useState(0)
	const nev = "Géza"
	return (
		<>
			<section id="center">
				<div className="hero">
					<img src={heroImg} className="base" width="170" height="179" alt="" />
					<img src={reactLogo} className="framework" alt="React logo" />
					<img src={viteLogo} className="vite" alt="Vite logo" />
				</div>
				<div>
					<h1>Helló, {nev} 🚀</h1>
			<Udvozlo nev={nev} uzenet="Ez az én első saját komponensem, és most már props-t is tudok fogadni!" />
					<p>
						Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
					</p>
				</div>

				<div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', margin: '20px 0' }}>
					<KartyaComp 
						cim="React" 
						leiras="A modern UI könyvtár JavaScript-hez"
						kep={reactLogo}
					/>
					<KartyaComp 
						cim="Vite" 
						leiras="Gyors és modern build tool"
						kep={viteLogo}
					/>
					<KartyaComp 
						cim="JavaScript" 
						leiras="A web programozás nyelve"
					/>
				</div>
				<button
					type="button"
					className="counter"
					onClick={() => setCount((count) => count + 1)}
				>
					Count is {count}
				</button>
			</section>

			{/* State - Feladat 1 */}
			<section style={{ padding: '40px 20px', backgroundColor: '#f8f9fa' }}>
				<KiadasLista />
				<Pelda />
				<Pelda />
				<LathatosagiPelda />
				<NevBevitel />
				<FeltetelElfogadas />
				<Szinvalaszto />
				<TeendoLista />
				<KosarPelda />
				<CimFrissito />
				<Idozito />
				<RefPelda />
				<TemaValto />
				<FelhasznaloLista />				
				<OldalValtoPelda />
				<FelhasznaloBongeszo />
				<UjBejegyzes />	
				<Panel cim="Számláló">
					<Pelda />
				</Panel>
				<Panel cim="Időzítő">
					<Idozito />
				</Panel>
				<TeljesitmenyPelda/>
				<NaploLista/>
			</section>

			{/* TERMÉKEK - Feladat 1 */}
			<section style={{ padding: '40px 20px', backgroundColor: '#f8f9fa' }}>
				<h2 style={{ textAlign: 'center', marginBottom: '30px' }}>📦 Props Feladat 1: Termékek</h2>
				<div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
					<ProductCard nev="Laptop" ar={500000} keszlet={5} szin="kek" />
					<ProductCard nev="Telefon" ar={250000} keszlet={0} szin="piros" />
					<ProductCard nev="Tablet" ar={180000} keszlet={3} szin="zold" />
					<ProductCard nev="Fülhallgató" ar={45000} keszlet={12} szin="lila" />
				</div>
			</section>

			{/* GOMBOK - Feladat 2 */}
			<section style={{ padding: '40px 20px', textAlign: 'center' }}>
				<h2 style={{ marginBottom: '30px' }}>🔘 Props Feladat 2: Custom gombok</h2>
				<div style={{ marginBottom: '20px' }}>
					<CustomButton text="Kékgomb" szin="kek" meret="normal" onClick={() => alert('Kék gomb megnyomva!')} />
					<CustomButton text="Zöld (nagy)" szin="zold" meret="nagy" onClick={() => alert('Zöld gomb!')} />
					<CustomButton text="Piros (kicsi)" szin="piros" meret="kicsi" onClick={() => alert('Piros gomb!')} />
					<CustomButton text="Sárga" szin="sarga" meret="normal" onClick={() => alert('Sárga gomb!')} />
				</div>
			</section>

			{/* FILMEK - Feladat 3 */}
			<section style={{ padding: '40px 20px', backgroundColor: '#f8f9fa' }}>
				<FilmList
					filmek={[
						{ cim: 'Inception', ev: 2010, director: 'Christopher Nolan', rating: 8.8, plakat: reactLogo },
						{ cim: 'Interstellar', ev: 2014, director: 'Christopher Nolan', rating: 8.6, plakat: viteLogo },
						{ cim: 'The Dark Knight', ev: 2008, director: 'Christopher Nolan', rating: 9.0, plakat: reactLogo },
						{ cim: 'Avatar', ev: 2009, director: 'James Cameron', rating: 7.8, plakat: viteLogo }
					]}
				/>
			</section>

			{/* FELHASZNÁLÓK - Feladat 4 */}
			<section style={{ padding: '40px 20px' }}>
				<h2 style={{ textAlign: 'center', marginBottom: '30px' }}>👤 Props Feladat 4: Felhasználók</h2>
				<div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
					<UserCard
						nev="Géza Fodor"
						email="geza@example.com"
						szakterulet="Full Stack Developer"
						foto={heroImg}
						aktiv={true}
					/>
					<UserCard
						nev="Anna Kiss"
						email="anna@example.com"
						szakterulet="React Specialist"
						foto={reactLogo}
						aktiv={true}
					/>
					<UserCard
						nev="János Molnár"
						email="janos@example.com"
						szakterulet="DevOps Engineer"
						foto={viteLogo}
						aktiv={false}
					/>
				</div>
			</section>

			{/* RATING - Feladat 5 */}
			<section style={{ padding: '40px 20px', backgroundColor: '#f8f9fa' }}>
				<h2 style={{ textAlign: 'center', marginBottom: '30px' }}>⭐ Props Feladat 5: Rating</h2>
				<div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
					<Rating szam={5} maxNum={5} />
					<Rating szam={3} maxNum={5} />
					<Rating szam={4} maxNum={5} />
				</div>
			</section>
		
		{/* BADGE - Feladat 6 */}
		<section style={{ padding: '40px 20px', textAlign: 'center' }}>
			<h2>🎫 Badge Komponens</h2>
			<div>
			<Badge text="Info" tip="info" size="kicsi" />
			<Badge text="Warning" tip="warning" size="normal" />
			<Badge text="Error" tip="error" size="nagy" />
			<Badge text="Success" tip="success" size="normal" />
			</div>
		</section>

			<div className="ticks"></div>

			<section id="next-steps">
				<div id="docs">
					<svg className="icon" role="presentation" aria-hidden="true">
						<use href="/icons.svg#documentation-icon"></use>
					</svg>
					<h2>Documentation</h2>
					<p>Your questions, answered</p>
					<ul>
						<li>
							<a href="https://vite.dev/" target="_blank">
								<img className="logo" src={viteLogo} alt="" />
								Explore Vite
							</a>
						</li>
						<li>
							<a href="https://react.dev/" target="_blank">
								<img className="button-icon" src={reactLogo} alt="" />
								Learn more
							</a>
						</li>
					</ul>
				</div>
				<div id="social">
					<svg className="icon" role="presentation" aria-hidden="true">
						<use href="/icons.svg#social-icon"></use>
					</svg>
					<h2>Connect with us</h2>
					<p>Join the Vite community</p>
					<ul>
						<li>
							<a href="https://github.com/vitejs/vite" target="_blank">
								<svg
									className="button-icon"
									role="presentation"
									aria-hidden="true"
								>
									<use href="/icons.svg#github-icon"></use>
								</svg>
								GitHub
							</a>
						</li>
						<li>
							<a href="https://chat.vite.dev/" target="_blank">
								<svg
									className="button-icon"
									role="presentation"
									aria-hidden="true"
								>
									<use href="/icons.svg#discord-icon"></use>
								</svg>
								Discord
							</a>
						</li>
						<li>
							<a href="https://x.com/vite_js" target="_blank">
								<svg
									className="button-icon"
									role="presentation"
									aria-hidden="true"
								>
									<use href="/icons.svg#x-icon"></use>
								</svg>
								X.com
							</a>
						</li>
						<li>
							<a href="https://bsky.app/profile/vite.dev" target="_blank">
								<svg
									className="button-icon"
									role="presentation"
									aria-hidden="true"
								>
									<use href="/icons.svg#bluesky-icon"></use>
								</svg>
								Bluesky
							</a>
						</li>
					</ul>
				</div>
			</section>

			<div className="ticks"></div>
			<section id="spacer"></section>
		</>
	)
}

export default Gyakorlooldal
