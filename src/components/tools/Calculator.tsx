import React, { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');

  const handleNumber = (n: string) => {
    setDisplay(prev => prev === '0' ? n : prev + n);
  };

  const handleOperator = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const handleEqual = () => {
    try {
      // eslint-disable-next-line no-eval
      const result = eval(equation + display);
      setDisplay(String(result));
      setEquation('');
    } catch (e) {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  const handleScientific = (func: string) => {
    try {
      let val = parseFloat(display);
      let res = 0;
      switch(func) {
        case 'sin': res = Math.sin(val); break;
        case 'cos': res = Math.cos(val); break;
        case 'tan': res = Math.tan(val); break;
        case 'sqrt': res = Math.sqrt(val); break;
        case 'log': res = Math.log10(val); break;
        case 'exp': res = Math.exp(val); break;
      }
      setDisplay(String(res.toFixed(8)).replace(/\.?0+$/, ''));
    } catch (e) {
      setDisplay('Error');
    }
  };

  const buttons = [
    ['sin', 'cos', 'tan', 'sqrt'],
    ['C', '(', ')', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '=', 'log']
  ];

  return (
    <div className="max-w-md mx-auto bg-[#242F49] rounded-[50px] p-10 shadow-[0_40px_80px_rgba(0,0,0,0.6)] border border-[#384358]/30">
      <div className="bg-[#101E2E]/60 rounded-[32px] p-8 mb-10 text-right shadow-inner border border-[#384358]/20">
        <div className="text-[#FFA586]/40 text-[10px] font-black uppercase tracking-[0.4em] mb-3">{equation || 'System Active'}</div>
        <div className="text-[#FFA586] text-6xl font-black font-mono overflow-hidden whitespace-nowrap tracking-tighter tabular-nums">{display}</div>
      </div>
      
      <div className="grid grid-cols-4 gap-4">
        {buttons.flat().map((btn, i) => (
          btn === '' ? <div key={i} /> :
          <button
            key={i}
            onClick={() => {
              if (btn === 'C') clear();
              else if (btn === '=') handleEqual();
              else if (['sin', 'cos', 'tan', 'sqrt', 'log', 'exp'].includes(btn)) handleScientific(btn);
              else if (['+', '-', '*', '/'].includes(btn)) handleOperator(btn);
              else handleNumber(btn);
            }}
            className={`h-16 rounded-[24px] text-lg font-black transition-all transform active:scale-95 ${
              btn === '=' ? 'bg-[#B51A2B] text-white shadow-[0_15px_30px_rgba(181,26,43,0.4)]' :
              ['/', '*', '-', '+'].includes(btn) ? 'bg-[#FFA586] text-[#101E2E] shadow-lg' :
              ['sin', 'cos', 'tan', 'sqrt', 'log'].includes(btn) ? 'bg-[#101E2E] text-[#FFA586]/40 text-[9px] uppercase tracking-widest' :
              btn === 'C' ? 'bg-[#541A2E] text-[#B51A2B] border border-[#B51A2B]/20' : 
              'bg-[#384358]/40 text-[#FFA586]/80 hover:bg-[#384358]/60 shadow-md'
            }`}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}
