import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "Is PayBack Buddy a payment app?",
      answer: "No, PayBack Buddy is not a payment processing app. It's a loan tracking and reminder tool that helps you keep records of money you've lent and sends WhatsApp reminders. We don't handle any actual money transfers.",
    },
    {
      question: "How do reminders work?",
      answer: "When it's time to send a reminder, PayBack Buddy opens WhatsApp with a pre-filled template message. You can customize the message template and set the frequency (daily, weekly, or monthly). You stay in control of when and how you send reminders.",
    },
    {
      question: "Can I track partial repayments?",
      answer: "Yes, absolutely! PayBack Buddy fully supports partial repayments. You can mark any amount as repaid, and the app will automatically update the remaining balance and continue reminders until the loan is fully paid off.",
    },
    {
      question: "Do you store my WhatsApp messages?",
      answer: "No, we don't store any messages or have access to your WhatsApp conversations. PayBack Buddy only stores loan tracking details like amount, contact name, due date, and your reminder preferences. Your privacy is important to us.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle mt-4">
            Everything you need to know about PayBack Buddy
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-muted rounded-2xl px-6 border-none shadow-card"
              >
                <AccordionTrigger className="text-lg font-semibold text-foreground hover:text-primary hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
