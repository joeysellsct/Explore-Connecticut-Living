import { LoginButton } from './sign-in';

export default async function AdminLogin({searchParams}:{searchParams:Promise<{error?:string}>}) {
  const {error} = await searchParams;
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  return <main>
    <h1>Administrator sign in</h1>
    <p>Only invited Google accounts with an active administrator role can access the dashboard.</p>
    {!configured ? <p role="status">Administrator sign-in is currently unavailable.</p> : <>
      {error && <p role="alert">Sign-in did not complete. Please try again.</p>}
      <LoginButton/>
    </>}
  </main>;
}
