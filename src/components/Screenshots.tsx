import dashboardImg from "../assets/screenshot-dashboard.png";
import lendImg from "../assets/screenshot-lend.png";
import oldLoanImg from "../assets/screenshot-old-loan.png";
import historyImg from "../assets/screenshot-history.png";

const Screenshots = () => {
  const screens = [
    {
      image: dashboardImg,
      label: "Dashboard",
      subtitle: "who owes you",
    },
    {
      image: lendImg,
      label: "Create new loan",
      subtitle: "reminder",
    },
    {
      image: oldLoanImg,
      label: "Old loan",
      subtitle: "setup",
    },
    {
      image: historyImg,
      label: "Loan history",
      subtitle: "tracking",
    },
  ];

  return (
    <section id="screenshots" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="section-title">See It In Action</h2>
          <p className="section-subtitle mt-4">
            A glimpse of PayBack Buddy's clean and intuitive interface
          </p>
        </div>

        {/* Screenshots Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {screens.map((screen, index) => (
            <div
              key={index}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-card card-hover overflow-hidden p-6">
                <img 
                  src={screen.image} 
                  alt={`${screen.label} - ${screen.subtitle}`}
                  className="w-full h-auto rounded-xl shadow-lg"
                />
                <div className="mt-4 text-center">
                  <h3 className="text-lg font-bold text-foreground">
                    {screen.label}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {screen.subtitle}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-sm text-muted-foreground italic">
          ℹ️ Screens shown are conceptual. Final design may vary.
        </p>
      </div>
    </section>
  );
};

export default Screenshots;
