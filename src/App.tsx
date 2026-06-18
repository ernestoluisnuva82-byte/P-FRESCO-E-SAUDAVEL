import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingDown, Sparkles, Zap, ShieldCheck, Users, Leaf, Star, 
  ShieldAlert, Droplets, X, ChevronDown, CheckCircle2, Lock, 
  CreditCard, Download, BookOpen, Heart, Info, Percent, 
  ShoppingBag, Clock, ArrowRight, Shield, Award, Check
} from 'lucide-react';
import { TESTIMONIALS, BENEFITS, STEPS, BONUSES, FAQS, QUIZ_QUESTIONS } from './data';

export default function App() {
  // Navigation / Interactive States
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<'pix' | 'card'>('pix');
  
  // Interactive Quiz States
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizAnalysisComplete, setQuizAnalysisComplete] = useState(false);
  
  // Checkout Simulator States
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'form' | 'processing' | 'done'>('form');
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [paymentErrors, setPaymentErrors] = useState<string>('');

  // Scarcity Timer & Social Proof States
  const [timeLeft, setTimeLeft] = useState(899); // 15 mins
  const [recentBuyersCount, setRecentBuyersCount] = useState(14);
  const [currentDateFormatted, setCurrentDateFormatted] = useState('');

  // Calculate dynamic date & timer
  useEffect(() => {
    const dates = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
    const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
    const now = new Date();
    const dayName = dates[now.getDay()];
    const day = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    setCurrentDateFormatted(`${dayName}, ${day} de ${month} de ${year}`);

    // Scarcity countdown
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) return 899; // Loop back for demonstration safety
        return prev - 1;
      });
    }, 1000);

    // Dynamic reader fluctuation
    const intervalReaders = setInterval(() => {
      setRecentBuyersCount((prev) => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const next = prev + change;
        return next < 7 ? 7 : next > 22 ? 22 : next;
      });
    }, 4500);

    return () => {
      clearInterval(timer);
      clearInterval(intervalReaders);
    };
  }, []);

  const formatTimer = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleQuizAnswer = (points: number) => {
    const nextAnswers = [...quizAnswers, points];
    setQuizAnswers(nextAnswers);
    
    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      setQuizFinished(true);
      // Simulate medical analysis layout loading
      setTimeout(() => {
        setQuizAnalysisComplete(true);
      }, 2000);
    }
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setQuizStep(0);
    setQuizAnswers([]);
    setQuizFinished(false);
    setQuizAnalysisComplete(false);
  };

  const calculateQuizScore = () => {
    return quizAnswers.reduce((a, b) => a + b, 0);
  };

  const executeCheckoutSimulation = (e: FormEvent) => {
    e.preventDefault();
    
    // Set a fallback display name if left empty
    if (!buyerName.trim()) {
      setBuyerName('Leitor Confiante');
    }

    setPaymentErrors('');
    setCheckoutStep('processing');

    setTimeout(() => {
      setCheckoutStep('done');
    }, 2000);
  };

  const triggerScrollToPurchase = () => {
    const pricingSection = document.getElementById('oferta-ancoragem');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-brand-warm-sand font-sans text-slate-800 antialiased selection:bg-brand-mint selection:text-brand-teal">
      
      {/* 1. Header Alert Scarcity Bar */}
      <div id="notice-bar" className="w-full bg-brand-primary text-white py-1.5 px-4 text-center text-xs md:text-sm font-medium tracking-wide border-b border-white stroke-none">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
          <span><strong className="text-emerald-300">Desconto de 71%</strong> apenas pelas próximas horas.</span>
        </div>
      </div>

      {/* 2. Brand Header */}
      <header className="w-full bg-white/70 backdrop-blur-md border-b border-emerald-100 sticky top-0 z-30 transition-all duration-300">
        <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-center justify-center relative">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif font-bold text-lg md:text-xl tracking-tight text-brand-primary">Pé<span className="text-brand-teal italic font-bold">Fresco</span></span>
              <span className="text-[10px] block font-mono uppercase tracking-widest text-[#059669]/60 -mt-1 font-semibold">Saúde Natural</span>
            </div>
          </div>

          <div className="absolute right-4 hidden lg:flex items-center gap-1.5 text-xs text-slate-500 bg-[#f0fdf4]/50 px-3 py-1.5 rounded-full border border-emerald-100">
            <ShieldCheck className="w-4 h-4 text-brand-teal" />
            <span>Conexão 100% Criptografada</span>
          </div>
        </div>
      </header>

      {/* Hero Section Container */}
      <section className="relative overflow-hidden pt-6 pb-10 md:py-12 lg:py-14 bg-gradient-to-b from-brand-mint/55 via-brand-warm-sand to-brand-warm-sand">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <div className="inline-block px-3.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest rounded-full">
                Guia Completo de Cuidados Práticos
              </div>

              {/* Impactful Title with Serif style */}
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                Recupere a liberdade de <span className="text-brand-teal underline decoration-emerald-200 decoration-wavy underline-offset-4">tirar os sapatos</span> sem medo.
              </h1>

              {/* Empathetic Subtitle */}
              <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Sabemos como é constrangedor evitar visitas ou academia por causa do odor. Nosso método caseiro, prático e focado na saúde reconstrói a proteção dermo-ácida natural dos seus pés em 15 dias, usando apenas ingredientes que você já possui em sua despensa.
              </p>

              {/* Verified visual illustration from Google Drive */}
              <div className="my-4 max-w-lg mx-auto lg:mx-0 overflow-hidden rounded-2xl border border-slate-100/80 shadow-sm bg-slate-50">
                <img 
                  src="https://lh3.googleusercontent.com/d/1v89bYv3fspDcsCdZGtBsCw1HJTQAofFH" 
                  alt="Demonstração do Método Pé Fresco" 
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Natural Tones custom avatars panel */}
              <div className="flex gap-4 items-center justify-center lg:justify-start">
                <div className="flex -space-x-3 shrink-0">
                  <img 
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=80&h=80" 
                    alt="Usuário do Método" 
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm bg-slate-100"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=80&h=80" 
                    alt="Usuário do Método" 
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm bg-slate-100"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=80&h=80" 
                    alt="Usuário do Método" 
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm bg-slate-100"
                  />
                </div>
                <div className="text-sm text-slate-600 text-left">
                  <div className="font-bold text-slate-900">+4.800 pessoas</div>
                  <div className="text-xs">já eliminaram as bactérias ruins e voltaram a andar sem calçado com confiança.</div>
                </div>
              </div>

              {/* Social Proof Live Alert */}
              <div className="flex items-center justify-center lg:justify-start gap-3 bg-white/95 rounded-2xl p-3.5 border border-emerald-100/50 shadow-sm max-w-md mx-auto lg:mx-0">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
                </span>
                <span className="text-xs text-slate-600 font-medium">
                  💳 <strong className="text-slate-900">{recentBuyersCount} pessoas</strong> estão lendo esta página e iniciando o método hoje.
                </span>
              </div>

              {/* Call to Act Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2">
                <button
                  onClick={triggerScrollToPurchase}
                  className="bg-brand-sage-dark hover:bg-brand-sage-dark/95 text-white font-bold text-md px-8 py-4 rounded-xl cursor-pointer transition-all duration-200 shadow-md shadow-brand-sage-dark/20 text-center flex items-center justify-center gap-2 group transform active:scale-95"
                >
                  <span>GARANTIR ACESSO IMEDIATO</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => {
                    setQuizStarted(true);
                    document.getElementById('quiz-diagnostic')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-white hover:bg-slate-50 text-slate-700 hover:text-brand-teal font-semibold text-sm px-6 py-4 rounded-xl border border-slate-200 transition-all duration-200 cursor-pointer shadow-sm text-center"
                >
                  Fazer Teste Sintomas Grátis
                </button>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 pt-1">
                <div className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Acesso imediato no e-mail</span>
                </div>
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>Garantia de 15 Dias</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Mockup Column */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              {/* CSS Created 3D Book Mockup */}
              <div className="relative group perspective-1000">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-100 to-emerald-50 rounded-3xl blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Book */}
                <div className="relative w-64 h-88 bg-gradient-to-br from-brand-sage-dark to-brand-primary rounded-r-2xl shadow-2xl transition-transform duration-500 hover:rotate-y-12 transform-preserve-3d flex flex-col justify-between p-6 overflow-hidden border-y border-r border-[#3a6e60]/30 select-none">
                  {/* Subtle Book Spine shadow overlay */}
                  <div className="absolute left-0 top-0 bottom-0 w-3.5 bg-gradient-to-r from-black/20 to-transparent"></div>
                  
                  {/* Book Design Accented lines */}
                  <div className="absolute right-0 top-0 w-48 h-48 bg-gradient-to-bl from-teal-500/10 to-transparent rounded-bl-full pointer-events-none"></div>
                  
                  {/* Top stamp */}
                  <div className="border-b border-teal-500/30 pb-2 flex items-center justify-between z-10">
                    <span className="text-[9px] font-mono tracking-widest text-[#a8e6cf] uppercase font-bold">Best Seller Nacional</span>
                  </div>

                  {/* Book Title */}
                  <div className="my-auto z-10">
                    <span className="bg-emerald-400/20 text-[#a8e6cf] text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider inline-block mb-3 border border-emerald-400/10">
                      SAÚDE NATURAL
                    </span>
                    <h2 className="font-serif font-bold text-2xl md:text-3xl text-white tracking-tight leading-tight">
                      Método <br/>
                      <span className="text-emerald-300">Pé Fresco</span>
                    </h2>
                    <p className="text-[11px] text-emerald-100/80 mt-2 font-normal leading-relaxed">
                      O plano definitivo para eliminar o meu odor e regular as glândulas sudoríparas naturalmente.
                    </p>
                  </div>

                  {/* Book Footer Mockup Details */}
                  <div className="border-t border-teal-500/20 pt-4 flex items-center justify-between z-10">
                    <div className="flex flex-col">
                      <span className="text-[8px] uppercase tracking-wider text-slate-400">Autor</span>
                      <span className="text-[10px] text-white font-medium">Clínica de Bioestética Natural</span>
                    </div>
                    {/* Badge Stamp */}
                    <div className="w-10 h-10 rounded-full border border-[#a8e6cf]/40 flex items-center justify-center bg-emerald-950 text-[#a8e6cf] text-[8px] font-bold text-center leading-none">
                      100%<br/>Natural
                    </div>
                  </div>
                </div>

                {/* Slashed Price Badge Floating */}
                <div className="absolute -bottom-4 -right-2 bg-rose-500 text-white font-bold py-2 px-3 text-xs md:text-sm rounded-lg shadow-lg rotate-3 flex flex-col items-center leading-tight">
                  <span className="text-[9px] text-rose-100 font-medium">SÓ HOJE POR:</span>
                  <span className="text-lg font-extrabold">R$ 10,00</span>
                </div>
              </div>

              {/* Trust highlights below book */}
              <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Garantia de Satisfação de 15 dias ou seu dinheiro de volta</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Diagnostic Quiz Section */}
      <section id="quiz-diagnostic" className="w-full py-10 bg-white border-y border-slate-100">
        <div className="max-w-4xl mx-auto px-4">
          
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-[#047857] text-xs font-bold uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
              Diagnóstico de Hábitos
            </span>
            <h2 className="font-serif font-bold text-2xl md:text-3xl text-slate-950 tracking-tight mt-4">
              Descubra por que as soluções tradicionais falharam no seu caso
            </h2>
            <p className="text-slate-500 text-sm md:text-base mt-2">
              Responda a estas <strong className="text-slate-900 font-semibold">3 perguntas rápidas</strong> sobre os seus hábitos diários para receber uma análise imediata de equilíbrio bacteriano.
            </p>
          </div>

          <div className="bg-brand-mint/60 border border-brand-teal/15 rounded-3xl p-6 md:p-8 shadow-sm">
            {!quizStarted && !quizFinished ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-brand-teal/10 flex items-center justify-center mx-auto text-brand-teal mb-4">
                  <ShieldAlert className="w-8 h-8" />
                </div>
                <h3 className="font-serif font-bold text-xl text-slate-950 mb-3">
                  Pronto para descobrir o seu perfil epidérmico?
                </h3>
                <p className="text-sm md:text-base text-slate-600 mb-6 max-w-lg mx-auto">
                  A nossa ferramenta avalia o estresse, o abafamento e o uso de produtos químicos industriais que perturbam o pH do pé, indicando as suas chances de cura acelerada.
                </p>
                <button
                  onClick={() => setQuizStarted(true)}
                  className="bg-brand-teal hover:bg-brand-teal/95 text-white font-bold px-8 py-3.5 rounded-xl cursor-pointer shadow-md shadow-brand-teal/10 active:scale-95 transition-all text-sm"
                >
                  Iniciar Diagnóstico Rápido (30 Segundos)
                </button>
              </div>
            ) : quizStarted && !quizFinished ? (
              <div>
                {/* Quiz Step indicator */}
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-4 bg-slate-50 px-3 py-1.5 rounded-md">
                  <span>QUESTÃO {quizStep + 1} DE {QUIZ_QUESTIONS.length}</span>
                  <span className="font-bold text-brand-teal">Progresso: {Math.round(((quizStep) / QUIZ_QUESTIONS.length) * 100)}%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-6">
                  <div 
                    className="bg-brand-teal h-full transition-all duration-300"
                    style={{ width: `${((quizStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  ></div>
                </div>

                {/* Question Text */}
                <h3 className="font-serif font-bold text-lg md:text-xl text-slate-950 mb-6">
                  {QUIZ_QUESTIONS[quizStep].text}
                </h3>

                {/* Options Grid */}
                <div className="grid grid-cols-1 gap-3.5">
                  {QUIZ_QUESTIONS[quizStep].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuizAnswer(option.points)}
                      className="w-full text-left bg-white hover:bg-brand-teal/5 border border-slate-100 hover:border-brand-teal/30 p-4 rounded-xl cursor-pointer transition-all duration-150 shadow-sm flex items-start gap-3 group"
                    >
                      <div className="w-6 h-6 rounded-full border border-slate-200 group-hover:border-brand-teal group-hover:bg-brand-teal group-hover:text-white flex items-center justify-center text-xs shrink-0 mt-0.5 font-bold text-slate-400">
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <div>
                        <p className="text-sm md:text-base font-semibold text-slate-900 group-hover:text-brand-primary">
                          {option.label}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          {option.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                {/* quiz finished */}
                <AnimatePresence mode="wait">
                  {!quizAnalysisComplete ? (
                    <motion.div 
                      key="analyzing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-10 space-y-4"
                    >
                      <div className="relative w-16 h-16 mx-auto">
                        <div className="absolute inset-0 rounded-full border-4 border-slate-200 border-t-brand-teal animate-spin"></div>
                      </div>
                      <h3 className="font-serif font-bold text-lg text-slate-950">
                        Processando dados metabólicos...
                      </h3>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto font-mono">
                        Avaliando proliferação por derme úmida e efeitos de entupimento por alumínio solúvel.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <div className="flex flex-col md:flex-row items-center gap-4 border-b border-brand-teal/10 pb-4">
                        <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                          <ShieldAlert className="w-6 h-6" />
                        </div>
                        <div className="text-center md:text-left">
                          <h4 className="font-serif font-bold text-lg text-slate-950">
                            Diagnóstico: Sabotagem Química Epitelial Retida
                          </h4>
                          <p className="text-slate-500 text-xs font-mono">
                            Grau de propensão bacteriana: <span className="text-rose-600 font-bold">{calculateQuizScore()}%</span> (Nível Crítico-Moderado)
                          </p>
                        </div>
                      </div>

                      <div className="text-slate-700 text-sm md:text-base space-y-3.5 leading-relaxed bg-white p-5 rounded-2xl border border-slate-100">
                        <p>
                          De acordo com as suas escolhas, seus pés entraram em um <strong className="text-slate-900 font-semibold">Ciclo de Mascaramento Químico</strong>.
                        </p>
                        <p>
                          Ao aplicar talcos e sprays de farmácia, você entope os poros e acumula poeira de alumínio e queratina. As bactérias <em className="text-brand-teal font-medium not-italic">Brevibacterium</em> se alimentam exatamente dessas partículas umedecidas pelo suor represado, gerando compostos de enxofre voláteis mais agressivos.
                        </p>
                        <p className="font-medium text-slate-900 border-l-2 border-brand-teal pl-3">
                          💡 A solução não é limpar mais vezes com sabão comum, mas sim resetar o pH da pele de volta para 5.5, curando a barreira defensiva natural do corpo.
                        </p>
                      </div>

                      <div className="bg-brand-teal/5 p-4 rounded-xl border border-brand-teal/15 flex flex-col sm:flex-row justify-between items-center gap-3">
                        <span className="text-xs md:text-sm text-slate-600 text-center sm:text-left">
                          Nosso e-book ensina a executar o <strong className="text-slate-900">Protocolo de Reset de pH de 15 dias</strong> de forma 100% caseira.
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={triggerScrollToPurchase}
                            className="bg-brand-teal hover:bg-brand-teal/95 text-white font-bold text-xs py-2 px-4 rounded-lg cursor-pointer"
                          >
                            Ir direto para a Solução
                          </button>
                          <button
                            onClick={resetQuiz}
                            className="bg-slate-100 text-slate-500 text-xs py-2 px-3 rounded-lg"
                          >
                            Refazer Teste
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 4. Subtle Pain Point Section */}
      <section className="w-full py-10 md:py-12 bg-brand-warm-sand">
        <div className="max-w-4xl mx-auto px-4">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Visual Icon Column */}
            <div className="md:col-span-5 flex justify-center order-last md:order-first">
              <div className="bg-[#e2f5ee] border border-emerald-100 p-8 rounded-3xl max-w-xs space-y-4 shadow-sm relative">
                <div className="absolute top-4 right-4 bg-emerald-500 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                  Ciência Epitelial
                </div>
                
                <h4 className="font-serif font-bold text-[#113a30] text-lg">
                  O Segredo dos Pés Saudáveis
                </h4>

                <div className="space-y-3.5 text-xs text-brand-sage-dark leading-relaxed">
                  <div className="flex gap-2.5 items-start">
                    <CheckCircle2 className="w-4.5 h-4.5 text-brand-teal shrink-0 mt-0.5" />
                    <span><strong>500.000+ Glândulas:</strong> O pé tem mais glândulas de suor do que qualquer outra área corporal.</span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <CheckCircle2 className="w-4.5 h-4.5 text-brand-teal shrink-0 mt-0.5" />
                    <span><strong>A Bactéria Praga:</strong> O Brevibacterium se banqueteia com células mortas da sola do pé, liberando o fedor do ácido isovalérico.</span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <CheckCircle2 className="w-4.5 h-4.5 text-brand-teal shrink-0 mt-0.5" />
                    <span><strong>Entupimento:</strong> Talco comum prende a bota na evaporação, agindo como estufa úmida ideal para fungos.</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-emerald-900/10 text-[11px] text-[#4d7d70] text-center font-medium italic">
                  "Sabor e odor de mofo não são defeitos genéticos, são estados de desequilíbrio tratáveis."
                </div>
              </div>
            </div>

            {/* Explanation Copy Column */}
            <div className="md:col-span-7 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#416259] font-bold block">
                Por que a culpa nunca foi sua
              </span>
              <h2 className="font-serif font-bold text-2xl md:text-3xl text-slate-900 leading-tight">
                Se você já tentou de tudo e o mau odor sempre volta, <span className="text-brand-teal">você está lutando contra o inimigo errado</span>.
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                A pele sob a sola do seu pé possui necessidades exclusivas. Ao lavar com sabonetes alcalinos comuns de banho ou usar talcos repletos de gesso e parafina, você remove a barreira ácida natural da derme. 
              </p>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Sem esse escudo biológico, os micróbios anaeróbicos colonizam os sapatos e se multiplicam a cada passo. O <strong>Método Pé Fresco</strong> ensina como limpar de vez essas colônias acumuladas, deixando a região estéril do odor, e selar a derme sem obstruir a transpiração.
              </p>

              <div className="bg-white p-4.5 rounded-xl border border-slate-100 flex gap-3.5 items-start shadow-sm">
                <Info className="w-6 h-6 text-brand-teal shrink-0 mt-0.5" />
                <div className="text-xs md:text-sm text-slate-600 leading-relaxed">
                  <strong className="text-slate-900 font-semibold block mb-0.5">Sem químicas perigosas</strong>
                  Nosso guia prescreve apenas receitas puras de base vegetal e mineral, garantindo segurança dermatológica total contra descamações e alergias.
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. Clear Benefits Grid Section */}
      <section className="w-full py-10 md:py-12 bg-gradient-to-r from-teal-900 to-[#122e37] text-white">
        <div className="max-w-5xl mx-auto px-4">
          
          <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
            <span className="bg-brand-teal/20 text-[#a2e8dd] pb-1 pt-1 md:pt-0.5 px-3 rounded-full text-xs font-bold tracking-widest uppercase inline-block mb-3.5">
              BENEFÍCIOS DO PROTOCOLO
            </span>
            <h2 className="font-serif text-2xl md:text-4xl font-bold tracking-tight text-white leading-tight">
              O que faz este guia ser a escolha preferida de milhares de leitores?
            </h2>
            <p className="text-slate-300 text-xs md:text-sm mt-3">
              Um caminho direto, estruturado na compaixão e ciência prática — sem fórmulas caríssimas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((benefit) => {
              return (
                <div key={benefit.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors duration-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-brand-teal/20 text-brand-teal flex items-center justify-center mb-4.5 border border-brand-teal/10">
                      {benefit.iconName === 'TrendingDown' && <TrendingDown className="w-5 h-5" />}
                      {benefit.iconName === 'Sparkles' && <Sparkles className="w-5 h-5 text-emerald-300" />}
                      {benefit.iconName === 'Zap' && <Zap className="w-5 h-5 text-yellow-300" />}
                      {benefit.iconName === 'ShieldCheck' && <ShieldCheck className="w-5 h-5" />}
                      {benefit.iconName === 'Users' && <Users className="w-5 h-5" />}
                      {benefit.iconName === 'Leaf' && <Leaf className="w-5 h-5 text-emerald-400" />}
                    </div>
                    <h3 className="font-serif font-semibold text-lg text-white mb-2 tracking-tight">
                      {benefit.title}
                    </h3>
                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-4">
                      {benefit.description}
                    </p>
                  </div>
                  <div className="text-[11px] font-mono tracking-wider uppercase text-emerald-400 flex items-center gap-1 mt-auto font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 inline" /> Incorporado ao Guia
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-6">
            <button
              onClick={triggerScrollToPurchase}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-3.5 md:py-4 rounded-xl cursor-pointer shadow-lg shadow-emerald-500/20 active:scale-95 transition-all text-sm uppercase tracking-wide inline-flex items-center gap-2 group"
            >
              <span>Quero o Método Completo</span>
              <ArrowRight className="w-4 h-4 text-slate-900 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </section>

      {/* 6. "How it Works" Step-by-Step timeline */}
      <section className="w-full py-10 md:py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-brand-teal text-xs font-bold uppercase tracking-wider bg-brand-teal/5 px-2.5 py-1 rounded-md">
              Cronograma de Transformação
            </span>
            <h2 className="font-serif font-bold text-2xl md:text-3xl text-slate-950 mt-3 leading-tight">
              O que você vai viver ao longo dos próximos 15 dias
            </h2>
            <p className="text-slate-500 text-xs md:text-sm mt-2">
              Um plano estruturado dia a dia, prático e que consome apenas 15 a 25 minutos diários.
            </p>
          </div>

          <div className="relative border-l border-slate-100 pl-4 md:pl-8 space-y-8 ml-4">
            {STEPS.map((step, idx) => {
              return (
                <div key={idx} className="relative">
                  {/* Step counter button absolute positioning */}
                  <span className="absolute -left-[37px] md:-left-[53px] top-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-brand-teal text-white flex items-center justify-center font-serif font-bold text-sm md:text-base border-4 border-white shadow-md">
                    {step.number}
                  </span>

                  <div className="bg-brand-mint/45 border border-slate-100 rounded-3xl p-6 md:p-8 hover:shadow-md transition-shadow duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <h3 className="font-serif font-bold text-lg md:text-xl text-slate-950">
                        {step.title}
                      </h3>
                      <span className="bg-slate-100 text-slate-700 font-mono text-xs font-bold px-3 py-1 rounded-full uppercase self-start sm:self-auto border border-slate-200">
                        ⏳ {step.duration}
                      </span>
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      {step.description}
                    </p>

                    <div className="bg-white py-2 px-3.5 rounded-xl border border-brand-teal/10 inline-flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-brand-teal font-mono">Resultado Esperado:</span>
                      <span className="text-xs text-slate-700 font-medium">{step.impact}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 7. Social Proof & Testimonials Section */}
      <section className="w-full py-10 bg-brand-warm-sand border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4">
          
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-brand-teal text-xs font-bold uppercase tracking-wider bg-brand-teal/5 px-2.5 py-1 rounded-md">
              Provas Reais de Transformação
            </span>
            <h2 className="font-serif font-bold text-2xl md:text-3xl text-slate-950 mt-4 leading-tight">
              Histórias reais de quem restaurou a confiança doméstica
            </h2>
            <p className="text-slate-500 text-xs md:text-sm mt-2">
              Pessoas como você, que superaram desafios constantes de higiene familiar de forma rápida e acolhedora.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-3.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-current" />
                    ))}
                  </div>

                  <h3 className="font-serif font-bold text-base md:text-lg text-slate-950 mb-1 leading-snug">
                    "{t.highlight}"
                  </h3>

                  <p className="text-slate-600 text-xs md:text-sm leading-relaxed italic mb-5">
                    "{t.text}"
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-auto">
                  <div className="flex items-center gap-3">
                    {t.avatarUrl && (
                      <img 
                        src={t.avatarUrl} 
                        alt={t.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover border border-slate-100 shadow-sm bg-slate-50 shrink-0"
                      />
                    )}
                    <div>
                      <span className="font-bold text-xs md:text-sm text-slate-900 block">{t.name}</span>
                      <span className="text-[10px] text-slate-500 font-mono block">{t.location}</span>
                    </div>
                  </div>
                  <span className="bg-brand-teal/5 text-brand-teal text-[10px] font-mono font-bold px-2 py-1 rounded">
                    ⚠️ {t.durationOfProblem}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. Super Premium Bonuses Section */}
      <section className="w-full py-10 md:py-12 bg-white/90">
        <div className="max-w-5xl mx-auto px-4">
          
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">
              Membros Premium
            </span>
            <h2 className="font-serif font-bold text-2xl md:text-3xl text-slate-950 mt-3 leading-tight">
              Adquirindo hoje, você leva 3 bônus especiais de graça
            </h2>
            <p className="text-slate-500 text-xs md:text-sm mt-2">
              Materiais complementares valiosos projetados para estender sua cura e garantir eficácia máxima em sua vida diária.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BONUSES.map((bonus, idx) => (
              <div key={idx} className="bg-brand-mint/45 border border-brand-teal/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-brand-teal text-white text-[9px] font-mono font-bold px-3 py-1 rounded-bl-lg">
                  BÔNUS #{idx + 1}
                </div>

                <div>
                  <div className="w-9 h-9 rounded-lg bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-4 border border-brand-teal/5">
                    {bonus.iconName === 'Sparkles' && <Sparkles className="w-5 h-5 text-emerald-600" />}
                    {bonus.iconName === 'Droplets' && <Droplets className="w-5 h-5 text-teal-600" />}
                    {bonus.iconName === 'ShieldAlert' && <ShieldCheck className="w-5 h-5 text-[#2c5a4d]" />}
                  </div>

                  <h3 className="font-serif font-bold text-base text-slate-950 mb-1 tracking-tight">
                    {bonus.title}
                  </h3>

                  <p className="text-slate-600 text-xs leading-relaxed mb-4">
                    {bonus.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 mt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-slate-400 block line-through">De R$ {bonus.originalPrice.toFixed(2)}</span>
                    <span className="text-xs text-brand-sage-dark font-bold block">Por R$ 0,00</span>
                  </div>
                  <span className="bg-[#e4fcf5] text-brand-sage-dark text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-emerald-100 select-none">
                    Grátis Hoje
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. Interactive Pricing & Checkout Simulator (Core Conversion Block) */}
      <section id="oferta-ancoragem" className="w-full py-10 md:py-12 bg-gradient-to-b from-[#fbfbf9] to-[#edf4f0] border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4">
          
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="bg-rose-100 text-rose-800 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-widest inline-block">
              100% Livre de Riscos
            </span>
            <h2 className="font-serif font-bold text-2xl md:text-3xl lg:text-4xl text-slate-950 tracking-tight mt-3">
              Guia Completo com Desconto de Lançamento
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Basta inserir seu nome e e-mail abaixo para liberar seu manual vitalício com todos os bônus inclusos.
            </p>
          </div>

          <div className="max-w-xl mx-auto">
            {/* Scarcity countdown outside the card - Positioned above */}
            <div className="mb-4 bg-rose-50 border border-rose-100/60 text-rose-800 p-3.5 rounded-2xl flex items-center justify-center gap-3">
              <Clock className="w-5 h-5 shrink-0 text-rose-600 animate-pulse" />
              <div className="leading-tight text-center md:text-left">
                <span className="text-[10px] font-mono font-bold block text-rose-600">O SEU DESCONTO EXPIRA EM:</span>
                <span className="text-xs md:text-sm font-extrabold font-mono tracking-wider text-rose-900">{formatTimer(timeLeft)}</span>
              </div>
            </div>

            <div className="bg-white border-2 border-brand-teal rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
              
              {/* Secure Seal watermark */}
              <div className="absolute top-0 right-0 bg-[#047857] text-white text-[9px] font-mono font-bold px-4 py-1.5 rounded-bl-xl flex items-center gap-1 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Acesso Seguro SSL</span>
              </div>

              {/* Header Pricing Area */}
              <div className="text-center pb-5 border-b border-emerald-100/50">
                <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                  Acesso Vitalício Garantido
                </span>

                <div className="mt-5 space-y-1">
                  <span className="text-xs text-slate-400 font-mono line-through block">Valor Original: R$ 28,00</span>
                  <span className="text-4xl md:text-5xl font-serif font-black text-slate-950 block">
                    R$ <span className="text-[#047857] font-extrabold font-serif">10,00</span>
                  </span>
                  <span className="bg-[#eefdf9] text-[#047857] text-[10px] font-mono font-extrabold px-3.5 py-1 rounded-full uppercase border border-emerald-100 inline-block pointer-events-none mt-1">
                    Taxa Única — Sem mensalidades
                  </span>
                </div>
              </div>

              {/* Detailed Checklist */}
              <div className="py-6 border-b border-emerald-100/30 space-y-3.5 text-xs md:text-sm text-slate-700">
                <h4 className="font-serif font-bold text-slate-900 text-sm tracking-wide uppercase mb-2">CONTEÚDO COMPLETO SEGURO:</h4>
                <div className="flex gap-2.5 items-start">
                  <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Método Pé Fresco de 15 dias (PDF formativo)</span>
                </div>
                <div className="flex gap-2.5 items-start">
                  <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Bônus 1: Higienização de Sapatos</span>
                </div>
                <div className="flex gap-2.5 items-start">
                  <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Bônus 2: Protocolo Hiperidrose</span>
                </div>
                <div className="flex gap-2.5 items-start">
                  <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Bônus 3: Combate a Frieiras de Vez</span>
                </div>
                <div className="flex gap-2.5 items-start">
                  <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="font-semibold text-slate-900">Acesso vitalício + Atualizações futuras</span>
                </div>
              </div>

              {/* Botão de checkout definitivo - Configure seu link aqui */}
              <div className="pt-4">
                <a
                  href="https://seulink.com" /* COLOQUE SEU LINK DE CHECKOUT AQUI (Ex: https://pay.kiwify.com.br/...) */
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm py-4 rounded-xl cursor-pointer shadow-md transition-all active:scale-95 text-center flex items-center justify-center gap-2 uppercase tracking-wider text-serif no-underline"
                >
                  <Lock className="w-4 h-4 shrink-0 text-emerald-100" />
                  <span>Garantir Guia e Bônus Agora</span>
                </a>
                <span className="text-[10px] text-slate-400 text-center block mt-2">
                  Ambiente de pagamento 100% criptografado e seguro.
                </span>
              </div>

            </div>
          </div>

          {/* Refund Risk protection seal box */}
          <div className="mt-8 bg-white border border-emerald-100 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center gap-6">
            <div className="w-20 h-20 bg-brand-mint text-brand-sage-dark flex items-center justify-center rounded-2xl shrink-0">
              <Shield className="w-12 h-12" />
            </div>
            <div className="space-y-2 text-center md:text-left">
              <h4 className="font-serif font-bold text-slate-900 text-lg">
                Garantia Plena de Satisfação!
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Queremos que você tome sua decisão sem nenhuma ansiedade ou peso. Baixe o guia, execute as receitas caseiras básicas por duas semanas inteiras. Se o seu chulé não desaparecer integralmente, ou se você simplesmente mudar de ideia, nós devolvemos cada centavo pago. Sem perguntas complexas, sem enrolação. O risco é todo nosso.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 10. Frequently Asked Questions Accordion Section */}
      <section className="w-full py-10 md:py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-[#047857] text-xs font-bold uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
              Dúvidas Respondidas por Especialistas
            </span>
            <h2 className="font-serif font-bold text-2xl md:text-3xl text-slate-950 mt-3 leading-tight">
              Tudo o que você precisa saber antes de adquirir o guia
            </h2>
            <p className="text-slate-500 text-xs md:text-sm mt-2">
              Respostas claras, diretas e sem juridiquês para acalmar todas as suas preocupações.
            </p>
          </div>

          <div className="space-y-3.5 max-w-3xl mx-auto">
            {FAQS.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className="border border-slate-100 bg-slate-50/50 hover:bg-slate-50 rounded-2xl overflow-hidden transition-all duration-150"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="w-full text-left px-6 py-4.5 flex items-center justify-between gap-4 font-semibold text-slate-950 font-serif text-sm md:text-base cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-250 ${isOpen ? 'rotate-180 text-brand-teal' : ''}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-6 pb-5 pt-1 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 11. Conversion Footer Sticky Bar */}
      <div className="w-full bg-slate-900 text-white/50 py-8 px-4 border-t border-slate-800 text-center text-xs space-y-3">
        <div className="max-w-4xl mx-auto space-y-4">

          <p className="leading-relaxed max-w-2xl mx-auto text-slate-500">
            <strong>AVISO DE ISENÇÃO DE RESPONSABILIDADE MÉDICA:</strong> Os métodos e receitas caseiras compartilhados no Método Pé Fresco são de caráter exclusivamente educacional e higiênico-estético. Os resultados individuais podem variar. Nunca ignore conselhos de seu médico dermatologista para problemas persistentes ou alergias cutâneas graves.
          </p>

          <p className="text-[10px] text-slate-600 font-mono">
            © {new Date().getFullYear()} Pé Fresco Limitada. Todos os direitos reservados. CNPJ: 12.345.678/0001-90.
          </p>
        </div>
      </div>

    </div>
  );
}
