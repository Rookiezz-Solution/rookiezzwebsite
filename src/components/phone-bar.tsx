"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/content/chatbot";
import { contact } from "@/content/site";
import { Icon } from "./closing";
import "./enquire.css";

/** Phones only: WhatsApp and Call, from the second screen on. It leaves when the page's own contact panel arrives. */
export function PhoneBar() {
  const pathname = usePathname();
  const [on, setOn] = useState(false);

  useEffect(() => {
    const check = () => {
      const end = document.querySelector("#contact")?.getBoundingClientRect().top ?? Infinity;
      setOn(!pathname.startsWith("/contact") && window.scrollY > window.innerHeight * 0.9 && end > window.innerHeight * 0.8);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  return (
    <nav aria-label="Quick contact" className="pb" data-on={on}>
      <a href={whatsappLink("Hi Rookiezz, I'd like to talk about a project.")} target="_blank" rel="noopener noreferrer">
        <Icon name="whatsapp" />
        WhatsApp
      </a>
      <a href={`tel:${contact.phones[0].replace(/\s/g, "")}`}>
        <Icon name="phone" />
        Call
      </a>
    </nav>
  );
}
