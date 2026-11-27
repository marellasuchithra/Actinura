import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, AlertCircle, CreditCard, ArrowLeft, Lock } from 'lucide-react';
import { FALLBACK_COURSES } from '../services/api';

export default function Checkout() {
  const [searchParams] = useSearchParams();
  const courseSlug = searchParams.get('course') || 'full-stack-web-development';

  const [course, setCourse] = useState(null);
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);

  useEffect(() => {
    const found = FALLBACK_COURSES.find((c) => c.slug === courseSlug) || FALLBACK_COURSES[0];
    setCourse(found);
  }, [courseSlug]);

  if (!course) {
    return <div className="p-12 text-center text-slate-500">Loading checkout...</div>;
  }

  const baseFee = course.fees !== undefined && course.fees !== null ? Number(course.fees) : 0;
  const discountAmount = (baseFee * discountPercent) / 100;
  const finalPayable = Math.max(0, baseFee - discountAmount);

  const applyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'EARLYBIRD10') {
      setDiscountPercent(10);
      setPromoMessage('Promo code applied: 10% Early Bird Discount!');
    } else if (promoCode.trim().toUpperCase() === 'ACTINURA20') {
      setDiscountPercent(20);
      setPromoMessage('Promo code applied: 20% Special Cohort Discount!');
    } else {
      setDiscountPercent(0);
      setPromoMessage('Invalid promo code.');
    }
  };

  const handleSimulatePayment = async (statusToSimulate = 'success') => {
    setLoading(true);

    // Simulated payment delay
    setTimeout(() => {
      setLoading(false);
      if (statusToSimulate === 'success') {
        setPaymentResult({
          status: 'success',
          orderId: 'order_' + Math.random().toString(36).substring(2, 10).toUpperCase(),
          paymentId: 'pay_' + Math.random().toString(36).substring(2, 12).toUpperCase(),
          receipt: 'REC-' + Date.now().toString(36).toUpperCase(),
          amount: finalPayable,
          courseTitle: course.title,
          date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })
        });
      } else {
        setPaymentResult({
          status: 'failed',
          message: 'Test payment failed: Simulation of bank card decline.'
        });
      }
    }, 1200);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        <Link to={`/courses/${course.slug}`} className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-800 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Course
        </Link>

        {paymentResult && paymentResult.status === 'success' ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xl text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h1 className="text-2xl font-black text-slate-900">Payment Confirmed!</h1>
              <p className="text-xs text-slate-500 mt-1">Enrollment successfully registered for {paymentResult.courseTitle}</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-3 font-mono">
              <div className="flex justify-between"><span className="text-slate-400">Status:</span><span className="font-bold text-emerald-600">CAPTURED (Verified)</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Order ID:</span><span className="text-slate-800">{paymentResult.orderId}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Payment ID:</span><span className="text-slate-800">{paymentResult.paymentId}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Receipt Ref:</span><span className="text-slate-800">{paymentResult.receipt}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Amount Paid:</span><span className="font-bold text-slate-900">₹{paymentResult.amount.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Date:</span><span className="text-slate-800">{paymentResult.date}</span></div>
            </div>

            <div className="flex gap-4 justify-center">
              <Link to="/courses" className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-xs shadow-md">
                Browse Courses
              </Link>
              <button onClick={() => window.print()} className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50">
                Print Receipt
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-8">
            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-widest">Actinura Checkout</span>
                <h1 className="text-2xl font-extrabold text-slate-900 mt-0.5">{course.title}</h1>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                <Lock className="w-3.5 h-3.5" /> 256-Bit SSL Encrypted
              </div>
            </div>

            {/* Fee Breakdown */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Standard Tuition Fee:</span>
                <span className="font-semibold text-slate-900">₹{baseFee.toLocaleString('en-IN')}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Discount ({discountPercent}%):</span>
                  <span>- ₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="pt-3 border-t border-slate-100 flex justify-between text-base font-bold text-slate-900">
                <span>Total Payable Amount:</span>
                <span className="text-blue-600 text-xl">₹{finalPayable.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Promo Code Input */}
            <form onSubmit={applyPromo} className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Have a coupon code? (Try: EARLYBIRD10)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 p-2.5 rounded-xl border border-slate-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase"
                />
                <button type="submit" className="px-4 py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800">
                  Apply
                </button>
              </div>
              {promoMessage && (
                <p className={`text-xs ${discountPercent > 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                  {promoMessage}
                </p>
              )}
            </form>

            {/* Simulated Payment Trigger Buttons */}
            <div className="pt-6 border-t border-slate-100 space-y-4">
              <button
                disabled={loading}
                onClick={() => handleSimulatePayment('success')}
                className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
              >
                <CreditCard className="w-5 h-5" />
                {loading ? 'Securing Transaction...' : `Pay ₹${finalPayable.toLocaleString('en-IN')} (Razorpay Test Mode)`}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Test Mode Active — No real funds will be deducted.</span>
              </div>
            </div>

            {paymentResult && paymentResult.status === 'failed' && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{paymentResult.message}</span>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
