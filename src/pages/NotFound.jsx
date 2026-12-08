import { Link } from "react-router-dom";

export default function NotFound() {
  return <div className="container page not-found"><p className="eyebrow">404 · PAGE NOT FOUND</p><h1>Oops, this page<br /><em>isn't on the shelf.</em></h1><Link to="/" className="button button-dark">Back to shopping <span>↗</span></Link></div>;
}