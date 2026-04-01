import { Scale } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "Why is maintaining a healthy weight important?",
    a: "Maintaining a healthy weight is important for reducing the risk of chronic diseases such as heart disease, diabetes, and certain cancers. It also improves energy levels, mobility, and overall quality of life.",
  },
  {
    q: "How can ProMed Health Primary Care help me with weight loss?",
    a: "Our clinic offers comprehensive weight loss management services, including personalized dietary guidance, exercise recommendations, behavior modification strategies, medication management (if appropriate), and ongoing support to help you reach your weight loss goals.",
  },
  {
    q: "What are some healthy strategies for weight loss?",
    a: "Healthy weight loss strategies include eating a balanced diet rich in fruits, vegetables, lean proteins, and whole grains, exercising regularly, staying hydrated, getting enough sleep, managing stress, and setting realistic goals.",
  },
  {
    q: "How can I stay motivated during my weight loss journey?",
    a: "Staying motivated during your weight loss journey can be challenging, but our clinic provides ongoing support and encouragement to help you stay on track. We celebrate your successes, provide education and resources, and help you overcome obstacles along the way.",
  },
  {
    q: "Can ProMed Health Primary Care help me address underlying medical issues contributing to weight gain?",
    a: "Yes, our clinic can evaluate and address underlying medical issues that may be contributing to weight gain, such as thyroid disorders, hormonal imbalances, medication side effects, and emotional factors. We will work with you to develop a personalized treatment plan that addresses your unique needs.",
  },
  {
    q: "How often should I see my healthcare provider for weight loss management?",
    a: "The frequency of visits may vary depending on your individual needs and progress. Your healthcare provider will work with you to establish a schedule that ensures your weight loss efforts are monitored regularly and any issues are addressed promptly.",
  },
  {
    q: "How can I schedule an appointment for weight loss management?",
    a: "Simply contact our clinic, and our friendly staff will assist you in setting up an appointment with one of our experienced healthcare providers.",
  },
];

export default function WeightLoss() {
  return (
    <ServicePage
      badge="Weight Loss"
      title="Weight Loss Management"
      subtitle="Personalized dietary guidance, exercise plans, and medical support to help you reach your goals."
      icon={<Scale size={18} color="#fff" />}
      intro="Welcome to ProMed Health Primary Care, where we specialize in providing personalized care for weight loss management. Achieving and maintaining a healthy weight is essential for overall well-being, and our clinic is dedicated to supporting you on your weight loss journey."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1600&h=900&fit=crop"
      category="Wellness & Lifestyle"
      readTime="4 min read"
      pullQuote="A healthier weight means more energy, less risk, and a better quality of life — we'll help you get there."
    />
  );
}
