import { createFileRoute } from "@tanstack/react-router";
import ContactHero from "@/components/contact/ContactHero";
import ContactDetails from "@/components/contact/ContactDetails";
import ContactForm from "@/components/contact/ContactForm";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Tharun Aadhithya S A" },
      {
        name: "description",
        content:
          "Contact Tharun Aadhithya S A about a project, a collaboration or a question. GitHub and LinkedIn links, plus a message form that saves to this site's inbox.",
      },
      { property: "og:title", content: "Contact | Tharun Aadhithya S A" },
      {
        property: "og:description",
        content: "Tell me what you are building. I read every message myself.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <ContactHero />
      <section className="pb-24 sm:pb-32">
        <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <ContactDetails />
          <ContactForm />
        </div>
      </section>
    </>
  );
}