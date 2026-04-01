import { Heart } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "What is heart disease?",
    a: "Heart disease, also known as cardiovascular disease, refers to a range of conditions that affect the heart and blood vessels. It includes conditions such as coronary artery disease, heart failure, arrhythmias, and heart valve problems.",
  },
  {
    q: "How can ProMed Health Primary Care help me manage my heart disease?",
    a: "Our clinic offers comprehensive care for heart disease, including regular check-ups, diagnostic testing, medication management, lifestyle counseling, and coordination with specialists to ensure that your heart health is effectively managed.",
  },
  {
    q: "What are some common risk factors for heart disease?",
    a: "Common risk factors for heart disease include high blood pressure, high cholesterol, smoking, diabetes, obesity, physical inactivity, unhealthy diet, family history of heart disease, and age.",
  },
  {
    q: "How can I lower my risk of developing heart disease?",
    a: "You can lower your risk of heart disease by making healthy lifestyle choices, such as eating a balanced diet, exercising regularly, maintaining a healthy weight, quitting smoking, limiting alcohol intake, managing stress, and controlling other risk factors such as high blood pressure and cholesterol.",
  },
  {
    q: "What symptoms should I watch out for if I have heart disease?",
    a: "Symptoms of heart disease may vary depending on the specific condition, but common symptoms include chest pain or discomfort, shortness of breath, fatigue, swelling in the legs, irregular heartbeat, and dizziness.",
  },
  {
    q: "How often should I see my healthcare provider for heart disease management?",
    a: "The frequency of visits may vary depending on the severity of your heart disease and your individual health needs. Your healthcare provider will work with you to establish a schedule that ensures your heart health is monitored regularly.",
  },
  {
    q: "Can ProMed Health Primary Care help me with medication management for my heart disease?",
    a: "Yes, our clinic provides medication management services to ensure that you are taking your medications correctly and that they are effectively managing your heart disease. We can also adjust your medications as needed to optimize your treatment plan.",
  },
];

export default function HeartDisease() {
  return (
    <ServicePage
      badge="Heart Disease"
      title="Heart Disease"
      subtitle="Cardiovascular risk assessment, ongoing monitoring, and personalized heart health management."
      icon={<Heart size={18} color="#fff" />}
      intro="Welcome to ProMed Health Primary Care, where we specialize in providing comprehensive care for patients with heart disease. Heart disease is a serious condition that requires ongoing management and support, and our clinic is dedicated to helping you live a heart-healthy life."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=1600&h=900&fit=crop"
      category="Cardiovascular Health"
      readTime="5 min read"
      pullQuote="A heart-healthy life starts with the right care team by your side."
    />
  );
}
