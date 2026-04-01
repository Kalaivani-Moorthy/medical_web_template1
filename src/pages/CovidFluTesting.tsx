import { Microscope } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "What are the symptoms of COVID-19, flu, and strep throat?",
    a: "COVID-19: fever or chills, cough, shortness of breath, fatigue, loss of taste or smell, headache or body aches. Flu: sudden onset of fever, chills and body aches, cough or sore throat, fatigue, headache. Strep Throat: sudden severe sore throat, pain when swallowing, swollen lymph nodes, fever (no cough or congestion usually), white patches on the tonsils.",
  },
  {
    q: "What types of tests do you offer?",
    a: "We offer COVID-19 Rapid Antigen Tests, Rapid Flu Tests (Influenza A & B), Rapid Strep Tests, and Combo Testing — Flu + COVID in one nasal swab for convenience.",
  },
  {
    q: "How soon will I get my test results?",
    a: "Results are typically available within 15–30 minutes.",
  },
  {
    q: "Can I get tested if I don't have symptoms?",
    a: "Yes. We provide testing for asymptomatic individuals who need clearance for travel, work, or school, peace of mind after exposure, or preventive care during flu/COVID season.",
  },
  {
    q: "Are the tests safe and comfortable?",
    a: "Yes. All our tests use gentle nasal or throat swabs and are administered by trained clinical staff in a clean, supportive environment.",
  },
  {
    q: "What happens if I test positive?",
    a: "Our care team will review your results with you, provide treatment guidance (e.g., antivirals or antibiotics if appropriate), and offer follow-up care or specialist referral if needed.",
  },
  {
    q: "Will my insurance cover the test?",
    a: "Most insurance plans cover testing when medically necessary. Our front desk team can help verify your coverage. We also offer affordable self-pay options.",
  },
];

export default function CovidFluTesting() {
  return (
    <ServicePage
      badge="Covid & Flu Testing"
      title="Covid & Flu Testing"
      subtitle="Fast, accurate testing for COVID-19, influenza, and strep — results in under 30 minutes."
      icon={<Microscope size={18} color="#fff" />}
      intro="At ProMed Health Primary Care, we're committed to providing quick, accurate testing for COVID-19, influenza, and strep throat — all in one convenient location. Whether you're feeling unwell or need clearance for work or school, our team offers compassionate, efficient care to help you get back to health with confidence."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=1600&h=900&fit=crop"
      category="Rapid Testing"
      readTime="3 min read"
      pullQuote="Get tested, get answers, feel better — fast, accurate results when you need them most."
    />
  );
}
