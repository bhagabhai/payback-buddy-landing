import { LayoutDashboard, FilePlus, Wallet, History } from "lucide-react";

const Screenshots = () => {
  const screens = [
    {
      icon: <LayoutDashboard className="text-primary" size={40} />,
      label: "Dashboard",
      subtitle: "who owes you",
      gradient: "from-orange-100 to-orange-50",
    },
    {
      icon: <FilePlus className="text-primary" size={40} />,
      label: "Create new loan",
      subtitle: "reminder",
      gradient: "from-blue-100 to-blue-50",
    },
    {
      icon: <Wallet className="text-primary" size={40} />,
      label: "Partial payment",
      subtitle: "tracking",
      gradient: "from-green-100 to-green-50",
    },
    {
      icon: <History className="text-primary" size={40} />,
      label: "Old loan",
      subtitle: "setup",
      gradient: "from-purple-100 to-purple-50",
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
              <div className={`bg-gradient-to-br ${screen.gradient} rounded-2xl shadow-card card-hover overflow-hidden`}>
                {/* Phone Frame */}
                <div className="p-6 pb-8">
                  <div className="bg-white rounded-3xl shadow-lg p-6 border-4 border-gray-800 aspect-[9/16]">
                    {/* Status Bar */}
                    <div className="flex justify-between items-center mb-6 text-xs text-gray-500">
                      <span>9:41</span>
                      <div className="flex space-x-1">
                        <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                        <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col items-center justify-center h-full -mt-12">
                      <div className="bg-primary/10 rounded-3xl p-6 mb-4">
                        {screen.icon}
                      </div>
                      <h3 className="text-lg font-bold text-center text-foreground">
                        {screen.label}
                      </h3>
                      <p className="text-sm text-muted-foreground text-center">
                        {screen.subtitle}
                      </p>
                    </div>
                  </div>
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
