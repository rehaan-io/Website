import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, ShieldAlert, Calendar, HelpCircle, FileText, ChevronDown } from 'lucide-react';
import { api } from '../services/api';

const ProblemDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [problem, setProblem] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);

  useEffect(() => {
    if (slug) {
      setLoading(true);
      api.getProblemBySlug(slug)
        .then(res => {
          setProblem(res);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto space-y-6">
        <div className="h-10 bg-slate-200 rounded-xl w-1/3 animate-pulse" />
        <div className="h-40 bg-slate-200 rounded-3xl animate-pulse" />
        <div className="h-64 bg-slate-200 rounded-3xl animate-pulse" />
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="pt-32 pb-20 px-6 text-center max-w-md mx-auto">
        <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h2 className="text-xl font-serif font-bold text-clinic-primary mb-2">Condition Not Found</h2>
        <p className="text-xs text-slate-500 font-medium mb-6">We could not locate details for this specific dental condition.</p>
        <Link to="/problems" className="px-5 py-2.5 bg-clinic-primary hover:bg-clinic-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider">Back to List</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400 mb-8 border-b border-slate-100 pb-4">
          <Link to="/" className="hover:text-clinic-gold transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/problems" className="hover:text-clinic-gold transition-colors">Dental Problems</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-clinic-primary">{problem.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif text-clinic-primary font-bold mb-4">{problem.title}</h1>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium bg-white p-6 rounded-2xl border border-clinic-primary/5 shadow-sm">
                {problem.overview}
              </p>
            </div>

            {/* Symptoms & Causes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-3xl border border-clinic-primary/5 shadow-sm">
                <h3 className="text-base font-serif font-bold text-clinic-primary mb-4 flex items-center"><span className="text-clinic-gold mr-2">●</span> Common Symptoms</h3>
                <ul className="space-y-3 text-xs text-slate-600 font-medium leading-relaxed">
                  {problem.symptoms.map((symptom: string, i: number) => (
                    <li key={i} className="flex items-start">
                      <span className="text-clinic-gold mr-2">▪</span> {symptom}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-clinic-primary/5 shadow-sm">
                <h3 className="text-base font-serif font-bold text-clinic-primary mb-4 flex items-center"><span className="text-clinic-gold mr-2">●</span> Primary Causes</h3>
                <ul className="space-y-3 text-xs text-slate-600 font-medium leading-relaxed">
                  {problem.causes.map((cause: string, i: number) => (
                    <li key={i} className="flex items-start">
                      <span className="text-clinic-gold mr-2">▪</span> {cause}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Diagnosis & Treatments */}
            <div className="space-y-6">
              <h2 className="text-xl font-serif text-clinic-primary font-bold border-b border-slate-100 pb-3">Clinical Diagnosis & Treatment</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed">
                  <h4 className="font-bold text-clinic-primary mb-2">How We Diagnose</h4>
                  <p>{problem.diagnosis}</p>
                </div>
                <div className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed">
                  <h4 className="font-bold text-clinic-primary mb-2">Treatment Options</h4>
                  <p>{problem.treatment}</p>
                </div>
              </div>
            </div>

            {/* Prevention & Recovery */}
            <div className="space-y-6 bg-clinic-mint p-8 rounded-3xl border border-clinic-primary/5">
              <h2 className="text-xl font-serif text-clinic-primary font-bold border-b border-clinic-primary/10 pb-3">Prevention & Recovery Guides</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed">
                  <h4 className="font-bold text-clinic-primary mb-2">Prevention Measures</h4>
                  <p>{problem.prevention}</p>
                </div>
                <div className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed">
                  <h4 className="font-bold text-clinic-primary mb-2">Recovery Window</h4>
                  <p>{problem.recovery}</p>
                </div>
              </div>
            </div>

            {/* FAQ Accordions */}
            {problem.faq && problem.faq.length > 0 && (
              <div className="space-y-6">
                <h2 className="text-xl font-serif text-clinic-primary font-bold border-b border-slate-100 pb-3">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {problem.faq.map((f: any, idx: number) => (
                    <div key={idx} className="bg-white rounded-2xl border border-clinic-primary/5 shadow-sm overflow-hidden">
                      <button
                        onClick={() => setOpenFAQIndex(openFAQIndex === idx ? null : idx)}
                        className="w-full px-6 py-4 flex justify-between items-center text-left text-xs md:text-sm font-bold text-clinic-primary hover:text-clinic-gold transition-colors"
                      >
                        <span className="flex items-center"><HelpCircle className="w-4.5 h-4.5 text-clinic-gold mr-2.5 shrink-0" /> {f.question}</span>
                        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-200 ${openFAQIndex === idx ? 'rotate-180' : ''}`} />
                      </button>
                      <div className={`px-6 overflow-hidden transition-all duration-300 ${openFAQIndex === idx ? 'pb-4 max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <p className="text-xs text-slate-500 leading-relaxed font-medium pl-7">{f.answer}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Booking CTA */}
          <div className="lg:col-span-1 space-y-6 sticky top-24">
            <div className="bg-clinic-dark text-white p-8 rounded-3xl shadow-lg border border-white/5 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-24 h-24 bg-clinic-gold/10 rounded-full filter blur-xl" />
              <FileText className="w-8 h-8 text-clinic-gold mb-4" />
              <h3 className="text-lg font-serif text-clinic-goldLight font-bold mb-3">When to See Dr. Satish?</h3>
              <p className="text-slate-300 text-xs leading-relaxed mb-6 font-medium">
                {problem.whenToVisit}
              </p>
              <Link
                to="/book"
                className="w-full flex items-center justify-center py-3 bg-clinic-gold hover:bg-clinic-goldLight text-clinic-dark text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md"
              >
                <Calendar className="w-4 h-4 mr-2" /> Book Appointment
              </Link>
            </div>
            
            <div className="bg-clinic-mint border border-clinic-primary/5 p-6 rounded-2xl">
              <h4 className="font-serif font-bold text-clinic-primary text-xs mb-2">Need Immediate Help?</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed font-medium mb-4">If you are in severe pain or experiencing swelling, please call our clinic phone line immediately.</p>
              <a href="tel:+919985897927" className="text-xs font-bold text-clinic-gold hover:text-clinic-primary transition-colors flex items-center">
                📞 Call Doctor: +91 99858 97927
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProblemDetail;
