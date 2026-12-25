import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main className="section">
      <div className="container text-page">
        <div className="section-label">Error 404</div>
        <h1>Page not found.</h1>
        <p>This address does not exist on our website. The page may have moved, or the link may have a typing mistake.</p>
        <div className="text-page-actions">
          <Link to="/" className="btn btn-primary">Go to the home page</Link>
          <Link to="/contact" className="btn btn-outline">Contact us</Link>
        </div>
      </div>
    </main>
  )
}
