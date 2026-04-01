import { Users } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "What is geriatric care?",
    a: "Geriatric care focuses on addressing the specific health concerns and needs of older adults. It encompasses preventive care, management of chronic conditions, cognitive health, mobility issues, and end-of-life care.",
  },
  {
    q: "How can ProMed Health Primary Care help me with my geriatric care needs?",
    a: "Our clinic specializes in geriatric care and provides a range of services tailored to the unique needs of older adults. We offer comprehensive assessments, medication management, coordination of care with specialists, and support for family caregivers.",
  },
  {
    q: "What should I expect during a geriatric care visit?",
    a: "During your geriatric care visit, your healthcare provider will conduct a thorough evaluation of your health status, including a review of your medical history, a physical examination, screenings for common age-related conditions, and discussions about preventive health measures and advanced care planning.",
  },
  {
    q: "How often should I have a geriatric care visit?",
    a: "The frequency of geriatric care visits may vary depending on your individual health needs and concerns. Your healthcare provider will work with you to establish a schedule that ensures your health is monitored regularly and any issues are addressed promptly.",
  },
  {
    q: "What are some common health concerns for older adults?",
    a: "Common health concerns for older adults may include chronic conditions such as hypertension, diabetes, heart disease, arthritis, osteoporosis, cognitive decline, depression, and mobility issues.",
  },
  {
    q: "Can ProMed Health Primary Care help me manage my chronic conditions?",
    a: "Yes, our clinic specializes in managing chronic conditions commonly seen in older adults. We provide personalized treatment plans, medication management, lifestyle counseling, and coordination of care with specialists.",
  },
  {
    q: "How can ProMed Health Primary Care support family caregivers?",
    a: "We recognize the important role that family caregivers play in supporting the health and well-being of older adults. Our clinic offers resources, education, and support to help family caregivers navigate the challenges of caregiving and ensure the best possible outcomes for their loved ones.",
  },
];

export default function GeriatricCare() {
  return (
    <ServicePage
      badge="Geriatric Care"
      title="Geriatric Care"
      subtitle="Compassionate, comprehensive care for older adults — supporting health and independence at every age."
      icon={<Users size={18} color="#fff" />}
      intro="Welcome to ProMed Health Primary Care, where we provide compassionate and comprehensive care for our senior patients. We understand the unique healthcare needs of older adults and are committed to supporting you in maintaining your health and well-being as you age."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1600&h=900&fit=crop"
      category="Senior Health"
      readTime="5 min read"
      pullQuote="Aging well means having the right care team — compassionate, experienced, and always by your side."
    />
  );
}
