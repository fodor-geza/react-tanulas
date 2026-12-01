import { useState } from 'react'
import KosarJelzo from './KosarJelzo'
import TermekGomb from './TermekGomb'

function KosarPelda() {
    const [szam, setSzam] = useState(0)

    function novel() {
        setSzam((elozo) => elozo + 1)
    }

    return (
        <>
            <br />
            <TermekGomb novel={novel} />
            <KosarJelzo szam={szam} />
        </>
    )
}

export default KosarPelda