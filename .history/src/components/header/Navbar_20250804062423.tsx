
import Link from "../link"

function Navbar() {
    const links = [
        {id:crypto.randomUUID() , title:"Me"}
    ]
  return (
    <nav>
        <ul>
            <li>
                <Link href={Route}></Link>
            </li>
        </ul>
    </nav>
  )
}

export default Navbar