import Button from "../common/Button.jsx";
import Section from "../common/Section.jsx";
import GmailStatus from "../common/GmailStatus.jsx";
import useGmailForm from "../../hooks/useGmailForm.js";

const fields = [
  ["Name", "Name"],
  ["Name of Company", "Name of Company"],
  ["Email", "Email"],
  ["Type of Partnership", "Type of Partnership"],
  ["Message", "Message"],
];
const fieldClass =
  "w-full rounded-[5px] border border-[#ccd7e1] bg-white p-3 text-ink";
const labelClass = "grid gap-[7px] text-[length:14px] font-semibold text-ink";

export default function ApplicationForm() {
  const { onSubmit, onInput, ...status } = useGmailForm("Partnership Inquiry", fields);
  return (
    <Section size="form" className="partnership-application pt-10" id="apply">
      <h2>Apply Now!</h2>
      <form
        onSubmit={onSubmit}
        onInput={onInput}
        className="grid grid-cols-2 gap-[18px] phone:grid-cols-1"
      >
        <label className={labelClass}>
          Name
          <input className={fieldClass} name="Name" autoComplete="name" maxLength={120} />
        </label>
        <label className={labelClass}>
          Name of Company
          <input
            className={fieldClass}
            name="Name of Company"
            autoComplete="organization"
            maxLength={160}
          />
        </label>
        <label className={labelClass}>
          Email
          <input
            className={fieldClass}
            name="Email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </label>
        <label className={labelClass}>
          Type of Partnership
          <input className={fieldClass} name="Type of Partnership" maxLength={120} />
        </label>
        <label className={`${labelClass} col-span-full`}>
          Message
          <textarea className={fieldClass} name="Message" rows="5" maxLength={2000} />
        </label>
        <Button className="col-span-full justify-self-start" type="submit">
          Send
        </Button>
      </form>
      <GmailStatus {...status} />
    </Section>
  );
}
