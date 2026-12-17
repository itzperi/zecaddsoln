import { BookLink } from "@/components/Chrome";

export const metadata = { title: { absolute: "Page not found | Zecadd" }, robots: { index: false } };

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1 style={{ paddingTop: 40 }}>Page not found</h1>
        <p className="lead">This page does not exist yet. Start from the <a href="/">Zecadd Solutions home page</a> or book a call.</p>
        <BookLink />
      </div>
    </section>
  );
}
