import { ActionButtons } from "@/components/ActionButtons";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LeadForm } from "@/components/LeadForm";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <Header />
      <main className="mx-auto w-full max-w-[440px] flex-1 pb-8">
        <Hero />
        <ActionButtons />
        <Features />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}
