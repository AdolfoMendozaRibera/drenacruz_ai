import React from 'react';

export const Settings = () => {
  return (
    <div className="p-8 h-full flex flex-col items-center justify-center">
      <div className="text-center">
        <span className="material-symbols-outlined text-6xl text-muted mb-4 block">manage_accounts</span>
        <h2 className="text-2xl font-bold text-night mb-2">Configuración del Sistema</h2>
        <p className="text-muted max-w-md mx-auto">
          Esta vista está en construcción. Aquí podrás ajustar las preferencias de alertas, perfiles de operador y configuración del modelo IA.
        </p>
      </div>
    </div>
  );
};
