import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="state-card state-card--large">
      <p className="eyebrow">404</p>
      <h1>That page is not here</h1>
      <p>The route you tried does not exist in this frontend yet.</p>
      <Link className="button" to="/">
        Return home
      </Link>
    </section>
  );
}
