import { Zap, MessageCircle, TrendingUp, Clock } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Zap className="text-primary" size={32} />,
      title: "Add every loan in seconds",
      description: "Quick entry form to log loans with amount, contact, date, and reason. Add loans on-the-go without hassle.",
    },
    {
      icon: <MessageCircle className="text-primary" size={32} />,
      title: "Smart WhatsApp reminders",
      description: "Set custom reminder frequency and templates. One tap opens WhatsApp with your pre-filled reminder message.",
    },
    {
      icon: <TrendingUp className="text-primary" size={32} />,
      title: "Full & partial repayments",
      description: "Track every rupee returned. Mark full or partial payments and watch your balance update automatically.",
    },
    {
      icon: <Clock className="text-primary" size={32} />,
      title: "Old loans, not forgotten",
      description: "Backlog older loans you've already given. Set past dates and keep your complete lending history organized.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="section-title">Why you'll love PayBack Buddy</h2>
          <p className="section-subtitle mt-4">
            Powerful features designed for everyday lending situations
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-card card-hover animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-primary/10 rounded-2xl w-16 h-16 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
