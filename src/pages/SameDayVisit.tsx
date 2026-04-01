import { Calendar } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "What conditions can be treated during a same-day visit?",
    a: "We treat a variety of conditions, including but not limited to, colds and flu, infections, minor injuries, allergic reactions, skin rashes, and sudden onset symptoms that require immediate attention.",
  },
  {
    q: "Do I need an appointment for a same-day visit?",
    a: "While appointments are recommended to ensure you are seen as quickly as possible, we do accept walk-ins based on availability.",
  },
  {
    q: "What should I bring to my same-day visit?",
    a: "Please bring your insurance card, a valid ID, and a list of any current medications or relevant medical records. If you have any known allergies, make sure to inform the medical team.",
  },
  {
    q: "Will I see my regular doctor during a same-day visit?",
    a: "If your regular doctor is available, we will do our best to schedule you with them. However, if they are not available, you will be seen by another qualified provider on our team.",
  },
  {
    q: "How do I pay for a same-day visit?",
    a: "We accept most major insurance plans. For uninsured patients or those with high-deductible plans, we offer competitive pricing. Payment can be made via credit card, debit card, or cash at the time of service.",
  },
  {
    q: "How long will my same-day visit take?",
    a: "We aim to provide efficient and thorough care. The length of your visit will depend on the nature of your condition, but we strive to minimize wait times while ensuring comprehensive care.",
  },
  {
    q: "Can I get a prescription during a same-day visit?",
    a: "Yes, if the doctor determines that medication is necessary, they will write you a prescription, which can be sent directly to your preferred pharmacy.",
  },
];

export default function SameDayVisit() {
  return (
    <ServicePage
      badge="Same Day Visit"
      title="Same Day Visit"
      subtitle="Prompt care for acute illnesses without long wait times. We're here when you need us most."
      icon={<Calendar size={18} color="#fff" />}
      intro="ProMed Health Primary Care is committed to providing you with top-notch healthcare services, including the convenience of same-day visits. We understand that your health is a priority, and sometimes, you can't wait for days or weeks to see a doctor. Whether you're dealing with a sudden illness, injury, or need urgent medical advice, our dedicated team is here to help."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1600&h=900&fit=crop"
      category="Urgent & Same-Day Care"
      readTime="4 min read"
    />
  );
}
