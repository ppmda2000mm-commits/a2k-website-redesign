const officeEmail = "info@a2000.net";
export const maxComposeUrlLength = 8000;

export function buildGmailComposeUrl(form, subject, fields) {
  const body = fields
    .map(([label, name]) => {
      const values = form.getAll(name).map((value) => String(value).trim());
      return `${label}: ${values.join(", ")}`;
    })
    .join("\n\n")
    .replace(/\r?\n/g, "\r\n");

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(officeEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function openGmailCompose(url) {
  // Only the configured Gmail compose endpoint may be opened.
  try {
    const destination = new URL(url);
    if (
      destination.origin !== "https://mail.google.com" ||
      destination.pathname !== "/mail/" ||
      destination.username || destination.password || destination.hash ||
      destination.searchParams.get("view") !== "cm" ||
      destination.searchParams.get("fs") !== "1" ||
      destination.searchParams.get("to") !== officeEmail ||
      [...destination.searchParams.keys()].some(
        (key) => !["view", "fs", "to", "su", "body"].includes(key) ||
          destination.searchParams.getAll(key).length !== 1,
      ) ||
      url.length > maxComposeUrlLength
    ) return false;
  } catch {
    return false;
  }
  // Open synchronously during submission so the browser can recognize the gesture.
  let tab;
  try {
    tab = window.open("about:blank", "_blank");
    if (!tab) return false;
    tab.opener = null;
    tab.location.replace(url);
    return true;
  } catch {
    tab?.close();
    return false;
  }
}
