import { Footer } from "@/components/Footer";
import { ThinkingContent } from "@/components/ThinkingContent";

export const metadata = {
  title: "Thinking — Carl Thomas",
  description: "Notes and essays on AI-native software development, complex systems, and human agency.",
};

export default function ThinkingPage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <ThinkingContent />
      <Footer />
    </main>
  );
}
