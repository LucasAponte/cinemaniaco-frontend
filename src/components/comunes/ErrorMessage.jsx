export default function ErrorMessage({ error }) {
    // El error puede ser el objeto ErrorResponse del back o un string
    const mensaje = error?.mensaje || error?.message || String(error) || 'Ocurrió un error inesperado'

    return (
        <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 flex items-start gap-3">
            <svg className="w-5 h-5 text-red-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
                <p className="text-sm font-medium text-red-800">{mensaje}</p>
                {error?.errores && (
                    <ul className="mt-1 text-xs text-red-700 list-disc list-inside">
                        {Object.entries(error.errores).map(([campo, msg]) => (
                            <li key={campo}><span className="font-medium">{campo}:</span> {msg}</li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    )
}