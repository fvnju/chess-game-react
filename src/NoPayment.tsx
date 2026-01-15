import { motion } from "framer-motion";
import { Lock, CreditCard, AlertCircle, Phone } from "lucide-react";

export default function NoPayment() {
  return (
    <div className="min-h-screen min-w-screen w-full bg-slate-50 flex items-center justify-center p-4 font-sans text-slate-800">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
      >
        {/* Header Section - OPay Green Style */}
        <div className="bg-[#00c853] p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-black/5 rounded-full translate-x-1/3 translate-y-1/3 blur-xl pointer-events-none" />

          <motion.div
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.2,
            }}
            className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-4"
          >
            <Lock className="w-10 h-10 text-[#00c853]" strokeWidth={2.5} />
          </motion.div>

          <h1 className="text-2xl font-bold text-white mb-1">
            Service Suspended
          </h1>
          <p className="text-white/90 text-sm font-medium">
            Outstanding Payment Required
          </p>
        </div>

        {/* Content Section */}
        <div className="p-8 space-y-6">
          <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 flex gap-3 text-start">
            <AlertCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="font-semibold text-orange-800 text-sm">
                Action Required
              </h3>
              <p className="text-orange-700/80 text-xs leading-relaxed">
                The access to this project has been temporarily restricted due
                to non-payment (for days) for development services rendered.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                <CreditCard className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                  Amount Due
                </p>
                <p className="text-lg font-bold text-slate-900">
                  Pending Settlement
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-3">
            <p className="text-center text-sm text-slate-500 px-4">
              Please contact the administrator or developer to settle the
              invoice and restore full access immediately.
            </p>

            <button className="w-full bg-[#00c853] hover:bg-[#00b34a] active:scale-[0.98] transition-all text-white font-bold py-4 rounded-xl shadow-lg shadow-[#00c853]/20 flex items-center justify-center gap-2 group">
              <Phone className="w-5 h-5" />
              <span>Contact Developer</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Footer Branding */}
      <div className="fixed bottom-6 text-center">
        <p className="text-slate-400 text-xs font-semibold tracking-widest uppercase opacity-50">
          Secured by DevGuard
        </p>
      </div>
    </div>
  );
}
