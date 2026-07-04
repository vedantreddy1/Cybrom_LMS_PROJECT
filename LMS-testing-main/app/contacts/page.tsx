"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

interface ContactFormData {
  name: string;
  email: string;
  contact: string;
  branch: string; // ✅ added
  message?: string;
  courseInterest: string;
}

interface FooterData {
  companyName: string;
  companyLogo: { logo: string; url: string };
  companyDescription: string;
  contactInfo: { email: string; contact: string; address: string };
  socialIcons: { iconUrl: string; url: string }[];
}

export default function ContactFormTwoColumn() {
  const [form, setForm] = React.useState<ContactFormData>({
    name: "",
    email: "",
    contact: "",
    branch: "",
    message: "",
    courseInterest: "contactus"
  });

  const [loading, setLoading] = React.useState(false);
  const [footerData, setFooterData] = React.useState<FooterData | null>(null);

  React.useEffect(() => {
    fetchFooterData();
  }, []);

  async function fetchFooterData() {
    try {
      const res = await fetch("/api/footer");
      const data = await res.json();
      if (data.length > 0) setFooterData(data[0]);
    } catch (err) {
      console.error("Failed to fetch footer data", err);
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Branch validation
    if (!form.branch) {
      toast.error("Please select a branch");
      return;
    }

    // ✅ contact validation (exactly 10 digits)
    if (!/^\d{10}$/.test(form.contact)) {
      toast.error("Contact number must be exactly 10 digits");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/firstpage/registerform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data) {
        toast.success("Message sent! We will contact you shortly.");
        setForm({
          name: "",
          email: "",
          contact: "",
          branch: "",
          message: "",
          courseInterest: "contactus",
        });
      } else {
        toast.error(data.error || "Failed to send message.");
      }
    } catch (err) {
      toast.error("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="max-w-6xl mx-auto my-42">
        <h1 className="text-3xl font-bold text-center text-white mb-12">
          Contact Us
        </h1>

        <div className="flex flex-col md:flex-row border-2 border-[#0761a1] border-dashed rounded-lg overflow-hidden">
          {/* LEFT */}
          <div className="flex-1 flex flex-col justify-start space-y-6 p-8 bg-[radial-gradient(circle,_#20577E,_#0F1C25)] text-white">
            {footerData ? (
              <>
                <div className="flex justify-center mb-4">
                  <a
                    href={footerData.companyLogo.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src={footerData.companyLogo.logo}
                      alt={footerData.companyName}
                      className="w-32 h-auto object-contain rounded"
                    />
                  </a>
                </div>

                <h3 className="text-xl text-amber-600 font-semibold text-center">
                  {footerData.companyName}
                </h3>

                <p className="text-white text-lg md:text-md font-medium leading-relaxed">
                  Have questions or need assistance? We’re here to help! Reach
                  out and our team will get back to you shortly.
                </p>

                <p className="font-medium">
                  Contact: {footerData?.contactInfo?.contact || '+91-9755996968'}
                </p>

                <p className="font-medium">
                  Email: {footerData.contactInfo.email}
                </p>
                <p className="font-medium">
                  Address: {footerData.contactInfo.address}
                </p>

                <div className="flex gap-4 justify-center mt-2">
                  {footerData.socialIcons.map((icon) => (
                    <a
                      key={icon.url}
                      href={icon.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img
                        src={icon.iconUrl}
                        alt="Social icon"
                        className="w-6 h-6"
                      />
                    </a>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-center">Loading company info...</p>
            )}
          </div>

          {/* RIGHT FORM */}
          <form
            className="flex-1 flex flex-col gap-5 p-8 bg-white rounded-lg shadow-sm"
            onSubmit={handleSubmit}
          >
            {/* Name */}
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                required
              />
            </div>

            {/* Contact Number */}
            <div>
              <Label htmlFor="contact">Contact Number</Label>
              <Input
                id="contact"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="10 digit contact number"
                value={form.contact}
                onChange={(e) =>
                  setForm({
                    ...form,
                    contact: e.target.value.replace(/\D/g, ""),
                  })
                }
                required
              />
              <p className="text-xs text-muted-foreground mt-1">
                Enter a valid 10-digit mobile number
              </p>
            </div>

            {/* Branch */}
            <div>
              <Label htmlFor="branch">Branch</Label>
              <select
                id="branch"
                value={form.branch}
                onChange={(e) =>
                  setForm({ ...form, branch: e.target.value })
                }
                required
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select Branch</option>
                <option value="MP-Nagar">MP Nagar</option>
                <option value="Indrapuri">Indrapuri</option>
              </select>
            </div>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              value={(form as any).website || ""}
              onChange={(e) =>
                setForm({ ...(form as any), website: e.target.value })
              }
            />

            {/* Message */}
            <div>
              <Label htmlFor="message">Message (Optional)</Label>
              <Textarea
                id="message"
                placeholder="Write your message here..."
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                rows={4}
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={loading}
              className="mt-4 w-full"
            >
              {loading ? "Sending..." : "Submit"}
            </Button>
          </form>

        </div>
      </section>

      {/* MAPS – unchanged */}
      <div className="my-24 p-4 flex flex-col md:flex-row gap-4">
        <div className="flex-1 rounded-lg overflow-hidden border-2">
          <h4 className="text-center font-bold p-3 mb-2 text-white">
            MP Nagar
          </h4>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.3519499910166!2d77.43070631545494!3d23.232723084848584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c435605f269e1%3A0xe67446598d15ad0e!2sCybrom%20Technology%20-%20Python%2C%20JAVA%2C%20MERN%2C%20Data%20Science%2C%20Cyber%20Security%2C%20AI%20%26%20ML%2C%20Web%20Development%20Courses%20%26%20Training%20in%20Bhopal!5e0!3m2!1sen!2sin!4v1697046320000!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>

        <div className="flex-1 rounded-lg overflow-hidden border-2">
          <h4 className="text-center font-bold p-3 mb-2 text-white">
            Indrapuri
          </h4>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3687.4393536173365!2d77.46418951545498!3d23.25015958485813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c430d3d987083%3A0x9f6f761edafc1ae7!2s27%2C%20near%20Bank%20of%20Baroda%2C%20Indrapuri%20C%20sector%2C%20Sector%20C%2C%20Indrapuri%2C%20Bhopal%2C%20Madhya%20Pradesh%20462022!5e0!3m2!1sen!2sin!4v1697046400000!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </>
  );
}




