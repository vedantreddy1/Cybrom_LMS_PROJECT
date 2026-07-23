import Navbar from "@/components/ui/navbar";
import FooterWrapper from "@/app/admin/firstPage/footer/footer-wrapper";

export default function IntegratedLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />

      <main className="pt-[100px] md:pt-[120px] min-h-screen">
        {children}
      </main>

      <FooterWrapper />
    </>
  );
}
