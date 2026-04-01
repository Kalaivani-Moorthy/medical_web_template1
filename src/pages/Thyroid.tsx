import { Thermometer } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "What is the thyroid gland?",
    a: "The thyroid gland is a small butterfly-shaped gland located in the front of your neck. It produces hormones that regulate metabolism, energy levels, body temperature, and other vital functions.",
  },
  {
    q: "What are thyroid disorders?",
    a: "Thyroid disorders occur when the thyroid gland produces too much or too little thyroid hormone. Common thyroid disorders include hypothyroidism (underactive thyroid), hyperthyroidism (overactive thyroid), thyroid nodules, and thyroid cancer.",
  },
  {
    q: "How can ProMed Health Primary Care help me manage my thyroid condition?",
    a: "Our clinic offers personalized care for managing thyroid disorders, including diagnostic testing, medication management, lifestyle counseling, and coordination with specialists to ensure that your thyroid function is effectively managed.",
  },
  {
    q: "What are the symptoms of thyroid disorders?",
    a: "Symptoms of thyroid disorders may vary depending on the specific condition, but common symptoms include fatigue, weight changes, mood swings, hair loss, dry skin, irregular menstrual cycles, and changes in heart rate.",
  },
  {
    q: "How is thyroid function tested?",
    a: "Thyroid function is typically tested through blood tests that measure levels of thyroid-stimulating hormone (TSH), thyroxine (T4), and triiodothyronine (T3). Additional imaging tests such as ultrasound may be performed to evaluate the structure of the thyroid gland.",
  },
  {
    q: "Can ProMed Health Primary Care help me with medication management for my thyroid disorder?",
    a: "Yes, our clinic provides medication management services to help regulate thyroid hormone levels and alleviate symptoms of thyroid disorders. We can also monitor your thyroid function over time to ensure that your treatment plan is effective.",
  },
  {
    q: "How can I schedule an appointment for thyroid management?",
    a: "Simply contact our clinic, and our friendly staff will assist you in setting up an appointment with one of our experienced healthcare providers.",
  },
];

export default function Thyroid() {
  return (
    <ServicePage
      badge="Thyroid"
      title="Thyroid Health"
      subtitle="Comprehensive diagnosis and management of thyroid disorders to restore your energy and vitality."
      icon={<Thermometer size={18} color="#fff" />}
      intro="Welcome to ProMed Health Primary Care, where we specialize in providing comprehensive care for thyroid health. The thyroid gland plays a crucial role in regulating metabolism and energy levels, and thyroid disorders can have a significant impact on your overall well-being. Our clinic is committed to helping you manage thyroid conditions effectively to support your health and vitality."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1600&h=900&fit=crop"
      category="Endocrine Health"
      readTime="4 min read"
      pullQuote="Optimal thyroid health is the foundation of your energy, mood, and metabolism."
    />
  );
}
