import { Heart } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "What is blood pressure?",
    a: "Blood pressure is the force of blood against the walls of your arteries as your heart pumps it through your body. It is measured using two numbers: systolic pressure (the top number) and diastolic pressure (the bottom number).",
  },
  {
    q: "What is considered high blood pressure?",
    a: "High blood pressure, or hypertension, is defined as a systolic blood pressure of 130 mmHg or higher and/or a diastolic blood pressure of 80 mmHg or higher. Elevated blood pressure increases the risk of heart disease, stroke, kidney disease, and other health problems.",
  },
  {
    q: "How can ProMed Health Primary Care help me manage my blood pressure?",
    a: "Our clinic offers personalized care for managing blood pressure, including regular blood pressure monitoring, lifestyle counseling, dietary guidance, exercise recommendations, medication management, and coordination with specialists.",
  },
  {
    q: "What lifestyle changes can I make to lower my blood pressure?",
    a: "Lifestyle changes such as maintaining a healthy weight, eating a balanced diet low in sodium and high in fruits, vegetables, and whole grains, exercising regularly, limiting alcohol intake, quitting smoking, managing stress, and getting enough sleep can help lower blood pressure.",
  },
  {
    q: "How often should I have my blood pressure checked?",
    a: "The frequency of blood pressure checks may vary depending on your individual health status and risk factors. In general, blood pressure should be checked at least once a year for most adults.",
  },
  {
    q: "Can ProMed Health Primary Care help me with medication management for my high blood pressure?",
    a: "Yes, our clinic provides medication management services to help lower blood pressure and reduce the risk of complications. We can prescribe medications such as diuretics, ACE inhibitors, ARBs, beta-blockers, and calcium channel blockers as appropriate.",
  },
  {
    q: "How can I schedule an appointment for blood pressure management?",
    a: "Simply contact our clinic, and our friendly staff will assist you in setting up an appointment with one of our experienced healthcare providers.",
  },
];

export default function Hypertension() {
  return (
    <ServicePage
      badge="Hypertension"
      title="Hypertension"
      subtitle="Blood pressure monitoring and medication management to protect your heart and kidneys."
      icon={<Heart size={18} color="#fff" />}
      intro="Welcome to ProMed Health Primary Care, where we specialize in providing comprehensive care for blood pressure management. High blood pressure is a common condition that can increase the risk of heart disease, stroke, and other health problems. Our clinic is dedicated to helping you monitor and manage your blood pressure to promote better health and well-being."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=1600&h=900&fit=crop"
      category="Cardiovascular Health"
      readTime="5 min read"
      pullQuote="Controlling your blood pressure today protects your heart, brain, and kidneys for tomorrow."
    />
  );
}
