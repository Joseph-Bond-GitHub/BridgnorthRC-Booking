import { Link } from 'react-router';
export default function HomePage() {
  return (
    <>
      <div id="btnContainer">
        <Link to="/boats">
          <button> Check out the boats </button>
        </Link>
      </div>
    </>
  );
}
