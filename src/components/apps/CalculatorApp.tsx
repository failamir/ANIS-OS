import React, { useState } from 'react';
import { Delete, History } from 'lucide-react';

export const CalculatorApp: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleDigit = (digit: string) => {
    if (display === '0' || display === 'Error') {
      setDisplay(digit);
    } else {
      setDisplay((prev) => prev + digit);
    }
  };

  const handleOp = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const handleEqual = () => {
    try {
      const fullExpr = equation + display;
      // Safe eval
      const sanitized = fullExpr.replace(/×/g, '*').replace(/÷/g, '/');
      const result = Function(`"use strict"; return (${sanitized})`)();
      const formatted = String(Number(result.toFixed(8)));

      setHistory((prev) => [`${fullExpr} = ${formatted}`, ...prev]);
      setDisplay(formatted);
      setEquation('');
    } catch (e) {
      setDisplay('Error');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
  };

  const handleToggleSign = () => {
    if (display.startsWith('-')) {
      setDisplay(display.slice(1));
    } else if (display !== '0') {
      setDisplay('-' + display);
    }
  };

  const handlePercent = () => {
    const val = parseFloat(display);
    if (!isNaN(val)) {
      setDisplay(String(val / 100));
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-neutral-900 text-white select-none p-3 overflow-hidden font-sans">
      {/* Top Header toggle history */}
      <div className="flex items-center justify-between pb-2 border-b border-neutral-800 text-xs">
        <span className="font-semibold text-neutral-400">Calculator</span>
        <button
          onClick={() => setShowHistory((prev) => !prev)}
          className={`p-1 rounded hover:bg-neutral-800 ${showHistory ? 'text-amber-500' : 'text-neutral-400'}`}
        >
          <History className="w-4 h-4" />
        </button>
      </div>

      {showHistory ? (
        <div className="flex-1 my-2 overflow-y-auto p-2 bg-neutral-950 rounded-xl space-y-1 text-right text-xs">
          {history.length === 0 ? (
            <div className="text-neutral-500 text-center py-8">No calculation history</div>
          ) : (
            history.map((h, i) => (
              <div key={i} className="py-1 border-b border-neutral-900 font-mono text-amber-400">
                {h}
              </div>
            ))
          )}
        </div>
      ) : (
        <>
          {/* Display screen */}
          <div className="flex-1 flex flex-col justify-end text-right px-2 py-4">
            <div className="text-xs text-neutral-400 h-5 font-mono">{equation}</div>
            <div className="text-3xl font-bold font-mono tracking-tight truncate">{display}</div>
          </div>

          {/* Button Grid */}
          <div className="grid grid-cols-4 gap-2 text-sm font-semibold">
            <button
              onClick={handleClear}
              className="py-3 rounded-full bg-neutral-400 text-black hover:bg-neutral-300 transition-colors"
            >
              AC
            </button>
            <button
              onClick={handleToggleSign}
              className="py-3 rounded-full bg-neutral-400 text-black hover:bg-neutral-300 transition-colors"
            >
              ±
            </button>
            <button
              onClick={handlePercent}
              className="py-3 rounded-full bg-neutral-400 text-black hover:bg-neutral-300 transition-colors"
            >
              %
            </button>
            <button
              onClick={() => handleOp('÷')}
              className="py-3 rounded-full bg-amber-500 text-white hover:bg-amber-400 transition-colors text-lg"
            >
              ÷
            </button>

            <button
              onClick={() => handleDigit('7')}
              className="py-3 rounded-full bg-neutral-700 text-white hover:bg-neutral-600 transition-colors"
            >
              7
            </button>
            <button
              onClick={() => handleDigit('8')}
              className="py-3 rounded-full bg-neutral-700 text-white hover:bg-neutral-600 transition-colors"
            >
              8
            </button>
            <button
              onClick={() => handleDigit('9')}
              className="py-3 rounded-full bg-neutral-700 text-white hover:bg-neutral-600 transition-colors"
            >
              9
            </button>
            <button
              onClick={() => handleOp('×')}
              className="py-3 rounded-full bg-amber-500 text-white hover:bg-amber-400 transition-colors text-lg"
            >
              ×
            </button>

            <button
              onClick={() => handleDigit('4')}
              className="py-3 rounded-full bg-neutral-700 text-white hover:bg-neutral-600 transition-colors"
            >
              4
            </button>
            <button
              onClick={() => handleDigit('5')}
              className="py-3 rounded-full bg-neutral-700 text-white hover:bg-neutral-600 transition-colors"
            >
              5
            </button>
            <button
              onClick={() => handleDigit('6')}
              className="py-3 rounded-full bg-neutral-700 text-white hover:bg-neutral-600 transition-colors"
            >
              6
            </button>
            <button
              onClick={() => handleOp('-')}
              className="py-3 rounded-full bg-amber-500 text-white hover:bg-amber-400 transition-colors text-lg"
            >
              -
            </button>

            <button
              onClick={() => handleDigit('1')}
              className="py-3 rounded-full bg-neutral-700 text-white hover:bg-neutral-600 transition-colors"
            >
              1
            </button>
            <button
              onClick={() => handleDigit('2')}
              className="py-3 rounded-full bg-neutral-700 text-white hover:bg-neutral-600 transition-colors"
            >
              2
            </button>
            <button
              onClick={() => handleDigit('3')}
              className="py-3 rounded-full bg-neutral-700 text-white hover:bg-neutral-600 transition-colors"
            >
              3
            </button>
            <button
              onClick={() => handleOp('+')}
              className="py-3 rounded-full bg-amber-500 text-white hover:bg-amber-400 transition-colors text-lg"
            >
              +
            </button>

            <button
              onClick={() => handleDigit('0')}
              className="col-span-2 py-3 rounded-full bg-neutral-700 text-white hover:bg-neutral-600 transition-colors pl-6 text-left"
            >
              0
            </button>
            <button
              onClick={() => handleDigit('.')}
              className="py-3 rounded-full bg-neutral-700 text-white hover:bg-neutral-600 transition-colors"
            >
              .
            </button>
            <button
              onClick={handleEqual}
              className="py-3 rounded-full bg-amber-500 text-white hover:bg-amber-400 transition-colors text-lg"
            >
              =
            </button>
          </div>
        </>
      )}
    </div>
  );
};
