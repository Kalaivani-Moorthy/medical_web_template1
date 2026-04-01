import { FileText } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "Does ProMed Health Primary Care accept Medicare?",
    a: "Yes, we accept Medicare and are committed to providing quality care for our Medicare patients. We also accept many Medicare Advantage plans; please contact us to confirm that we accept your specific plan.",
  },
  {
    q: "What services are covered under Medicare?",
    a: "Medicare covers a wide range of services, including routine check-ups, chronic disease management, preventive screenings, vaccinations, and more. Some services may require a co-pay or deductible, depending on your specific plan.",
  },
  {
    q: "Do I need a referral to see a specialist?",
    a: "Depending on your Medicare plan, a referral may be required to see a specialist. Our providers will guide you through the process and help coordinate any necessary referrals.",
  },
  {
    q: "How often should I schedule a Medicare wellness visit?",
    a: "Medicare covers an annual wellness visit. We recommend scheduling this visit once a year to review your health status, update your care plan, and discuss any preventive measures that may benefit you.",
  },
  {
    q: "What should I bring to my Medicare visit?",
    a: "Please bring your Medicare card, any supplemental insurance cards, a valid ID, a list of your current medications, and any recent medical records. If you have specific health concerns, bringing a list of questions can also be helpful.",
  },
  {
    q: "Will Medicare cover my lab tests and screenings?",
    a: "Many lab tests and preventive screenings are covered by Medicare, especially if they are deemed medically necessary. Our billing team can provide details on what is covered and any potential out-of-pocket costs.",
  },
  {
    q: "Can I get my prescriptions filled during my visit?",
    a: "Yes, if you need a prescription, our providers can write one for you during your visit. We can also send the prescription directly to your preferred pharmacy for your convenience.",
  },
  {
    q: "How do I schedule follow-up appointments?",
    a: "Follow-up appointments can be scheduled at the end of your visit or by calling our office at any time. We also offer online booking for your convenience.",
  },
];

export default function Medicare() {
  return (
    <ServicePage
      badge="Medicare"
      title="Medicare"
      subtitle="Quality, compassionate care for Medicare patients — accepting most plans with personalized attention."
      icon={<FileText size={18} color="#fff" />}
      intro="ProMed Health Primary Care is dedicated to providing exceptional healthcare services for Medicare patients. We understand the unique healthcare needs of our senior patients and are committed to offering personalized, compassionate care that ensures your well-being."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600&h=900&fit=crop"
      category="Medicare & Insurance"
      readTime="4 min read"
      pullQuote="Your Medicare benefits deserve a care team that truly understands your needs."
    />
  );
}
