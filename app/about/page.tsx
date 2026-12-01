import { Footer } from "@/components/Footer";
import { AboutContent } from "@/components/AboutContent";

export const metadata = {
  title: "About — Carl Thomas",
  description: "Carl Thomas is a design leader and Member of Design Staff at OpenAI, focused on the evolution of software development in the age of AI.",
};

export default function AboutPage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <AboutContent />
      <Footer />
    </main>
  );
}
