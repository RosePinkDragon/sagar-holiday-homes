import { MessageCircle, MessageSquare, Phone } from "lucide-react";
import EnquireLink from "./EnquireLink";

/**
 * Phones only. From 768px the header carries the Enquire button and the
 * footer and contact block carry the number, so a bar pinned to the bottom of
 * a desktop window only covers content.
 *
 * Three equal buttons: call, WhatsApp, enquiry form. The numbers live in
 * content/property.ts; the layout passes them in.
 */
export default function StickyEnquiryBar({
  phone,
  whatsapp,
  enquiryHref,
}: {
  phone: string | null;
  whatsapp: string | null;
  enquiryHref: string;
}) {
  return (
    <div
      className="bg-canopy md:hidden"
      style={{ position: "sticky", bottom: 0, zIndex: 30 }}
    >
      <div className="shell grid grid-cols-[repeat(3,minmax(0,1fr))] gap-2" style={{ paddingBlock: "0.5rem" }}>
        {phone ? (
          <a href={`tel:${phone}`} className="btn btn-invert btn-bar">
            <Phone className="icon" aria-hidden="true" />
            Call
          </a>
        ) : null}
        {whatsapp ? (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-invert btn-bar"
          >
            <MessageCircle className="icon" aria-hidden="true" />
            WhatsApp
          </a>
        ) : null}
        <EnquireLink href={enquiryHref} className="btn btn-invert btn-bar">
          <MessageSquare className="icon" aria-hidden="true" />
          Enquire
        </EnquireLink>
      </div>
    </div>
  );
}
