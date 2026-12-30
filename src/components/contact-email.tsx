import { contactEmail } from "@/lib/site";

export function ContactEmail() {
  return contactEmail
    ? <a className="source-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>
    : <strong>our public email address, which is still being set up</strong>;
}
