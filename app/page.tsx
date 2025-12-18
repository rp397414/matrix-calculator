"use client";

import React, { useState } from 'react';

export default function MatrixCalculator() {
  const [matrix1, setMatrix1] = useState<number[][]>([[0, 0], [0, 0]]);
  const [matrix2, setMatrix2] = useState<number[][]>([[0, 0], [0, 0]]);
  const [resultMatrix, setResultMatrix] = useState<number[][] | null>(null);

  const handleInputChange = (matrixNum: 1 | 2, row: number, col: number, value: string) => {
    const newValue = parseInt(value) || 0;
    if (matrixNum === 1) {
      const newMatrix = [...matrix1.map(r => [...r])]; // Deep copy
      newMatrix[row][col] = newValue;
      setMatrix1(newMatrix);
    } else {
      const newMatrix = [...matrix2.map(r => [...r])]; // Deep copy
      newMatrix[row][col] = newValue;
      setMatrix2(newMatrix);
    }
  };

  const handleAddition = () => {
    const result = matrix1.map((row, i) =>
      row.map((val, j) => val + matrix2[i][j])
    );
    setResultMatrix(result);
  };

  const resetMatrices = () => {
    setMatrix1([[0, 0], [0, 0]]);
    setMatrix2([[0, 0], [0, 0]]);
    setResultMatrix(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        
        {/* Header */}
        <div className="bg-indigo-600 p-6 text-center">
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Matrix Addition Tool</h1>
          <p className="text-indigo-100 text-sm mt-1">Enter values and calculate the sum instantly</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
            
            {/* Matrix A Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">A</span>
                <h3 className="font-semibold text-slate-700">First Matrix</h3>
              </div>
              <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                {matrix1.map((row, i) =>
                  row.map((val, j) => (
                    <input
                      key={`m1-${i}-${j}`}
                      type="number"
                      value={val === 0 ? "" : val}
                      placeholder="0"
                      onChange={(e) => handleInputChange(1, i, j, e.target.value)}
                      className="w-full h-14 text-lg border-2 border-transparent bg-white rounded-lg text-center focus:border-blue-400 focus:ring-0 shadow-sm transition-all outline-none text-slate-700 font-medium"
                    />
                  ))
                )}
              </div>
            </div>

            {/* Matrix B Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold">B</span>
                <h3 className="font-semibold text-slate-700">Second Matrix</h3>
              </div>
              <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                {matrix2.map((row, i) =>
                  row.map((val, j) => (
                    <input
                      key={`m2-${i}-${j}`}
                      type="number"
                      value={val === 0 ? "" : val}
                      placeholder="0"
                      onChange={(e) => handleInputChange(2, i, j, e.target.value)}
                      className="w-full h-14 text-lg border-2 border-transparent bg-white rounded-lg text-center focus:border-purple-400 focus:ring-0 shadow-sm transition-all outline-none text-slate-700 font-medium"
                    />
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={handleAddition}
              className="w-full sm:w-auto px-10 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95"
            >
              Calculate Result
            </button>
            <button 
              onClick={resetMatrices}
              className="text-slate-500 font-medium hover:text-red-500 transition-colors"
            >
              Clear All
            </button>
          </div>

          {/* Result Section */}
          {resultMatrix && (
            <div className="mt-12 pt-8 border-t border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col items-center">
                <h2 className="text-sm uppercase tracking-widest font-bold text-slate-400 mb-6">The Resulting Matrix (A + B)</h2>
                
                <div className="grid grid-cols-2 gap-4 w-48">
                  {resultMatrix.flat().map((num, idx) => (
                    <div 
                      key={idx} 
                      className="h-20 flex items-center justify-center bg-emerald-50 border-2 border-emerald-200 text-center rounded-xl font-bold text-2xl text-emerald-700 shadow-inner"
                    >
                      {num}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}