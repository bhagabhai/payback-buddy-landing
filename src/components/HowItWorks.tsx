import { FileText, Bell, CheckCircle } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      number: "1",
      icon: <FileText className="text-white" size={28} />,
      title: "Create a loan entry",
      description: "Add loan details: contact, amount, reason, and due date in seconds.",
    },
    {
      number: "2",
      icon: <Bell className="text-white" size={28} />,
      title: "Set reminders & templates",
      description: "Choose reminder frequency and customize WhatsApp message templates.",
    },
    {
      number: "3",
      icon: <CheckCircle className="text-white" size={28} />,
      title: "Track repayments",
      description: "Mark full or partial payments and let the app handle the rest automatically.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle mt-4">
            Three simple steps to never forget who owes you money
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Card */}
              <div className="bg-gradient-card rounded-2xl p-8 shadow-card card-hover border border-border h-full">
                {/* Number Badge */}
                <div className="bg-gradient-orange rounded-full w-14 h-14 flex items-center justify-center mb-6 shadow-orange">
                  <span className="text-2xl font-bold text-white">{step.number}</span>
                </div>

                {/* Icon */}
                <div className="bg-primary rounded-xl w-16 h-16 flex items-center justify-center mb-6">
                  {step.icon}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector Arrow (desktop only) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-6 transform -translate-y-1/2 text-primary">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
