import { Smartphone, Mail } from "lucide-react";

const DownloadCTA = () => {
  return (
    <section id="download" className="py-20 bg-gradient-hero relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Content */}
        <div className="animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
            Download PayBack Buddy and never lose track of money you've lent. 
            Perfect for keeping friendships and finances separate.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button className="btn-primary flex items-center justify-center space-x-2 text-lg px-10 py-4">
              <Smartphone size={24} />
              <span>Get it on Google Play</span>
            </button>
            <button className="btn-outline flex items-center justify-center space-x-2 text-lg px-10 py-4">
              <Mail size={24} />
              <span>Join iOS waitlist</span>
            </button>
          </div>

          {/* Optional Email Form */}
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-2 border border-white/20">
              <input
                type="email"
                placeholder="Enter your email for updates"
                className="flex-1 px-6 py-3 rounded-xl bg-white/90 text-gray-800 placeholder-gray-500 border-none focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="btn-primary whitespace-nowrap">
                Notify Me
              </button>
            </div>
          </div>

          {/* Disclaimer */}
          <p className="text-sm text-white/60 mt-8">
            🔒 We respect your privacy. No spam, just updates about our launch.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DownloadCTA;
