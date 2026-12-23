import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { RefreshCw } from "lucide-react";

export default function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <section className="flex min-h-[70vh] items-center justify-center pt-20">
      <div className="container-x max-w-xl text-center">
        <h1 className="font-display text-3xl font-extrabold text-foreground">This page didn’t load</h1>
        <p className="mt-4 text-muted-foreground">Please try again, or return to the Felix Electric homepage.</p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <button className="btn-call" onClick={() => { router.invalidate(); reset(); }}>
            <RefreshCw className="h-4 w-4" /> Try again
          </button>
          <Link to="/" className="btn-outline">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
