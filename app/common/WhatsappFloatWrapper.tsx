"use client"
import dynamic from "next/dynamic";
const WhatsappFloat = dynamic(
  () => import("@/components/common/WhatsappFloat"),
  // {
  //   ssr: false,
  // },
);
import { usePathname } from "next/navigation"

export default function WhatsappFloatWrapper(){
    const pathname = usePathname();
    if(pathname.startsWith("/admin")){
        return null;
    }
    return <WhatsappFloat/>
}