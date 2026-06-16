import HeroSection from "@/components/HeroSection";
import Features from "@/components/Features";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-black selection:bg-blue-500/30">
      <HeroSection />
      <Features />
      <ContactForm />
      
      <footer className="py-8 text-center text-slate-500 text-sm border-t border-white/5">
        <p>© {new Date().getFullYear()} Desenvolvido por Publiciart OS. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}
