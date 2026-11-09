import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page not found');

  return (
    <div className="notfound">
      <div>
        <div className="notfound__frame" aria-hidden="true">
          <div className="notfound__canvas">404</div>
        </div>
        <h1>This frame is still empty.</h1>
        <p>The page you are looking for was moved, never hung, or is hiding in another gallery. Let us walk you back to the exhibition.</p>
        <Link to="/" className="btn btn-primary">
          Back to the gallery
        </Link>
      </div>
    </div>
  );
}
