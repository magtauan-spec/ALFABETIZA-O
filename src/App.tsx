/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  XSquare, 
  Play, 
  Clock, 
  Gift, 
  BookOpen, 
  Gamepad2, 
  RefreshCw, 
  AlertTriangle,
  ChevronDown,
  ShieldCheck,
  Star,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';
import { fbPixelEvents } from './lib/fbPixel';


export default function App() {
  const [timeLeft, setTimeLeft] = useState(456); // Seconds for 07:36

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    
    // FB PageView
    fbPixelEvents.pageView();
    
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return {
      mins: String(mins).padStart(2, '0'),
      secs: String(secs).padStart(2, '0')
    };
  };

  const time = formatTime(timeLeft);

  return (
    <div className="min-h-screen overflow-x-hidden selection:bg-[#0ea5e9]/20">
      {/* Red Countdown Banner */}
      <div className="bg-[#e11d48] text-white py-2 px-4 fixed top-0 left-0 right-0 z-50 flex items-center justify-center gap-2 font-bold text-[10px] sm:text-xs md:text-base shadow-lg">
        <span className="uppercase flex items-center gap-1 text-center font-black">
          📚 OFERTA ALFABETIZAÇÃO — EXPIRA EM:
        </span>
        <div className="flex gap-1 items-center">
          <div className="bg-white text-[#e11d48] px-2 py-0.5 rounded shadow-sm">{time.mins}</div>
          <span>:</span>
          <div className="bg-white text-[#e11d48] px-2 py-0.5 rounded shadow-sm">{time.secs}</div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-8 pt-16 md:pt-20">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="heading-bold text-3xl sm:text-4xl md:text-6xl text-slate-800 leading-[1.15] mb-8">
            <span className="text-[#0ea5e9]">+2000 Atividades</span> que Fazem o Aluno com <span className="text-[#0ea5e9]">Dificuldade</span> Aprender a <br className="hidden md:block" />
            Ler e Escrever de <span className="text-[#10b981]">Verdade</span>
          </h1>



          <div className="mb-12 flex justify-center">
            <img 
              src="https://i.imgur.com/VYWNcsO.png" 
              alt="Promoção Alfabetização" 
              className="w-full max-w-[600px] rounded-3xl shadow-2xl border-4 border-white"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="mb-12 flex justify-center">
            <motion.button 
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              onClick={() => {
                fbPixelEvents.lead('Hero CTA');
                document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[#0ea5e9] text-white py-4 md:py-5 px-8 md:px-12 rounded-2xl font-black text-xl md:text-2xl shadow-[0_8px_0_rgb(2,132,199)] hover:brightness-110 transition-all flex flex-col items-center gap-1 group cursor-pointer active:scale-95 uppercase tracking-tighter w-full md:w-auto"
            >
              <span>👇 Quero Acessar Agora 👇</span>
            </motion.button>
          </div>
        </div>

        {/* Benefits Pills */}
        <div className="flex flex-col gap-3 mb-16 max-w-xl mx-auto">
          {[
            { text: "Ideal para alunos que estão atrasados na leitura e escrita", delay: 0 },
            { text: "Atividades progressivas do nível mais simples ao avançado", delay: 0.1 },
            { text: "Funciona para professores e pais em casa", delay: 0.2 },
            { text: "Do Berçário ao 5º Ano — alinhado à BNCC", delay: 0.3 },
            { text: "Aplicação imediata — sem adaptação nenhuma", delay: 0.4 }
          ].map((benefit, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: benefit.delay }}
              className="bg-[#10b981] text-white py-3 px-6 rounded-full font-black flex items-center justify-center md:justify-start gap-3 shadow-[0_4px_0_rgb(5,150,105)] active:translate-y-0.5 active:shadow-none transition-all"
            >
              <CheckCircle2 size={24} className="shrink-0" />
              <span className="text-sm md:text-base leading-tight uppercase tracking-tight">{benefit.text}</span>
            </motion.div>
          ))}
        </div>

        <div className="text-center mb-16 max-w-2xl mx-auto flex flex-col items-center gap-12">
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
            Pare de ver seu aluno ficar para trás. Com atividades na <span className="text-[#10b981] font-bold">sequência certa</span>, qualquer criança evolui — sem precisar de reforço caro ou material complicado.
          </p>
          <motion.button 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#166534] text-white py-5 md:py-6 px-8 md:px-12 rounded-2xl font-black text-xl md:text-3xl shadow-[0_8px_0_rgb(20,83,45)] hover:brightness-110 active:translate-y-1 active:shadow-none transition-all uppercase tracking-wider w-full md:w-auto cursor-pointer"
          >
            QUERO MINHAS ATIVIDADES PRONTAS
          </motion.button>
        </div>

        {/* Problem Section */}
        <div className="text-center mb-10 pt-12">
          <h2 className="heading-bold text-3xl md:text-5xl text-slate-900 mb-2 leading-tight uppercase">
            O Problema <span className="text-[#e11d48]">NÃO</span> é Seu Aluno...
          </h2>
          <p className="text-slate-500 font-medium italic text-lg uppercase tracking-widest">Se Você:</p>
        </div>

        <div className="flex flex-col gap-4 mb-24 max-w-2xl mx-auto">
          {[
            "Tem aluno que já está no 3º ano e ainda não consegue ler sozinho",
            "Corrige, reexplica, pratica — e na semana seguinte parece que voltou ao zero",
            "Vê a turma avançar enquanto um ou dois ficam sempre para trás",
            "Não tem tempo de criar atividade diferenciada para quem tem dificuldade",
            "Sente que o aluno poderia aprender mas falta a atividade certa na sequência certa"
          ].map((problem, i) => (
            <div key={i} className="bg-[#fff1f2] border border-red-100 p-4 px-6 rounded-2xl flex items-center gap-4 text-[#e11d48] font-bold text-sm md:text-base">
              <XSquare className="text-red-400 shrink-0" size={24} />
              {problem}
            </div>
          ))}
        </div>

        {/* Respira Section */}
        <div className="text-center mb-24 md:mb-32 max-w-2xl mx-auto py-10 md:py-12 border-y border-slate-50">
          <h2 className="heading-bold text-4xl md:text-5xl text-slate-900 mb-6 tracking-tighter italic">Respira.</h2>
          <p className="text-slate-900 text-xl md:text-2xl leading-relaxed font-medium">
            Com <span className="text-[#10b981] font-black uppercase">ATIVIDADES PRONTAS</span> você vai fazer <span className="text-[#10b981] font-black uppercase">qualquer aluno</span> evoluir na leitura e escrita, do ponto onde ele está, com progressão real e sem improviso.
          </p>
          <div className="mt-8 flex flex-col items-center gap-12">
            <motion.button 
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#10b981] text-white py-5 md:py-6 px-8 md:px-12 rounded-2xl font-black text-xl md:text-3xl shadow-[0_8px_0_rgb(5,150,105)] hover:brightness-110 active:translate-y-1 active:shadow-none transition-all uppercase tracking-wider w-full md:w-auto cursor-pointer"
            >
              QUERO MINHAS ATIVIDADES PRONTAS
            </motion.button>
            
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              className="bg-red-600 text-white py-3 px-6 md:py-4 md:px-8 rounded-2xl font-black text-base md:text-2xl uppercase tracking-tighter shadow-xl text-center leading-tight"
            >
              ⭐ SOMENTE HOJE NO PACOTE COMPLETO
            </motion.div>
          </div>
        </div>

        {/* Bonuses Section */}
        <div className="text-center mb-16">
          <h2 className="heading-bold text-3xl md:text-4xl text-slate-900 flex items-center justify-center gap-3">
             <Gift size={32} /> BÔNUS EXCLUSIVOS
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <BonusCard 
            image="https://i.imgur.com/4a81f7s.png"
            title="+50 Atividades de Sílabas e Famílias Silábicas"
            value="R$ 67"
            description="Sequência completa para desenvolver consciência silábica do zero ao avançado."
            icon="🔤"
          />
          <BonusCard 
            image="https://i.imgur.com/0MDvjk6.png"
            title="+30 Fichas de Leitura Progressiva"
            value="R$ 37"
            description="Do reconhecimento de letras até pequenos textos — na sequência que o aluno precisa."
            icon="📖"
          />
          <BonusCard 
            image="https://i.imgur.com/6uSme81.jpeg"
            title="Atividades de Caligrafia e Coordenação Motora"
            value="R$ 47"
            description="Exercícios práticos que preparam a mão para a escrita de forma leve e progressiva."
            icon="✍️"
          />
          <BonusCard 
            image="https://i.imgur.com/8b9mInO.png"
            title="+20 Jogos Educativos de Alfabetização"
            value="R$ 47"
            description="Dominó, memória e caça-palavras para fixar letras e sílabas sem parecer lição."
            icon="🎮"
          />
          <BonusCard 
            image="https://i.imgur.com/shWfrBc.png"
            title="Atualizações Mensais"
            value="R$ 97"
            description="Novos materiais todo mês alinhados ao calendário escolar e datas comemorativas."
            icon="🔄"
          />
        </div>

        <div className="text-center bg-blue-50/50 border-2 border-dashed border-[#0ea5e9]/30 p-8 rounded-[2.5rem] mb-32 max-w-3xl mx-auto">
          <p className="text-blue-900 text-lg md:text-xl font-bold leading-tight mb-4">
            Todos esses bônus dariam mais de <span className="text-[#0ea5e9] font-black underline decoration-4 underline-offset-4">R$ 295</span>, mas <span className="bg-[#0ea5e9] text-white px-2 rounded-lg py-0.5">SOMENTE HOJE</span>, você leva de <span className="text-[#0ea5e9] font-black underline decoration-4 underline-offset-4 tracking-tighter italic">GRAÇA!</span>
          </p>
        </div>

        {/* Pricing Section */}
        <div id="pricing" className="text-center mb-10 md:mb-16 scroll-mt-24">
          <h2 className="heading-bold text-3xl sm:text-4xl md:text-5xl text-slate-700 uppercase tracking-tighter">Escolha Seu <span className="text-[#0ea5e9]">Plano</span></h2>
        </div>

        <div className="bg-[#fff1f2] border border-red-100 p-4 rounded-2xl mb-12 flex items-center justify-center gap-3 text-[#e11d48] font-black text-xs md:text-sm uppercase tracking-widest shadow-sm">
          <AlertTriangle size={20} className="shrink-0" />
          ✨ Últimas unidades por esse valor promocional ✨
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-32 max-w-5xl mx-auto px-1 sm:px-0">
          {/* Plan Basic */}
          <div className="bg-white border-2 border-slate-100 rounded-[2.5rem] md:rounded-[3rem] p-6 sm:p-8 md:p-12 shadow-xl flex flex-col hover:-translate-y-1 transition-transform duration-500">
            <div className="text-center mb-10">
              <h3 className="heading-bold text-2xl sm:text-3xl mb-1 uppercase text-slate-800 tracking-tighter">Plano Básico</h3>
              <p className="text-slate-400 text-xs sm:text-sm italic font-medium">Para quem quer testar o método</p>
            </div>
            
            <div className="text-center mb-10 bg-slate-50 py-6 sm:py-8 rounded-3xl">
              <p className="text-slate-400 line-through text-xs sm:text-sm font-bold mb-1 italic">De R$ 54,90</p>
              <div className="flex items-baseline justify-center text-slate-800">
                <span className="text-2xl sm:text-3xl font-black mr-1">R$</span>
                <span className="text-5xl sm:text-7xl font-black tracking-tight">9,90</span>
              </div>
              <p className="text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-widest mt-4">Pagamento Único</p>
            </div>

            <ul className="space-y-4 mb-10 flex-1">
              <FeatureItem text="2.000+ Atividades de Alfabetização" />
              <FeatureItem text="Do Berçário ao 5º Ano" />
              <FeatureItem text="Acesso digital imediato" />
              <FeatureItem text="Materiais 100% Baixáveis" />
              <FeatureItem text="Suporte 24h" />
              <FeatureItem text="Garantia de 14 dias" />
            </ul>

            <motion.button 
              onClick={() => {
                fbPixelEvents.initiateCheckout(9.9);
                window.location.href = 'https://pay.cakto.com.br/r9dpk4x';
              }}
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-full bg-[#10b981] text-white py-5 rounded-2xl font-black text-2xl uppercase tracking-tighter shadow-[0_8px_0_rgb(5,150,105)] hover:brightness-110 active:translate-y-1 active:shadow-none transition-all cursor-pointer"
            >
              COMPRAR AGORA
            </motion.button>
          </div>

          {/* Plan Complete */}
          <div className="bg-[#f0f9ff] border-4 border-[#0ea5e9] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl relative flex flex-col hover:-translate-y-1 transition-transform duration-500">
            <div className="bg-[#0ea5e9] text-white text-center py-3 text-[10px] sm:text-sm font-black uppercase flex items-center justify-center gap-2 tracking-[0.15em] sm:tracking-[0.2em]">
              <Star size={16} className="fill-white" /> MAIS ESCOLHIDO <Star size={16} className="fill-white" />
            </div>
            <div className="p-6 sm:p-8 md:p-12 flex-1 flex flex-col">
              <div className="text-center mb-10">
                <h3 className="heading-bold text-3xl sm:text-4xl mb-1 uppercase text-[#0ea5e9] tracking-tighter">Plano Completo</h3>
                <p className="text-slate-600 text-[11px] sm:text-sm italic font-medium underline underline-offset-4 decoration-sky-200">Para transformar suas aulas o ano todo</p>
              </div>

              <div className="text-center mb-10 bg-white py-6 sm:py-8 rounded-[2rem] sm:rounded-[2.5rem] shadow-inner">
                <p className="text-slate-400 line-through text-xs sm:text-sm font-bold mb-1 italic">De R$ 197</p>
                <p className="text-[#0ea5e9] font-black text-[10px] sm:text-xs uppercase tracking-widest mb-2">Por apenas</p>
                <div className="flex items-baseline justify-center text-[#0ea5e9]">
                  <span className="text-2xl sm:text-3xl font-black mr-1">R$</span>
                  <span className="text-6xl sm:text-8xl font-black tracking-tighter">27</span>
                  <span className="text-2xl sm:text-3xl font-black ml-1">,00</span>
                </div>
                <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-black text-[#10b981] mt-6 bg-[#ecfdf5] px-4 py-2 rounded-full w-fit mx-auto border border-emerald-100 italic">
                  <ShieldCheck size={18} sm:size={20} /> PAGAMENTO ÚNICO ⚡
                </div>
                <p className="text-[#10b981] font-bold text-[9px] sm:text-[10px] mt-2 uppercase tracking-widest">💰 Desconto no PIX</p>
              </div>

              <div className="bg-white/80 backdrop-blur rounded-[2rem] p-4 sm:p-5 mb-10 flex items-center justify-between border-2 border-dashed border-[#10b981] overflow-hidden group hover:bg-white transition-colors cursor-copy active:scale-95">
                <div className="flex items-center gap-3 text-[#10b981] font-black">
                  <div className="bg-[#10b981] text-white p-1.5 sm:p-2 rounded-lg">
                    <Gift size={20} />
                  </div>
                  <span className="text-base sm:text-lg">Cupom: <span className="text-lg sm:text-xl tracking-wider">PROMO</span></span>
                </div>
                <div className="hidden sm:block text-[10px] bg-slate-100 px-2 py-1 rounded-md text-slate-400 font-bold uppercase">Copiar</div>
              </div>

              <div className="space-y-10 mb-10">
                <div className="bg-[#f0f9ff] text-[#0ea5e9] p-4 rounded-2xl font-black text-center text-sm border-2 border-sky-100">
                  ✔ Aplicável na mesma aula — sem adaptação
                </div>

                <button className="w-full bg-orange-400 text-white py-5 rounded-[2rem] font-black text-2xl uppercase tracking-tighter shadow-[0_8px_0_rgb(251,146,60)] hover:brightness-110 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3 mb-10">
                  ⭐ ACESSO VITALÍCIO ⭐
                </button>

                <div>
                  <h4 className="text-[#10b981] font-black flex items-center gap-2 mb-5 text-lg uppercase tracking-tight">
                    <CheckCircle2 size={24} className="shrink-0" /> +4.000 Atividades Completas:
                  </h4>
                  <ul className="text-base space-y-2.5 text-slate-700 pl-8 list-none font-medium">
                    {["Alfabetização e Letramento", "Leitura e Interpretação", "Escrita e Caligrafia", "Matemática e Raciocínio Lógico", "Sílabas e Famílias Silábicas", "Produção de Texto Inicial", "Reforço Escolar Completo"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-[#0ea5e9] font-black">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-rose-50/50 rounded-[2.5rem] p-6 border-2 border-rose-100 relative overflow-hidden group">
                  <h4 className="text-[#f43f5e] font-black flex items-center gap-2 mb-5 text-lg uppercase tracking-tighter relative">
                    <Gift size={24} className="shrink-0" /> MAIS DE R$ 295 EM BÔNUS GRÁTIS:
                  </h4>
                  <ul className="text-sm space-y-3 text-slate-700 font-bold pl-2 relative">
                    <li className="flex items-center gap-3"><span className="text-rose-400 shrink-0">+</span> +50 Fichas de Leitura Progressiva</li>
                    <li className="flex items-center gap-3"><span className="text-rose-400 shrink-0">+</span> +30 Fichas de Sílabas e Famílias</li>
                    <li className="flex items-center gap-3"><span className="text-rose-400 shrink-0">+</span> +20 Jogos Educativos de Alfabetização</li>
                    <li className="flex items-center gap-3"><span className="text-rose-400 shrink-0">+</span> Atividades de Coordenação Motora</li>
                    <li className="flex items-center gap-3"><span className="text-rose-400 shrink-0">+</span> Atualizações Mensais</li>
                  </ul>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-3 text-sm text-[#0ea5e9] font-black uppercase tracking-tight">
                  <li className="flex items-center gap-2"><Check size={20} className="shrink-0" /> Do Berçário ao 5º Ano</li>
                  <li className="flex items-center gap-2"><Check size={20} className="shrink-0" /> Alinhado à BNCC</li>
                  <li className="flex items-center gap-2"><Check size={20} className="shrink-0" /> Entrega Imediata</li>
                  <li className="flex items-center gap-2"><Check size={20} className="shrink-0" /> 100% Baixáveis</li>
                  <li className="flex items-center gap-2"><Check size={20} className="shrink-0" /> Suporte 24h</li>
                  <li className="flex items-center gap-2"><Check size={20} className="shrink-0" /> Garantia de 14 dias</li>
                </ul>
              </div>

              <div className="mt-auto">
                <motion.button 
                  onClick={() => {
                    fbPixelEvents.initiateCheckout(27);
                    window.location.href = 'https://pay.cakto.com.br/34dk2hm_857502';
                  }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-full bg-[#10b981] text-white py-6 rounded-[2rem] font-black text-2xl md:text-3xl uppercase tracking-tighter shadow-[0_12px_0_rgb(5,150,105)] hover:scale-[1.02] active:translate-y-1 active:shadow-none transition-all cursor-pointer"
                >
                  COMPRAR AGORA
                </motion.button>
                <div className="flex items-center justify-center gap-2 mt-8 text-slate-400 font-bold uppercase text-[10px] tracking-widest bg-slate-50 py-2 rounded-full">
                  <ShieldCheck size={14} className="text-[#10b981]" /> 🔒 Ambiente seguro para pagamentos
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof Horizontal Carousel */}
        <div className="text-center mb-36 overflow-hidden">
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center justify-center gap-3 bg-blue-50 px-6 py-2 rounded-full border border-blue-100 text-blue-700 font-black text-xs md:text-sm mb-12 uppercase tracking-widest"
          >
            👇 Mais de 2.000 pais e professores já utilizam
          </motion.div>
          <h2 className="heading-bold text-4xl md:text-6xl text-slate-700 leading-tight tracking-tighter mb-16">
            O que pais e professores estão <br className="hidden md:block" />
            percebendo na <span className="text-[#0ea5e9]">prática:</span>
          </h2>
          
          <div className="relative overflow-hidden w-full py-10">
            <motion.div 
              className="flex gap-8 px-4"
              initial={{ x: 0 }}
              animate={{ x: "-50%" }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear",
                repeatType: "loop"
              }}
              whileHover={{ animationPlayState: "paused" }}
              style={{ width: "fit-content" }}
            >
              {[
                "https://i.imgur.com/6QYz0Au.png",
                "https://i.imgur.com/qdumLZu.png",
                "https://i.imgur.com/t5oq7lG.png",
                "https://i.imgur.com/R88ZTm7.png",
                "https://i.imgur.com/6QYz0Au.png",
                "https://i.imgur.com/qdumLZu.png",
                "https://i.imgur.com/t5oq7lG.png",
                "https://i.imgur.com/R88ZTm7.png"
              ].map((src, index) => (
                <div key={index} className="flex-shrink-0 w-[280px] md:w-[350px] shadow-2xl rounded-3xl overflow-hidden border-8 border-white">
                  <img 
                    src={src} 
                    alt={`Depoimento ${index + 1}`} 
                    className="w-full h-auto"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </motion.div>
          </div>

          <p className="text-slate-400 font-bold mt-12 flex items-center justify-center gap-2">
             👆 <span className="uppercase text-xs tracking-widest bg-[#fff1f2] text-red-500 px-3 py-1 rounded-full">Segure para parar e ler</span>
          </p>
        </div>

        {/* About the Teacher */}
        <div className="text-center mb-36 mt-12 bg-slate-50/50 py-20 rounded-[4rem] px-4 border border-white shadow-sm">
          <h2 className="heading-bold text-4xl md:text-6xl text-slate-800 mb-16 tracking-tighter">Conheça a <span className="text-[#0ea5e9]">Prof. Ana Paula Ferreira</span></h2>
          
          <div className="relative w-56 h-56 mx-auto mb-12">
            <div className="absolute inset-0 rounded-full border-4 border-[#0ea5e9] rotate-12 scale-105 opacity-20"></div>
            <div className="absolute inset-0 rounded-full border-4 border-[#0ea5e9] -rotate-6 scale-105 opacity-10"></div>
            <div className="w-full h-full rounded-full border-4 border-[#0ea5e9] overflow-hidden relative z-10 shadow-2xl flex items-center justify-center bg-white">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=400&auto=format&fit=crop" 
                alt="Prof. Ana Paula Ferreira" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <h3 className="heading-bold text-2xl text-slate-700 mb-6">Prof. Ana Paula Ferreira</h3>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-16 font-medium italic">
            "Pedagoga e especialista em alfabetização e anos iniciais. Com mais de 15 anos em sala de aula, desenvolveu materiais progressivos para ajudar professores e pais a recuperarem alunos com dificuldade — sem reforço caro, sem improviso, sem culpa."
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white border-2 border-blue-50 rounded-[2rem] p-6 flex flex-col items-center justify-center gap-1 text-[#0ea5e9] font-black text-lg shadow-sm group hover:border-[#0ea5e9]/30 transition-all">
              <div className="text-4xl mb-2">🎓 15+</div>
              <span className="tracking-tighter uppercase text-sm">anos de experiência</span>
            </div>
            <div className="bg-white border-2 border-blue-50 rounded-[2rem] p-6 flex flex-col items-center justify-center gap-1 text-[#0ea5e9] font-black text-lg shadow-sm group hover:border-[#0ea5e9]/30 transition-all">
              <div className="text-4xl mb-2">🎖️ 5.000+</div>
              <span className="tracking-tighter uppercase text-sm">professores impactados</span>
            </div>
          </div>
        </div>

        {/* Guarantee */}
        <div className="max-w-4xl mx-auto bg-white border border-slate-100 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-20 text-center shadow-2xl mb-36 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-[#0ea5e9]/10"></div>
          <div className="w-16 h-16 md:w-24 md:h-24 bg-blue-50 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center mx-auto mb-10 text-[#0ea5e9] shadow-inner rotate-3">
             <div className="text-3xl md:text-5xl text-[#0ea5e9]">🛡️</div>
          </div>
          <h2 className="heading-bold text-3xl md:text-5xl text-slate-800 mb-6 italic tracking-tighter uppercase">Risco zero por 14 dias</h2>
          <p className="text-slate-500 text-base md:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
            Teste o material por <span className="font-black text-[#0ea5e9]">14 dias</span>. Se não gostar ou sentir que não é para você, devolvemos <span className="font-black underline decoration-[#10b981]">100% do seu dinheiro</span>.
          </p>
          <p className="font-black text-slate-400 uppercase text-[10px] sm:text-xs tracking-[0.2em] italic">Sem perguntas. Sem burocracia.</p>
        </div>

        {/* FAQ Section */}
        <div className="mb-32 px-2 sm:px-0">
          <div className="text-center mb-16 relative">
            <h2 className="heading-bold text-6xl md:text-8xl text-slate-100 absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -z-10 uppercase italic opacity-50 select-none hidden sm:block">FAQ</h2>
            <h2 className="heading-bold text-3xl sm:text-4xl md:text-6xl text-slate-800 uppercase tracking-tighter">Perguntas <span className="text-[#0ea5e9]">Frequentes</span></h2>
          </div>
          <div className="space-y-4 max-w-3xl mx-auto">
            <FAQItem 
              question="Para quais séries serve?" 
              answer="O material é indicado para professores do 1º ao 5º ano do Ensino Fundamental, com atividades progressivas adaptadas para cada faixa."
            />
            <FAQItem 
              question="Funciona em escola pública e privada?" 
              answer="Sim! Todos os materiais são alinhados à BNCC e funcionam em qualquer contexto escolar, público ou privado."
            />
            <FAQItem 
              question="É digital ou físico?" 
              answer="100% digital. Você baixa e imprime quantas vezes quiser, com acesso vitalício."
            />
            <FAQItem 
              question="Posso usar em mais de uma turma?" 
              answer="Sim! O acesso é seu e você pode imprimir e aplicar em quantas turmas precisar."
            />
            <FAQItem 
              question="As dinâmicas estão alinhadas ao Novo Ensino Médio?" 
              answer="As atividades são focadas no Fundamental I (1º ao 5º ano) e estão alinhadas às diretrizes da BNCC vigente."
            />
            <FAQItem 
              question="Preciso de materiais especiais para aplicar?" 
              answer="Não. Basta imprimir e levar para sala. Nenhum material extra necessário."
            />
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mb-12 max-w-3xl mx-auto px-2 sm:px-0">
           <motion.button 
             onClick={() => {
               fbPixelEvents.initiateCheckout(27);
               document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
             }}
             animate={{ scale: [1, 1.05, 1] }}
             transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
             className="w-full bg-[#10b981] text-white py-6 md:py-8 px-6 md:px-8 rounded-2xl md:rounded-3xl font-black text-xl md:text-4xl shadow-[0_8px_0_rgb(5,150,105)] md:shadow-[0_12px_0_rgb(5,150,105)] hover:brightness-110 active:translate-y-2 active:shadow-none transition-all uppercase tracking-tight mb-8 cursor-pointer"
           >
              QUERO MINHAS ATIVIDADES PRONTAS AGORA
            </motion.button>
            <p className="text-slate-400 text-xs font-bold leading-relaxed max-w-xl mx-auto px-4 uppercase tracking-widest opacity-60">
              Clique abaixo e tenha acesso imediato ao kit que está ajudando mais de 2.000 pais e professores a recuperarem alunos com dificuldade em todo o Brasil.
            </p>
        </div>

        <footer className="text-center py-12 mt-24 border-t-2 border-slate-50">
          <div className="flex items-center justify-center gap-4 mb-6 opacity-30 grayscale saturate-0 pointer-events-none">
             <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
             <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
             <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
          </div>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-loose">
            © 2026 - Todos os direitos reservados. <br /> 
            Este projeto é protegido por leis de direitos autorais. <br />
            Brasil - São Paulo/SP
          </p>
        </footer>

      </main>
    </div>
  );
}

function BonusCard({ image, title, value, description, icon }: { image: string, title: string, value: string, description?: string, icon?: string }) {
  return (
    <div className="bg-white border-2 border-slate-50 rounded-[3rem] overflow-hidden shadow-sm flex flex-col group hover:-translate-y-1 transition-all duration-500 hover:shadow-xl">
      <div className="aspect-[4/3] overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
        {icon && (
          <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-lg">
            {icon}
          </div>
        )}
      </div>
      <div className="p-8 text-center flex-1 flex flex-col justify-between">
        <div>
          <h3 className="heading-bold text-xl text-slate-800 leading-tight mb-4">{title}</h3>
          {description && <p className="text-slate-500 text-xs font-medium mb-6 leading-relaxed italic">{description}</p>}
        </div>
        <div>
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1 italic">VALOR: <span className="text-red-500 line-through">{value}</span></p>
          <div className="bg-[#10b981] text-white py-4 rounded-[1.5rem] font-black text-xl uppercase tracking-widest w-full shadow-[0_4px_0_rgb(5,150,105)] active:translate-y-0.5 active:shadow-none transition-all">Grátis</div>
        </div>
      </div>
    </div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-3 text-slate-600 font-black text-sm uppercase tracking-tighter">
      <div className="bg-[#ecfdf5] p-1.5 rounded-full border border-emerald-100">
        <CheckCircle2 size={16} className="text-[#10b981] shrink-0" />
      </div>
      {text}
    </li>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`border-2 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden transition-all duration-300 ${isOpen ? 'border-[#0ea5e9] bg-blue-50/20 shadow-lg' : 'border-slate-50 bg-white hover:border-slate-200'}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-5 sm:px-8 sm:py-6 flex items-center justify-between text-left transition-colors group"
      >
        <span className={`font-black text-base sm:text-lg md:text-xl tracking-tighter uppercase transition-colors ${isOpen ? 'text-[#0ea5e9]' : 'text-slate-700 group-hover:text-slate-900'}`}>{question}</span>
        <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all shrink-0 ${isOpen ? 'bg-[#0ea5e9] text-white rotate-180' : 'bg-slate-100 text-slate-400'}`}>
          <ChevronDown size={18} />
        </div>
      </button>
      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
        <div className="px-5 pb-6 sm:px-8 sm:pb-8 text-slate-500 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
}

