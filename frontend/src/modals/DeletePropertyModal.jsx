export default function DeletePropertyModal({ open, onClose, onDelete }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 border border-gray-100 animate-fadeIn">
        
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Eliminar Propiedad
        </h2>

        <p className="text-gray-600 mb-6 leading-relaxed">
          ¿Estás seguro de que deseas eliminar esta propiedad?  
          <span className="font-medium text-red-600">Esta acción no se puede deshacer.</span>
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 transition cursor-pointer"
          >
            Cancelar
          </button>

          <button
            onClick={onDelete}
            className="px-4 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 transition shadow-sm hover:shadow-md cursor-pointer"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
