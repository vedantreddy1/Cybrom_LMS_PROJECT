// "use client";

// import { FaWhatsapp } from "react-icons/fa";

// const WhatsappFloat = () => {
//   const phoneNumber = "9981993324";

//   return (
//     <a
//       href={`https://wa.me/${phoneNumber}`}
//       target="_blank"
//       rel="noopener noreferrer"
//       aria-label="Chat on WhatsApp"
//       className="fixed bottom-6 right-6 z-[9999] flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 animate-whatsappFloat"
//     >
//       <div className="absolute inset-0 rounded-full animate-ping bg-[#25D366] opacity-30">
//         <FaWhatsapp size={36} />
//       </div>
//     <span className="absolute right-20 whitespace-nowrap rounded-md bg-black px-3 py-2 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100">
//   Chat With Us
// </span>
//     </a>

//   );
// };

// export default WhatsappFloat;
"use client";

import { FaWhatsapp } from "react-icons/fa";

const WhatsappFloat = () => {
  const phoneNumber = "9755996968";
  const message = "Hi Cybrom, I am interested in learning more about your courses.";

  return (
    // <a
    //   href={`https://wa.me/${phoneNumber}`}
    //   target="_blank"
    //   rel="noopener noreferrer"
    //   aria-label="Chat on WhatsApp"
    //   className="group fixed bottom-6 right-6 z-[9999] flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 animate-whatsappFloat"
    // >
    //   {/* Pulse Ring */}
    //   <span className="absolute inset-0 rounded-full bg-[#005b21] opacity-30 animate-ping"></span>

    //   {/* Icon */}
    //   <FaWhatsapp size={36} className="relative z-10" />

    //   {/* Tooltip */}
    //   <span
    //     //   className="absolute right-20 whitespace-nowrap rounded-md bg-black px-3 py-2 text-sm text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    //     className="absolute right-20 whitespace-nowrap rounded-md bg-red-300 px-3 py-2 text-sm text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    //   >
    //     Chat With Us
    //   </span>
    // </a>
    <a
      // href={`https://wa.me/${phoneNumber}`}
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-6 right-6 z-[9999] flex items-center gap-3"
    >
      {/* Message Bubble */}
      <div className="hidden md:flex flex-col rounded-2xl bg-gray-100 px-4 py-3 shadow-xl border border-gray-100 transition-all duration-300 group-hover:-translate-x-1">
        <span className="text-sm font-semibold text-gray-900">
          Need Admission Help?
        </span>
        <span className="text-xs text-gray-500">
          Chat with our counselor on WhatsApp
        </span>
      </div>

      {/* WhatsApp Button */}
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] shadow-2xl transition-all duration-300 group-hover:scale-110">
        {/* Online Indicator */}
        <span className="absolute top-1 right-1 h-4 w-4 rounded-full border-2 border-white bg-green-400"></span>

        {/* Soft Pulse */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-20 animate-pulse"></span>

        {/* White Inner Circle */}
        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white">
          <FaWhatsapp size={28} className="text-[#25D366]" />
        </div>
      </div>
    </a>
  );
};

export default WhatsappFloat;