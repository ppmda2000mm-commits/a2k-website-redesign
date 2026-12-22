import Button from "../components/common/Button.jsx";
import Section from "../components/common/Section.jsx";
import PageHero from "../components/common/PageHero.jsx";
import GmailStatus from "../components/common/GmailStatus.jsx";
import useGmailForm from "../hooks/useGmailForm.js";
import { ArrowRight } from "lucide-react";

const labelClass =
  "flex flex-col gap-[7px] text-[length:14px] font-semibold text-ink";
const inputClass =
  "min-h-12 w-full rounded-[7px] border border-[#cddbe4] bg-white p-3 text-[length:15px] text-ink transition-[border-color,box-shadow] focus:border-blue focus:shadow-[0_0_0_4px_rgba(11,120,181,0.1)] focus:outline-none";

export default function Contact() {
  const { onSubmit, onInput, ...status } = useGmailForm("Website Contact Inquiry", [
    ["Name", "Name"],
    ["Email", "Email"],
    ["Phone Number", "Phone Number"],
    ["Country/region", "Country"],
    ["Collaboration", "Collaboration"],
    ["Message", "Message"],
  ]);
  return (
    <>
      <PageHero title="Contact Us" brand className="contact-hero" />
      <Section className="contact-layout grid grid-cols-[1.3fr_.7fr] gap-[9%] items-start small-screen:grid-cols-1 small-screen:gap-[25px]">
        <div className="contact-form-wrap">
          <form
            onSubmit={onSubmit}
            onInput={onInput}
            className="grid grid-cols-2 gap-[18px] small-screen:grid-cols-1"
          >
            <label className={labelClass}>
              Name
              <input
                className={inputClass}
                name="Name"
                autoComplete="name"
                maxLength={120}
                required
              />
            </label>
            <label className={labelClass}>
              Email
              <input
                className={inputClass}
                name="Email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
              />
            </label>
            <label className={labelClass}>
              Phone Number
              <input
                className={inputClass}
                name="Phone Number"
                type="tel"
                autoComplete="tel"
                maxLength={40}
                required
              />
            </label>
            <label className={`${labelClass} col-span-full`}>
              Which country/region are you reaching out from?
              <input
                className={inputClass}
                name="Country"
                autoComplete="country-name"
                maxLength={120}
                required
              />
            </label>
            <label className={`${labelClass} col-span-full`}>
              Message
              <textarea
                className={`${inputClass} min-h-[140px] resize-y`}
                name="Message"
                rows="5"
                maxLength={2000}
              />
            </label>
            <fieldset className="col-span-full flex flex-wrap gap-[22px] rounded-lg border border-[#dbe6ed] p-[17px] small-screen:gap-3.5">
              <legend className="px-[5px] text-[length:14px] font-bold">
                What type of collaboration are you interested in?
              </legend>
              {["Partnership", "Software", "Collaboration"].map((c) => (
                <label
                  className="check-label flex items-center gap-[7px] text-muted text-[length:14px] min-h-[42px]"
                  key={c}
                >
                  <input
                    className="h-[17px] w-[17px] accent-blue"
                    type="checkbox"
                    name="Collaboration"
                    value={c}
                  />
                  {c}
                </label>
              ))}
            </fieldset>
            <Button className="col-span-full justify-self-start" type="submit">
              Submit{" "}
              <span aria-hidden="true">
                <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Button>
          </form>
          <GmailStatus {...status} />
          <p className="form-note text-[length:14px] mt-[23px]">
            Send us your details and drop a query at any time; we endeavour to
            reply to all inquiries within 24 hours during working days. We would
            be happy to respond to all your questions.
          </p>
        </div>
        <aside className="hq-card small-screen:mt-[15px] rounded-xl bg-pale shadow-[0_14px_36px_rgba(20,52,80,0.08)] p-[34px] border border-[#e0eaf0] border-t-[4px] border-t-teal">
          <h2 className="text-[length:27px]">Our HQ Office</h2>
          <p>
            5 Ang Mo Kio Industrial Park 2A, #07-17, AMK Tech II Singapore
            567760
          </p>
          <a
            className="mt-3 block font-semibold text-navy underline decoration-1 underline-offset-[3px] hover:text-teal"
            href="tel:+6567202000"
          >
            +65 - 6720 2000
          </a>
          <a
            className="mt-3 block font-semibold text-navy underline decoration-1 underline-offset-[3px] hover:text-teal"
            href="mailto:info@a2000.net"
          >
            info@a2000.net
          </a>
        </aside>
      </Section>
    </>
  );
}
