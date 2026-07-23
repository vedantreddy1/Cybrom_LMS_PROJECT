// components/homePage/ContactDialog.tsx
"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ContactDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-[#C34100] text-white text-lg font-bold rounded-xl px-8 py-4 shadow-lg hover:bg-[#ff7a1f] transition-all duration-200">
          Contact Us
        </Button>
      </DialogTrigger>

      <DialogContent className="backdrop-blur-md bg-black/70 border border-white/20 rounded-2xl w-[95%] sm:max-w-lg mx-auto p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle className="text-white text-2xl font-bold">Inquiry Form</DialogTitle>
          <p className="text-gray-300 text-sm mt-1">Please fill out the form below and we’ll get back to you shortly.</p>
        </DialogHeader>

        <form className="space-y-4 mt-4" onSubmit={(e) => e.preventDefault()}>
          {["Full Name", "Email", "Phone"].map((field) => (
            <div key={field}>
              <label className="block text-gray-200 text-sm mb-1">{field}</label>
              <Input
                type={field === "Email" ? "email" : "text"}
                placeholder={`Enter your ${field.toLowerCase()}`}
                required
                className="bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580]"
              />
            </div>
          ))}

          <div>
            <label className="block text-gray-200 text-sm mb-1">Message</label>
            <textarea
              rows={4}
              placeholder="Write your message here..."
              required
              className="w-full rounded-lg bg-white/10 text-white placeholder:text-gray-400 p-3 focus:ring-2 focus:ring-[#FFD580] text-sm"
            />
          </div>

          <Button type="submit" className="w-full px-4 py-3 bg-[#C34100] hover:bg-[#ff7a1f] rounded-xl text-white font-bold text-base transition-all">
            Submit Inquiry
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
