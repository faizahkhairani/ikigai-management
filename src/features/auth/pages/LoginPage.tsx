import { LoginForm } from '../components/LoginForm';

// Isi dengan path gambar (misal '/logo.png' dari folder public). Kosong = kotak pink polos.
const LOGO_IMAGE = '';

export default function LoginPage() {
  return (
    <div
      data-theme="pink"
      className="flex min-h-svh items-center justify-center bg-background px-6 py-8"
    >
      <main className="w-full max-w-sm">
        <div className="mb-8 flex items-center justify-center gap-3">
          <div className="size-10 shrink-0 overflow-hidden rounded-lg bg-pastel-pink-soft">
            {LOGO_IMAGE && <img src={LOGO_IMAGE} alt="" className="size-full object-cover" />}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-black">Ikigai</h1>
        </div>

        <div className="mb-6 space-y-1">
          <h2 className="text-lg font-medium tracking-tight text-black">Sign in</h2>
          <p className="text-sm text-muted-foreground">
            Enter your email and password below to login to your account
          </p>
        </div>

        <LoginForm />
      </main>
    </div>
  );
}
