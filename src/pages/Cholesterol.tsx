import { BarChart2 } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "What is cholesterol?",
    a: "Cholesterol is a waxy, fat-like substance found in your blood. Your body needs cholesterol to build healthy cells, but high levels of cholesterol can increase your risk of heart disease.",
  },
  {
    q: "What are the different types of cholesterol?",
    a: "There are two main types of cholesterol: LDL (low-density lipoprotein) cholesterol, often referred to as \"bad\" cholesterol, and HDL (high-density lipoprotein) cholesterol, often referred to as \"good\" cholesterol. High levels of LDL cholesterol can increase your risk of heart disease, while high levels of HDL cholesterol can help lower your risk.",
  },
  {
    q: "How can ProMed Health Primary Care help me manage my cholesterol levels?",
    a: "Our clinic offers comprehensive care for managing cholesterol levels, including regular cholesterol screenings, lifestyle counseling, dietary guidance, medication management, and coordination with specialists to ensure that your cholesterol levels are effectively managed.",
  },
  {
    q: "What lifestyle changes can I make to improve my cholesterol levels?",
    a: "Adopting healthy lifestyle habits such as eating a heart-healthy diet low in saturated and trans fats, exercising regularly, maintaining a healthy weight, quitting smoking, limiting alcohol intake, and managing stress can help improve your cholesterol levels.",
  },
  {
    q: "How often should I have my cholesterol levels checked?",
    a: "The frequency of cholesterol screenings may vary depending on your age, risk factors, and medical history. Your healthcare provider will recommend a screening schedule that is appropriate for you.",
  },
  {
    q: "What medications are used to lower cholesterol?",
    a: "There are several medications available to help lower cholesterol levels, including statins, bile acid sequestrants, cholesterol absorption inhibitors, and PCSK9 inhibitors. Your healthcare provider will determine the most appropriate medication based on your individual health needs.",
  },
  {
    q: "Can ProMed Health Primary Care help me develop a personalized plan to manage my cholesterol?",
    a: "Yes, our clinic provides personalized care to help you develop a comprehensive plan to manage your cholesterol levels effectively, including dietary changes, exercise recommendations, medication management, and regular monitoring.",
  },
];

export default function Cholesterol() {
  return (
    <ServicePage
      badge="High Cholesterol"
      title="High Cholesterol"
      subtitle="Cholesterol testing, dietary guidance, and medication management for a healthier heart."
      icon={<BarChart2 size={18} color="#fff" />}
      intro="Welcome to ProMed Health Primary Care, where we specialize in helping patients manage their cholesterol levels to promote heart health and overall well-being. High cholesterol is a common health concern that requires careful management, and our clinic is committed to providing personalized care to support you in achieving healthy cholesterol levels."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1600&h=900&fit=crop"
      category="Cardiovascular Health"
      readTime="4 min read"
      pullQuote="Healthy cholesterol levels are the foundation of a strong, resilient heart."
    />
  );
}
