import { Baby } from "lucide-react";
import ServicePage from "../components/ServicePage";

const faqs = [
  {
    q: "What women's health services does ProMed Health Primary Care offer?",
    a: "Our clinic offers a wide range of women's health services, including annual well-woman exams, contraceptive counseling, fertility evaluation, prenatal care, menopause management, and screenings for breast and cervical cancer.",
  },
  {
    q: "How can ProMed Health Primary Care help me with my gynecological health?",
    a: "Our experienced healthcare providers specialize in women's health and can provide personalized care tailored to your unique needs. Whether you need a routine Pap smear, contraception counseling, or treatment for a gynecological issue, we're here to help.",
  },
  {
    q: "What should I expect during a well-woman exam?",
    a: "During a well-woman exam, your healthcare provider will perform a physical examination, including a breast and pelvic exam. They may also discuss your medical history, perform screenings for sexually transmitted infections, and provide counseling on preventive health measures.",
  },
  {
    q: "How often should I have a well-woman exam?",
    a: "The frequency of well-woman exams may vary depending on factors such as age, reproductive health, and medical history. In general, most women should have a well-woman exam annually.",
  },
  {
    q: "What screenings are important for women's health?",
    a: "Important screenings for women include Pap smears to screen for cervical cancer, mammograms to screen for breast cancer, bone density tests to screen for osteoporosis, and screenings for sexually transmitted infections.",
  },
  {
    q: "How can I find support for women's health issues at ProMed Health Primary Care?",
    a: "Our clinic provides a supportive and compassionate environment where women can feel comfortable discussing their health concerns. We offer personalized care, education, and resources to help you make informed decisions about your health and well-being.",
  },
];

export default function WomensCare() {
  return (
    <ServicePage
      badge="Women's Care"
      title="Women's Care"
      subtitle="Compassionate and comprehensive care for women of all ages, at every stage of life."
      icon={<Baby size={18} color="#fff" />}
      intro="Welcome to ProMed Health Primary Care, where we provide compassionate and comprehensive care for women of all ages. We understand the unique healthcare needs of women and are committed to supporting you in every stage of life."
      faqs={faqs}
      bookingHref="https://health.healow.com/PHPC"
      heroImage="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1600&h=900&fit=crop&crop=top"
      category="Women's Health"
      readTime="5 min read"
    />
  );
}
