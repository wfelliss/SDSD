import { WifiOff, RefreshCw } from "lucide-react"; 

const Maintenance = () => {
  const handleRetry = () => {
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-dark blueprint text-on-dark p-4 font-sans">
      
      <div className="max-w-md w-full bg-dark-surface rounded-xl shadow-lg p-8 text-center border border-line-dark">

        <div className="flex items-center justify-center gap-3 mb-8">
          <img src="/logo-full.png" alt="" className="size-14 shrink-0" />
          <p className="heading-display text-xl leading-none">Sheffield Downhill Racing</p>
        </div>

        <div className="flex justify-center mb-6">
          <div className="bg-accent-2/10 p-4 rounded-full">
            <WifiOff className="w-10 h-10 text-accent-2" />
          </div>
        </div>

        <h1 className="text-2xl font-bold mb-2">
          Service Unavailable
        </h1>
        
        <p className="text-on-dark-muted mb-8 leading-relaxed">
          We are currently having trouble connecting to our servers.
          <br className="hidden sm:block" />
          Please check back in a few moments.
        </p>

        <button
          onClick={handleRetry}
          className="group w-full flex items-center justify-center gap-2 bg-accent hover:bg-on-dark text-on-accent font-semibold py-3 px-6 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-dark active:scale-[0.98]"
        >
          <RefreshCw className="w-5 h-5 transition-transform duration-500 group-hover:rotate-180" />
          Retry Connection
        </button>
      </div>
    </div>
  );
};

export default Maintenance;