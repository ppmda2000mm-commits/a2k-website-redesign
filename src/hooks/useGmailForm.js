import { useRef, useState } from "react";
import { buildGmailComposeUrl, maxComposeUrlLength, openGmailCompose } from "../emailComposition.js";

export default function useGmailForm(subject, fields) {
  const [emailUrl, setEmailUrl] = useState("");
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [error, setError] = useState("");
  const lastOpened = useRef(0);

  function onInput(event) {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
      event.target.setCustomValidity("");
    }
    setError("");
    setEmailUrl("");
    setPopupBlocked(false);
  }

  function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    for (const field of form.querySelectorAll("[required]")) {
      if (!field.value.trim()) {
        field.setCustomValidity("Please complete this field.");
        field.reportValidity();
        return;
      }
    }
    if (Date.now() - lastOpened.current < 800) return;
    const url = buildGmailComposeUrl(
      new FormData(form),
      subject,
      fields,
    );
    if (url.length > maxComposeUrlLength) {
      setEmailUrl("");
      setError("Your message is too long to open in Gmail. Please shorten it and try again.");
      return;
    }
    setError("");
    setEmailUrl(url);
    setPopupBlocked(!openGmailCompose(url));
    lastOpened.current = Date.now();
  }

  return { emailUrl, popupBlocked, error, onSubmit, onInput };
}
