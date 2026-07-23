import Navbar from "@/components/ui/navbar";
import Footer from "@/app/admin/firstPage/footer/page";

import ContactFormTwoColumn from "@/app/contacts/page";

export default function Home() {
    return (
        <>
            <Navbar />
            <div className="pt-[100px] md:pt-[120px] min-h-screen">
                <ContactFormTwoColumn />
            </div>
            <Footer />
        </>
    );
}
