import { ClipboardList } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "What is chronic care management?",
    a: "Chronic care management involves the ongoing support and treatment of long-term health conditions such as diabetes, hypertension, heart disease, asthma, and arthritis. It focuses on managing symptoms, preventing complications, and improving quality of life.",
  },
  {
    q: "How can ProMed Health Primary Care help me manage my chronic condition?",
    a: "Our clinic offers personalized care plans tailored to your specific chronic health needs. We provide regular check-ups, medication management, lifestyle counseling, and coordination with specialists to ensure that your condition is effectively managed.",
  },
  {
    q: "What chronic conditions does ProMed Health Primary Care specialize in treating?",
    a: "We specialize in treating a wide range of chronic conditions, including diabetes, hypertension, heart disease, asthma, COPD, arthritis, autoimmune disorders, and mental health conditions such as depression and anxiety.",
  },
  {
    q: "How often should I see my healthcare provider for chronic care management?",
    a: "The frequency of visits may vary depending on the type and severity of your chronic condition. Your healthcare provider will work with you to establish a schedule that meets your needs and ensures effective management of your condition.",
  },
  {
    q: "What lifestyle changes can I make to improve my chronic condition?",
    a: "Adopting healthy lifestyle habits such as eating a balanced diet, staying physically active, managing stress, getting enough sleep, and avoiding tobacco and excessive alcohol can significantly improve your chronic condition and overall well-being.",
  },
  {
    q: "Can ProMed Health Primary Care help me with medication management?",
    a: "Yes, our clinic provides medication management services to ensure that you are taking your medications correctly and that they are effectively managing your symptoms. We can also adjust your medications as needed to optimize your treatment plan.",
  },
  {
    q: "How can I find additional support for managing my chronic condition?",
    a: "In addition to the care provided at ProMed Health Primary Care, we can connect you with additional resources such as support groups, educational programs, and online resources to help you manage your chronic condition and improve your well-being.",
  },
];

export default function ChronicCare() {
  return (
    <ServicePage
      badge="Chronic Care Management"
      title="Chronic Care Management"
      subtitle="Ongoing, personalized support for long-term conditions — so you can live your best life."
      icon={<ClipboardList size={18} color="#fff" />}
      intro="Welcome to ProMed Health Primary Care, where we specialize in providing comprehensive care for chronic health conditions. We understand the challenges that come with managing chronic illnesses, and our clinic is committed to supporting you in achieving better health and well-being."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=1600&h=900&fit=crop"
      category="Chronic Disease Management"
      readTime="5 min read"
      pullQuote="Managing a chronic condition is a journey — we walk every step of it with you."
    />
  );
}
