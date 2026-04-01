import { Activity } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "What is diabetes?",
    a: "Diabetes is a chronic condition that affects how your body processes glucose, or blood sugar. It comes in two main types: Type 1, where the body doesn't produce insulin, and Type 2, where the body doesn't use insulin effectively.",
  },
  {
    q: "How can ProMed Health Primary Care help me manage my diabetes?",
    a: "At ProMed Health Primary Care, we specialize in diabetic care, offering a range of services tailored to your needs. From regular check-ups and blood sugar monitoring to medication management and lifestyle counseling, our experienced healthcare professionals are here to support you every step of the way.",
  },
  {
    q: "What should I eat if I have diabetes?",
    a: "Our clinic provides personalized nutrition counseling to help you make healthy food choices that support your diabetes management goals. We'll work with you to create a balanced meal plan that includes plenty of fruits, vegetables, lean proteins, whole grains, and healthy fats.",
  },
  {
    q: "How often should I check my blood sugar levels?",
    a: "Your healthcare provider will advise you on how often to check your blood sugar levels based on your individual needs and treatment plan. Regular monitoring is essential for managing diabetes effectively and preventing complications.",
  },
  {
    q: "Can diabetes be prevented?",
    a: "While Type 1 diabetes cannot be prevented, Type 2 diabetes can often be prevented or delayed through lifestyle changes such as eating a healthy diet, staying active, maintaining a healthy weight, and avoiding smoking.",
  },
  {
    q: "Where can I find additional support for managing my diabetes?",
    a: "In addition to the care provided at ProMed Health Primary Care, we can connect you with additional resources such as support groups, educational programs, and online resources to help you manage your diabetes and improve your well-being.",
  },
];

export default function Diabetes() {
  return (
    <ServicePage
      badge="Diabetes Management"
      title="Diabetes Management"
      subtitle="A1c monitoring, medication management, and personalized education to help you thrive."
      icon={<Activity size={18} color="#fff" />}
      intro="Welcome to ProMed Health Primary Care, where we prioritize the well-being of our diabetic patients through compassionate and comprehensive care. Managing diabetes can be challenging, but with the right support and guidance, you can lead a healthy and fulfilling life."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1600&h=900&fit=crop"
      category="Chronic Disease Management"
      readTime="5 min read"
      pullQuote="With the right support and guidance, you can lead a healthy and fulfilling life with diabetes."
    />
  );
}
