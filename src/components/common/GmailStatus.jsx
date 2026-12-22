export default function GmailStatus({ emailUrl, popupBlocked, error }) {
  if (error) return <p role="alert" className="form-note mt-4 text-[#a32222]">{error}</p>;
  if (!emailUrl) return null;
  return (
    <p role="status" className="form-note text-[length:14px] mt-[23px]">
      {popupBlocked
        ? "Your browser blocked the new tab. "
        : "Gmail was opened in a new tab. "}
      <a href={emailUrl} target="_blank" rel="noopener noreferrer">
        Open Gmail Compose
      </a>
      .
    </p>
  );
}
