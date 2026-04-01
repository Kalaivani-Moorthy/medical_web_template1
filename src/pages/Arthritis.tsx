import { Activity } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "What is arthritis?",
    a: "Arthritis is a broad term that refers to inflammation of the joints. There are many different types of arthritis, including osteoarthritis, rheumatoid arthritis, gout, lupus arthritis, and juvenile arthritis, each with its own causes and symptoms.",
  },
  {
    q: "How can ProMed Health Primary Care help me manage my arthritis?",
    a: "Our clinic offers personalized care for managing arthritis, including diagnostic testing, medication management, pain management strategies, lifestyle counseling, and coordination with specialists such as rheumatologists and physical therapists.",
  },
  {
    q: "What are the symptoms of arthritis?",
    a: "Symptoms of arthritis may vary depending on the type, but common symptoms include joint pain, stiffness, swelling, redness, warmth, and decreased range of motion. Symptoms may come and go or worsen over time.",
  },
  {
    q: "What lifestyle changes can I make to manage my arthritis symptoms?",
    a: "Lifestyle changes such as maintaining a healthy weight, staying physically active with low-impact exercises, practicing joint protection techniques, using assistive devices as needed, managing stress, and eating a balanced diet rich in anti-inflammatory foods can help manage arthritis symptoms.",
  },
  {
    q: "Can ProMed Health Primary Care help me with medication management for my arthritis?",
    a: "Yes, our clinic provides medication management services to help alleviate pain, reduce inflammation, and slow the progression of arthritis. We can prescribe medications such as NSAIDs, DMARDs, corticosteroids, and biologics as appropriate for your individual needs.",
  },
  {
    q: "How can I schedule an appointment for arthritis management?",
    a: "Simply contact our clinic, and our friendly staff will assist you in setting up an appointment with one of our experienced healthcare providers.",
  },
];

export default function Arthritis() {
  return (
    <ServicePage
      badge="Arthritis"
      title="Arthritis Management"
      subtitle="Personalized pain management, medication, and lifestyle strategies to keep you moving comfortably."
      icon={<Activity size={18} color="#fff" />}
      intro="Welcome to ProMed Health Primary Care, where we specialize in providing comprehensive care for arthritis management. Arthritis is a common condition that causes inflammation and stiffness in the joints, affecting millions of people worldwide. Our clinic is dedicated to helping you manage arthritis symptoms and improve your quality of life."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=1600&h=900&fit=crop"
      category="Joint & Musculoskeletal Health"
      readTime="4 min read"
      pullQuote="Living with arthritis doesn't mean living with pain — the right care makes all the difference."
    />
  );
}
