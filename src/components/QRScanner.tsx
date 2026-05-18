import React, { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { X, Camera, Package, QrCode as qrIcon, AlertCircle } from 'lucide-react';
import { MOCK_MATERIALS } from '../data/mockData';
import { Material } from '../types';

export default function QRScanner() {
  const [scannedResult, setScannedResult] = useState<string | null>(null);
  const [material, setMaterial] = useState<Material | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    let scanner: Html5QrcodeScanner | null = null;

    if (isScanning && !scannedResult) {
      scanner = new Html5QrcodeScanner(
        "reader",
        { fps: 10, qrbox: { width: 250, height: 250 } },
        /* verbose= */ false
      );

      scanner.render((result) => {
        setScannedResult(result);
        setIsScanning(false);
        // Find material by SKU or Internal ID
        const found = MOCK_MATERIALS.find(m => m.sku === result || m.id === result);
        if (found) setMaterial(found);
        scanner?.clear();
      }, (error) => {
        // console.warn(error);
      });
    }

    return () => {
      if (scanner) {
        scanner.clear().catch(err => console.error("Failed to clear scanner", err));
      }
    };
  }, [isScanning, scannedResult]);

  const reset = () => {
    setScannedResult(null);
    setMaterial(null);
    setIsScanning(true);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-xl font-black text-slate-900 tracking-tight uppercase">Rastreamento QR Code</h1>
        <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest opacity-70">Identificação instantânea de ativos Classe VIII.</p>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        {!isScanning && !scannedResult && (
          <div className="flex flex-col items-center justify-center p-16 text-center">
            <div className="w-16 h-16 bg-slate-900 rounded-lg flex items-center justify-center mb-6 shadow-xl shadow-slate-900/20">
              <Camera className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Interface de Digitalização</h3>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-tighter max-w-xs mx-auto mb-8 mt-2 leading-relaxed">
              Posicione a câmera sobre o rótulo de identificação para acessar os dados mestres do material.
            </p>
            <button 
              onClick={() => setIsScanning(true)}
              className="px-10 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-[11px] font-black uppercase tracking-widest transition-all shadow-lg shadow-slate-900/10 flex items-center gap-2"
            >
              <Camera className="w-3.5 h-3.5" />
              ATIVAR SISTEMA ÓPTICO
            </button>
          </div>
        )}

        {isScanning && (
          <div className="p-8">
            <div id="reader" className="w-full max-w-sm mx-auto overflow-hidden rounded-lg border border-slate-100 shadow-sm"></div>
            <div className="mt-8 flex justify-center">
              <button 
                onClick={() => setIsScanning(false)}
                className="px-10 py-2 bg-slate-100 text-slate-600 rounded-md text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
              >
                ENCERRAR LEITOR
              </button>
            </div>
          </div>
        )}

        {scannedResult && (
          <div className="p-8">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-50">
              <div className="flex items-center gap-4">
                <div className="p-2.5 bg-green-50 text-green-600 rounded-lg border border-green-100 shadow-sm">
                  <qrIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">Sincronização Bem-Sucedida</h3>
                  <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest leading-none mt-1">ID: {scannedResult}</p>
                </div>
              </div>
              <button onClick={reset} className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">NOVA LEITURA</button>
            </div>

            {material ? (
              <div className="space-y-6">
                <div className="p-6 rounded-lg bg-slate-50 border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Material / Medicamento</label>
                      <p className="text-lg font-black text-slate-900 tracking-tight uppercase leading-tight">{material.nome}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">NEE / NSN</label>
                        <p className="text-[10px] font-black text-slate-700 font-mono tracking-tighter">{material.nee}</p>
                      </div>
                      <div>
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">SKU INTERNO</label>
                        <p className="text-[10px] font-black text-slate-700 font-mono tracking-tighter">{material.sku}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Estoque Disponível</label>
                        <p className="text-2xl font-black text-blue-700 tracking-tighter leading-none">{material.qtd} <span className="text-[10px] uppercase font-bold text-slate-400">{material.unidade}</span></p>
                      </div>
                      <div>
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Validade Máxima</label>
                        <p className="text-[11px] font-black text-slate-800 uppercase tracking-tight">{material.validade}</p>
                        <span className="text-[9px] text-orange-600 font-black uppercase tracking-widest opacity-80">{material.diasParaVencimento} DIAS RESTANTES</span>
                      </div>
                    </div>
                    <div className="pt-2">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Localização Física</label>
                      <p className="text-[10px] font-black text-slate-700 uppercase tracking-tighter">{material.localizacao} — ALA {material.prateleira} • CX {material.caixa}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button className="flex-1 py-3 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded shadow-lg shadow-red-900/10 hover:bg-red-700 transition-all">REGISTRAR SAÍDA</button>
                  <button className="flex-1 py-3 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded shadow-lg shadow-slate-900/10 hover:bg-slate-800 transition-all">ESTORNAR/ENTRADA</button>
                  <button className="flex-1 py-3 bg-white border border-slate-200 text-slate-700 text-[10px] font-black uppercase tracking-widest rounded hover:bg-slate-50 transition-all">DADOS COMPLETOS</button>
                </div>
              </div>
            ) : (
              <div className="p-12 rounded-lg bg-red-50 border border-red-100 flex flex-col items-center text-center">
                <AlertCircle className="w-10 h-10 text-red-500 mb-4 opacity-40" />
                <h4 className="text-sm font-black text-red-700 uppercase tracking-widest">Ativo Não Localizado</h4>
                <p className="text-red-700/60 text-[10px] font-bold uppercase tracking-tighter max-w-xs mt-2">O identificador digital não possui correspondência no banco de dados Classe VIII.</p>
                <button onClick={reset} className="mt-8 px-10 py-2 bg-red-600 text-white rounded text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all shadow-lg shadow-red-900/10">REINICIAR ESCANEAMENTO</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
