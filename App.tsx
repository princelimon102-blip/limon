
import React, { useState } from 'react';
import { Button } from './components/Button';
import { AiAssistant } from './components/AiAssistant';
import { OrderData, Division } from './types';

const App: React.FC = () => {
  const [formData, setFormData] = useState<OrderData>({
    fullName: '',
    mobileNumber: '',
    email: '',
    division: '',
    address: '',
    productName: '',
    quantity: 1,
    paymentMethod: 'COD'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center animate-in zoom-in duration-300">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
            ✓
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">অর্ডার সফল হয়েছে!</h2>
          <p className="text-slate-600 mb-8">
            ধন্যবাদ {formData.fullName}! Molla.Com-এ আপনার অর্ডারটি আমরা গ্রহণ করেছি। খুব শীঘ্রই আমাদের প্রতিনিধি আপনার সাথে যোগাযোগ করবেন।
          </p>
          <Button onClick={() => window.location.reload()} fullWidth>
            আরও কেনাকাটা করুন
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-4 py-4 md:px-8">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#ff6801]">Molla</span>
            <span className="text-2xl font-bold text-slate-800">.Com</span>
          </div>
          <div className="hidden md:flex gap-6 text-slate-600 font-medium">
            <a href="#" className="hover:text-[#ff6801] transition-colors">হোম</a>
            <a href="#" className="hover:text-[#ff6801] transition-colors">অফার</a>
            <a href="#" className="hover:text-[#ff6801] transition-colors">যোগাযোগ</a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12 flex flex-col lg:flex-row gap-12">
        {/* Left Side: Product Preview */}
        <div className="flex-1 space-y-8 order-2 lg:order-1">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <img 
              src="https://picsum.photos/seed/gadget/800/600" 
              alt="Premium Gadget" 
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <span className="inline-block px-3 py-1 bg-orange-100 text-[#ff6801] rounded-full text-xs font-bold mb-4">
                ট্রেন্ডিং আইটেম
              </span>
              <h1 className="text-3xl font-bold text-slate-800 mb-4">অত্যাধুনিক স্মার্ট গ্যাজেট ২০২৪</h1>
              <p className="text-slate-600 leading-relaxed mb-6">
                আপনার লাইফস্টাইলকে আরও সহজ এবং স্মার্ট করতে Molla.Com-এর এই বিশেষ অফার। চমৎকার ডিজাইন এবং টেকসই বিল্ড কোয়ালিটির এই প্রোডাক্টটি এখন পাচ্ছেন আকর্ষণীয় মূল্যে।
              </p>
              <div className="flex items-end gap-3 mb-6">
                <span className="text-4xl font-black text-[#ff6801]">৳ ২,৪৯০</span>
                <span className="text-lg text-slate-400 line-through">৳ ৩,৫০০</span>
              </div>
              <ul className="space-y-3">
                {['১ বছরের অফিশিয়াল ওয়ারেন্টি', '২৪ ঘণ্টার মধ্যে ঢাকা ডেলিভারি', '৭ দিনের রিটার্ন পলিসি'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-700">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Side: Order Form */}
        <div className="w-full lg:w-[450px] order-1 lg:order-2">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 sticky top-24">
            <h2 className="text-2xl font-bold text-slate-800 mb-1">অর্ডার সম্পন্ন করুন</h2>
            <p className="text-sm text-slate-500 mb-8">নিচের ফর্মটি পূরণ করে আপনার অর্ডারটি কনফার্ম করুন।</p>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">পূর্ণ নাম</label>
                <input 
                  type="text" 
                  name="fullName"
                  required
                  placeholder="আপনার নাম লিখুন"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#ff6801] focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">মোবাইল নাম্বার</label>
                  <input 
                    type="tel" 
                    name="mobileNumber"
                    required
                    placeholder="01XXXXXXXXX"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#ff6801] focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">ইমেইল (ঐচ্ছিক)</label>
                  <input 
                    type="email" 
                    name="email"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#ff6801] focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">বিভাগ</label>
                <select 
                  name="division"
                  required
                  value={formData.division}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#ff6801] focus:border-transparent outline-none transition-all appearance-none"
                >
                  <option value="">বিভাগ নির্বাচন করুন</option>
                  {Object.values(Division).map(div => (
                    <option key={div} value={div}>{div}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">সম্পূর্ণ ঠিকানা</label>
                <textarea 
                  name="address"
                  required
                  rows={3}
                  placeholder="বাড়ি নং, রোড নং, এলাকা..."
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#ff6801] focus:border-transparent outline-none transition-all resize-none"
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-semibold text-slate-700 block">পেমেন্ট মেথড</label>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { id: 'COD', label: 'ক্যাশ অন ডেলিভারি', icon: '🚚' },
                    { id: 'bKash', label: 'বিকাশ (bKash)', icon: '📱' },
                    { id: 'Nagad', label: 'নগদ (Nagad)', icon: '💰' }
                  ].map(method => (
                    <label 
                      key={method.id}
                      className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.paymentMethod === method.id 
                          ? 'border-[#ff6801] bg-orange-50' 
                          : 'border-slate-100 bg-white hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{method.icon}</span>
                        <span className="font-medium text-slate-700">{method.label}</span>
                      </div>
                      <input 
                        type="radio" 
                        name="paymentMethod"
                        value={method.id}
                        checked={formData.paymentMethod === method.id}
                        onChange={handleChange}
                        className="w-4 h-4 text-[#ff6801] focus:ring-[#ff6801]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <Button type="submit" fullWidth disabled={isLoading} className="mt-8">
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    অর্ডার প্রসেস হচ্ছে...
                  </span>
                ) : (
                  'অর্ডার কনফার্ম করুন'
                )}
              </Button>
            </form>
          </div>
        </div>
      </main>

      <AiAssistant />
      
      <footer className="mt-12 py-12 bg-slate-900 text-white text-center">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-2xl font-bold text-[#ff6801]">Molla</span>
            <span className="text-2xl font-bold">.Com</span>
          </div>
          <p className="text-slate-400 text-sm mb-6">আমাদের সাথে কেনাকাটা করার জন্য ধন্যবাদ। আমরা আপনার আস্থার প্রতীক।</p>
          <div className="flex justify-center gap-6 mb-8">
            {['Facebook', 'Instagram', 'WhatsApp'].map(social => (
              <a key={social} href="#" className="text-slate-400 hover:text-white transition-colors">{social}</a>
            ))}
          </div>
          <p className="text-xs text-slate-500">© ২০২৪ মোল্লা ডট কম লিমিটেড। সর্বস্বত্ব সংরক্ষিত।</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
