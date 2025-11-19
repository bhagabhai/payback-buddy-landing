import { Smartphone, TrendingUp, Users } from "lucide-react";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-6 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
              <span className="text-sm font-medium">🚀 Beta launching in 2026</span>
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              PayBack Buddy
            </h1>

            {/* Tagline */}
            <p className="text-2xl md:text-3xl font-semibold text-primary">
              "Track every rupee you lend. Get paid back on time."
            </p>

            {/* Description */}
            <p className="text-lg text-white/80 max-w-xl">
              PayBack Buddy is your personal loan reminder manager. Every time you lend money to friends or family, you can record the amount, set WhatsApp reminder templates, track full or partial repayments, and keep a clean history of who owes you what.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="btn-primary flex items-center justify-center space-x-2">
                <Smartphone size={20} />
                <span>Get it on Google Play</span>
              </button>
              <button className="btn-outline flex items-center justify-center space-x-2">
                <Smartphone size={20} />
                <span>Coming soon on App Store</span>
              </button>
            </div>

            {/* Disclaimer */}
            <p className="text-sm text-white/60 pt-2">
              💡 We only track loans. No payments processed.
            </p>
          </div>

          {/* Right Content - Mobile Mockup */}
          <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative mx-auto max-w-sm">
              {/* Phone Frame */}
              <div className="relative bg-white rounded-[3rem] shadow-2xl p-4 border-8 border-gray-800">
                <div className="bg-gradient-to-br from-[hsl(0,0%,97%)] to-white rounded-[2.5rem] p-6 h-[600px] flex flex-col">
                  {/* Status Bar */}
                  <div className="flex justify-between items-center mb-6 text-xs text-gray-600">
                    <span>9:41</span>
                    <div className="flex space-x-1">
                      <div className="w-4 h-4 bg-gray-300 rounded"></div>
                      <div className="w-4 h-4 bg-gray-300 rounded"></div>
                    </div>
                  </div>

                  {/* App Header */}
                  <h2 className="text-2xl font-bold mb-6 text-gray-800">My Loans</h2>

                  {/* Loan Card */}
                  <div className="bg-white rounded-2xl shadow-card p-5 mb-4 border border-border">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold text-lg text-gray-800">John Sharma</p>
                        <p className="text-sm text-muted-foreground">Due in 3 days</p>
                      </div>
                      <span className="text-2xl font-bold text-primary">₹2,000</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <span className="bg-success/10 text-success px-2 py-1 rounded-full text-xs">
                        Weekly WhatsApp reminder
                      </span>
                    </div>
                  </div>

                  {/* Partial Payment Card */}
                  <div className="bg-white rounded-2xl shadow-card p-5 mb-4 border border-border">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold text-lg text-gray-800">Priya Kumar</p>
                        <p className="text-sm text-success">Partial paid ₹500</p>
                      </div>
                      <span className="text-2xl font-bold text-primary">₹1,500</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-success h-2 rounded-full" style={{ width: "25%" }}></div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="mt-auto grid grid-cols-2 gap-3">
                    <div className="bg-primary/5 rounded-xl p-3 text-center">
                      <p className="text-xs text-muted-foreground">Total Tracked</p>
                      <p className="text-lg font-bold text-primary">₹7,800</p>
                    </div>
                    <div className="bg-primary/5 rounded-xl p-3 text-center">
                      <p className="text-xs text-muted-foreground">Active Reminders</p>
                      <p className="text-lg font-bold text-primary">12</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badges */}
              <div className="absolute -right-4 top-20 bg-white rounded-2xl shadow-orange p-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="text-success" size={20} />
                  <div>
                    <p className="text-xs text-muted-foreground">Total Tracked</p>
                    <p className="font-bold text-primary">₹7,800</p>
                  </div>
                </div>
              </div>

              <div className="absolute -left-4 bottom-40 bg-white rounded-2xl shadow-orange p-4 animate-fade-in" style={{ animationDelay: "0.6s" }}>
                <div className="flex items-center space-x-2">
                  <Users className="text-primary" size={20} />
                  <div>
                    <p className="text-xs text-muted-foreground">Active Reminders</p>
                    <p className="font-bold text-primary">12</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
