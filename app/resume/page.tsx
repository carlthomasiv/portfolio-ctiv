import { Footer } from "@/components/Footer";
import { ResumeContent } from "@/components/ResumeContent";

export const metadata = {
  title: "Resume — Carl Thomas",
  description: "Experience and selected work from Carl Thomas, Member of Design Staff at OpenAI. AI-native software development, product strategy, information architecture, and developer experience.",
};

export default function ResumePage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <ResumeContent />
      <Footer />
    </main>
  );
}
