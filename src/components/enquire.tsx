import { whatsappLink } from "@/content/chatbot";
import { Icon } from "./closing";
import { ArrowButton } from "./story-parts";
import "./enquire.css";

/** The two ways to start: the contact form, and WhatsApp with the first line already written. */
export function EnquireButtons({ label = "Start a project", message, className = "" }: { label?: string; message: string; className?: string }) {
  return (
    <div className={`eq-go ${className}`}>
      <ArrowButton href="/contact">{label}</ArrowButton>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="eq-wa">
        <Icon name="whatsapp" />
        WhatsApp us
      </a>
    </div>
  );
}

/** Home page: one glass strip between two sections, asking for the enquiry while the visitor is interested. */
export function EnquireStrip({ title, body, message }: { title: string; body: string; message: string }) {
  return (
    <aside aria-label={title} className="eq">
      <div data-reveal className="eq-in glass">
        <div>
          <p className="eq-title">{title}</p>
          <p className="eq-body">{body}</p>
        </div>
        <EnquireButtons message={message} />
      </div>
    </aside>
  );
}
