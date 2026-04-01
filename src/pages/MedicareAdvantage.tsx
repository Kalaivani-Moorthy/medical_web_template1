import { FileCheck } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "Does ProMed Health Primary Care accept my Medicare Advantage plan?",
    a: "We accept most Medicare Advantage plans. Please contact our office to confirm that we accept your specific plan, as coverage can vary by provider.",
  },
  {
    q: "What services are covered under my Medicare Advantage plan?",
    a: "Medicare Advantage plans typically cover a wide range of services, including routine doctor visits, preventive care, diagnostic tests, and some specialty care. However, coverage can vary by plan, so we recommend checking with your plan provider or our office for specific details.",
  },
  {
    q: "How do Medicare Advantage plans differ from Original Medicare?",
    a: "Medicare Advantage plans are offered by private insurance companies and often include additional benefits not covered by Original Medicare, such as vision, dental, and prescription drug coverage. They also may have different rules regarding referrals and network providers.",
  },
  {
    q: "Will I need a referral to see a specialist?",
    a: "This depends on your specific Medicare Advantage plan. Some plans require a referral from your primary care provider to see a specialist, while others do not. We can help guide you through this process.",
  },
  {
    q: "What should I bring to my Medicare Advantage visit?",
    a: "Please bring your Medicare Advantage card, a valid ID, a list of your current medications, and any relevant medical records. If you have specific health concerns, a list of questions can also be helpful.",
  },
  {
    q: "Can I receive preventive care services under my Medicare Advantage plan?",
    a: "Yes, Medicare Advantage plans typically cover a range of preventive care services, such as annual wellness visits, screenings, and immunizations. These services are often fully covered with no additional cost to you.",
  },
  {
    q: "How are my prescriptions handled?",
    a: "If your Medicare Advantage plan includes prescription drug coverage, our providers can write or renew prescriptions during your visit and send them directly to your preferred pharmacy.",
  },
  {
    q: "Are there any out-of-pocket costs for my visit?",
    a: "Out-of-pocket costs can vary depending on your Medicare Advantage plan, the services provided, and whether your plan includes a copay or deductible. Our billing team can help you understand any potential costs before your visit.",
  },
];

export default function MedicareAdvantage() {
  return (
    <ServicePage
      badge="Medicare Advantage"
      title="Medicare Advantage"
      subtitle="Comprehensive, coordinated care tailored to Medicare Advantage beneficiaries — accepting most plans."
      icon={<FileCheck size={18} color="#fff" />}
      intro="At ProMed Health Primary Care, we understand the importance of personalized healthcare, especially for our Medicare Advantage patients. Our team is committed to offering comprehensive and coordinated care that meets the unique needs of seniors and other Medicare Advantage beneficiaries."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=1600&h=900&fit=crop"
      category="Medicare & Insurance"
      readTime="4 min read"
      pullQuote="Medicare Advantage means more benefits — and we're here to help you make the most of them."
    />
  );
}
