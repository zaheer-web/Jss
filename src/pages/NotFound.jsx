import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import Logo from "../components/ui/Logo.jsx";
export default function NotFound() {
  useEffect(() => { document.title = "404 — JSS"; }, []);
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="text-center">
        <Logo size={96} />
        <h1 className="mt-6 text-7xl font-extrabold text-navy">404</h1>
        <h2 className="mt-2 text-xl font-bold text-navy">Page not found</h2>
        <p className="mt-2 text-sm text-slate-600">The page you're looking for has moved or doesn't exist.</p>
        <Link to="/" className="btn-primary mt-6"><Home size={16} /> Back to Home</Link>
      </div>
    </section>
  );
}