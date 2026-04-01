import { FileCheck } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "What is an annual physical exam?",
    a: "An annual physical exam is a comprehensive evaluation of your overall health and well-being. It typically includes a review of your medical history, a physical examination, screenings for common health conditions, and discussions about preventive health measures.",
  },
  {
    q: "How can ProMed Health Primary Care help me with my annual physical exam?",
    a: "Our clinic offers annual physical exams tailored to your individual health needs and concerns. During your exam, our healthcare providers will assess your health status, identify any potential issues, and work with you to develop a plan for preventive care and health maintenance.",
  },
  {
    q: "What should I expect during an annual physical exam?",
    a: "During your annual physical exam, your healthcare provider will conduct a thorough review of your medical history, perform a physical examination, and discuss any concerns or symptoms you may have. They may also order screenings such as blood tests, cholesterol checks, and vaccinations.",
  },
  {
    q: "How often should I have an annual physical exam?",
    a: "It's generally recommended that adults have an annual physical exam to monitor their health status, identify any potential health issues, and discuss preventive health measures. However, the frequency of exams may vary depending on your age, health status, and risk factors.",
  },
  {
    q: "What screenings are typically included in an annual physical exam?",
    a: "Common screenings included in an annual physical exam may include blood pressure checks, cholesterol tests, blood glucose tests, cancer screenings (such as Pap smears and mammograms), and vaccinations (such as flu shots and tetanus boosters).",
  },
  {
    q: "Can ProMed Health Primary Care help me manage any health concerns identified during my annual physical exam?",
    a: "Yes, our clinic provides comprehensive care to address any health concerns identified during your annual physical exam. Our healthcare providers will work with you to develop a personalized treatment plan tailored to your individual needs and goals.",
  },
  {
    q: "How can I schedule an annual physical exam at ProMed Health Primary Care?",
    a: "Scheduling an annual physical exam at ProMed Health Primary Care is easy. Simply contact our clinic, and our friendly staff will assist you in setting up an appointment with one of our experienced healthcare providers.",
  },
];

export default function AnnualVisit() {
  return (
    <ServicePage
      badge="Annual Physical"
      title="Annual Physical Exam"
      subtitle="Comprehensive yearly exams to keep your health on track and catch issues early."
      icon={<FileCheck size={18} color="#fff" />}
      intro="Welcome to ProMed Health Primary Care, where we prioritize preventive healthcare through comprehensive annual physical exams. Regular check-ups are essential for maintaining your health and well-being, and our clinic is dedicated to providing personalized care to help you stay healthy."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&h=900&fit=crop"
      category="Preventive Care"
      readTime="5 min read"
    />
  );
}
