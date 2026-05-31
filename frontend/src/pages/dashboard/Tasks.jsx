import React from 'react';

export const Tasks = () => {
  return (
    <div className="p-8 h-full flex flex-col items-center justify-center">
      <div className="text-center">
        <span className="material-symbols-outlined text-6xl text-muted mb-4 block">task_alt</span>
        <h2 className="text-2xl font-bold text-night mb-2">Gestión de Tareas</h2>
        <p className="text-muted max-w-md mx-auto">
          Esta vista está en construcción. Aquí se asignarán y seguirán las tareas de mantenimiento y limpieza de canales para las brigadas.
        </p>
      </div>
    </div>
  );
};
