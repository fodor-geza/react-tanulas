import { Link } from 'react-router-dom'
import './Nyitolap.css'


function Nyitolap() {
	return (
		<main className="nyitolap">
			<title>React és TypeScript tanulás</title>
			<h1>React és TypeScript tanulás</h1>
			<p>Itt látható a React és TypeScript tanulásom tesztfaladatai</p>

			<ul>
				<li>
					<Link to="/kiadasok">Kiadások</Link>
				</li>
				<li>
					<Link to="/bejegyzesek">Bejegyzéskezelő – lista, részletek, szerkesztés</Link>
				</li>
				<li>
					<Link to="/naplo">Tanulási napló</Link>
				</li>
			</ul>
		</main>
	)
}

export default Nyitolap