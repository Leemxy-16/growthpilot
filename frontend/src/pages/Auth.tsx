import { Link } from "react-router-dom";
import { Button } from "../components/Button";

export function Login() {
  return <AuthForm title="Login" button="Sign in" fields={["Email", "Password"]} footer="Need an account?" footerLink="/register" footerLabel="Register" />;
}

export function Register() {
  return <AuthForm title="Register" button="Create account" fields={["Name", "Email", "Password", "Business Name"]} footer="Already registered?" footerLink="/login" footerLabel="Login" />;
}

function AuthForm({ title, button, fields, footer, footerLink, footerLabel }: { title: string; button: string; fields: string[]; footer: string; footerLink: string; footerLabel: string }) {
  return (
    <main className="grid min-h-[calc(100vh-74px)] place-items-center px-5 py-12">
      <form className="w-full max-w-md rounded-lg border border-brand-100 bg-white p-7 shadow-soft">
        <h1 className="text-3xl font-black text-slate-950">{title}</h1>
        <Button variant="secondary" className="mt-6 w-full" type="button">Continue with Google</Button>
        <div className="mt-6 grid gap-4">
          {fields.map((field) => (
            <label key={field} className="grid gap-2 text-sm font-bold text-slate-700">
              {field}
              <input className="min-h-11 rounded-lg border border-slate-300 px-3" type={field === "Password" ? "password" : "text"} />
            </label>
          ))}
        </div>
        <label className="mt-4 flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" className="h-4 w-4" /> Remember me
        </label>
        <Button className="mt-6 w-full" type="button">{button}</Button>
        <div className="mt-5 flex items-center justify-between text-sm">
          <Link to="/forgot-password" className="font-semibold text-brand-600">Forgot password?</Link>
          <span className="text-slate-600">{footer} <Link className="font-semibold text-brand-600" to={footerLink}>{footerLabel}</Link></span>
        </div>
      </form>
    </main>
  );
}
