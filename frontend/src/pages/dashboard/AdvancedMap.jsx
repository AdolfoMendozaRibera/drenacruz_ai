import React from 'react';

export const AdvancedMap = () => {
  return (
    <div className="p-8 h-full flex flex-col items-center justify-center">
      <div className="text-center">
        <span className="material-symbols-outlined text-6xl text-muted mb-4 block">map</span>
        <h2 className="text-2xl font-bold text-night mb-2">Mapa Avanzado de Riesgo</h2>
        <p className="text-muted max-w-md mx-auto">
          Esta vista está en construcción. Aquí se visualizarán capas GIS avanzadas, histórico de precipitaciones y simulaciones de inundación.
        </p>
      </div>
    </div>
  );
};
