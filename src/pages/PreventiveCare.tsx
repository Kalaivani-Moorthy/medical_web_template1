import { Shield } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "What is preventive care?",
    a: "Preventive care involves taking proactive steps to prevent illness and maintain good health. It includes regular check-ups, screenings, vaccinations, and lifestyle interventions aimed at identifying and addressing health risks before they become serious.",
  },
  {
    q: "How can ProMed Health Primary Care help me with preventive care?",
    a: "Our clinic offers a range of preventive care services tailored to your individual needs. From annual wellness exams and health screenings to personalized health education and counseling, our experienced healthcare professionals are dedicated to helping you stay healthy and well.",
  },
  {
    q: "What preventive screenings are important?",
    a: "The specific screenings you need may vary based on factors such as age, gender, family history, and personal health history. Common preventive screenings include blood pressure checks, cholesterol tests, mammograms, Pap smears, colonoscopies, and vaccinations.",
  },
  {
    q: "How often should I have a preventive check-up?",
    a: "The frequency of preventive check-ups may vary depending on your age, overall health, and risk factors. Your healthcare provider can recommend a schedule that is appropriate for you, but most adults should have an annual wellness exam.",
  },
  {
    q: "What lifestyle changes can I make to improve my preventive care?",
    a: "Adopting a healthy lifestyle can significantly impact your preventive care efforts. This includes eating a balanced diet, staying physically active, maintaining a healthy weight, avoiding tobacco and excessive alcohol consumption, managing stress, and getting enough sleep.",
  },
  {
    q: "Can preventive care help me avoid serious health problems?",
    a: "Yes, preventive care plays a crucial role in identifying and addressing potential health issues before they progress to more serious conditions. By staying proactive about your health, you can reduce your risk of developing chronic diseases and enjoy a higher quality of life.",
  },
  {
    q: "Where can I find additional support for preventive care?",
    a: "In addition to the services provided at ProMed Health Primary Care, we can connect you with additional resources such as educational materials, community programs, and online resources to help you stay informed and motivated to prioritize your health.",
  },
];

export default function PreventiveCare() {
  return (
    <ServicePage
      badge="Preventive Care"
      title="Preventive Care"
      subtitle="Proactive steps to keep you healthy — screenings, vaccinations, and lifestyle guidance."
      icon={<Shield size={18} color="#fff" />}
      intro="Welcome to ProMed Health Primary Care, where we prioritize preventive care to keep our patients healthy and thriving. Prevention is key to maintaining optimal health and well-being, and our clinic is committed to providing comprehensive services to support you in your journey towards better health."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=1600&h=900&fit=crop"
      category="Preventive Health"
      readTime="5 min read"
      pullQuote="Prevention is the best medicine — stay ahead of illness with proactive care."
    />
  );
}
