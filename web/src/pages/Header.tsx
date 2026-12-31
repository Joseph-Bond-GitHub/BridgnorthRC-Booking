import { Link } from 'react-router';
import '../App.css';
import './Header.css';
export default function Header() {

  return (
    <>
      <div className="header">
        <h1>Bridgnorth Rowing Club</h1>
        <p>Row row row your boat</p>
        <Link to="/">
          <button>Home</button>
        </Link>
      </div>
    </>
  );
}
