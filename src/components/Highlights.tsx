import { Brain, Users, Heart } from "lucide-react";

const Highlights = () => {
  const highlights = [
    {
      icon: <Brain className="text-primary" size={32} />,
      text: "Never forget who owes you",
    },
    {
      icon: <Users className="text-primary" size={32} />,
      text: "Perfect for friends & family",
    },
    {
      icon: <Heart className="text-primary" size={32} />,
      text: "Designed for everyday lending",
    },
  ];

  return (
    <section className="py-16 bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center space-y-4 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-white rounded-2xl p-4 shadow-card">
                {highlight.icon}
              </div>
              <p className="text-lg font-semibold text-foreground">
                {highlight.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
