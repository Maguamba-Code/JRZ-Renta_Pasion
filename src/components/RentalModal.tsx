import { CheckCircle2, Receipt, ShieldAlert, X } from 'lucide-react';
import type { ModelWithImage } from '../services/modelService';
import type {
  PackageTierId,
  RentalExtra,
  RentalPackage,
  RentalReceipt,
  ServiceOption,
} from '../types/rental.types';

interface RentalModalProps {
  model: ModelWithImage;
  packages: RentalPackage[];
  services: ServiceOption[];
  extras: RentalExtra[];
  selectedPackageId: PackageTierId;
  selectedServiceId: string;
  selectedExtraIds: string[];
  sessions: number;
  estimatedTotal: number;
  receipt: RentalReceipt | null;
  onSelectPackage: (id: PackageTierId) => void;
  onSelectService: (id: string) => void;
  onToggleExtra: (id: string) => void;
  onChangeSessions: (sessions: number) => void;
  onConfirm: () => void;
  onClose: () => void;
}

export function RentalModal({
  model,
  packages,
  services,
  extras,
  selectedPackageId,
  selectedServiceId,
  selectedExtraIds,
  sessions,
  estimatedTotal,
  receipt,
  onSelectPackage,
  onSelectService,
  onToggleExtra,
  onChangeSessions,
  onConfirm,
  onClose,
}: RentalModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-rose-500/40 bg-[#120418] p-6 text-zinc-100 shadow-2xl shadow-rose-950/70 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar modal"
          className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-zinc-400 transition-colors hover:bg-purple-900/50 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {receipt ? (
          <div className="space-y-5 py-2">
            <div className="flex items-center gap-3.5 text-rose-400">
              <CheckCircle2 className="h-9 w-9 shrink-0" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-purple-300">
                  Contrato de Renta Compañía Emitido
                </p>
                <h3 className="text-2xl font-bold text-white">
                  {receipt.model.stageName} ha sido reservado ({receipt.sessions}{' '}
                  {receipt.sessions === 1 ? 'cita' : 'citas'})
                </h3>
              </div>
            </div>

            <div className="rounded-xl border border-purple-800/60 bg-black/45 p-5 text-sm">
              <div className="flex items-center justify-between border-b border-purple-900/50 pb-3">
                <span className="flex items-center gap-2 font-semibold text-zinc-300">
                  <Receipt className="h-4 w-4 text-rose-400" />
                  Folio confidencial
                </span>
                <span className="font-mono font-bold text-rose-300">
                  {receipt.receiptCode}
                </span>
              </div>

              <div className="mt-4 space-y-2 text-zinc-300">
                <p>
                  <span className="text-zinc-400">Paquete:</span>{' '}
                  <strong className="text-white">
                    {receipt.selectedPackage.name} ({receipt.selectedPackage.subtitle})
                  </strong>
                </p>
                <p>
                  <span className="text-zinc-400">Tipo de servicio:</span>{' '}
                  <strong className="text-white">{receipt.selectedService.title}</strong>
                </p>
                <p>
                  <span className="text-zinc-400">Cláusulas extra:</span>{' '}
                  {receipt.selectedExtras.length > 0
                    ? receipt.selectedExtras.map((e) => e.label).join(', ')
                    : 'Ninguna (bajo tu propio riesgo emocional)'}
                </p>
                <p className="pt-3 text-xl font-black text-rose-400">
                  Total simbólico: ${receipt.totalPrice} MXN
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-rose-900/50 bg-rose-950/30 p-4 text-xs leading-relaxed text-rose-200">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <p>{receipt.parodyClause}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-rose-600 to-purple-700 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:from-rose-500 hover:to-purple-600"
            >
              Cerrar y fingir que nada pasó
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center gap-4 border-b border-purple-900/50 pb-5">
              <img
                src={model.imageUrl}
                alt={model.stageName}
                className="h-16 w-16 rounded-xl border border-rose-500/40 object-cover"
              />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-rose-400">
                  Solicitud de Renta Compañía
                </p>
                <h3 className="text-2xl font-bold text-white">
                  Contratar a {model.stageName}
                </h3>
                <p className="text-xs font-medium text-purple-300">
                  {model.physicalDescription}
                </p>
              </div>
            </div>

            <div>
              <h4 className="mb-2.5 text-xs font-bold uppercase tracking-widest text-rose-300">
                1. Selecciona el paquete
              </h4>
              <div className="grid gap-3 sm:grid-cols-3">
                {packages.map((pkg) => {
                  const isSelected = pkg.id === selectedPackageId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => onSelectPackage(pkg.id)}
                      className={`cursor-pointer rounded-xl border p-3.5 text-left transition-all ${
                        isSelected
                          ? 'border-rose-500 bg-rose-950/40 shadow-md shadow-rose-950/60'
                          : 'border-purple-900/60 bg-purple-950/20 hover:border-purple-600'
                      }`}
                    >
                      <p className="text-sm font-bold text-white">{pkg.name}</p>
                      <p className="mt-1 text-[11px] text-zinc-400">{pkg.subtitle}</p>
                      <p className="mt-2 text-xs font-semibold text-rose-300">
                        Tarifa x{pkg.multiplier}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h4 className="mb-2.5 text-xs font-bold uppercase tracking-widest text-rose-300">
                2. Elige el tipo de servicio
              </h4>
              <select
                value={selectedServiceId}
                onChange={(e) => onSelectService(e.target.value)}
                className="w-full rounded-xl border border-purple-800/70 bg-[#0b030f] px-4 py-3 text-sm text-white outline-none focus:border-rose-500"
              >
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title} (+${service.surcharge} MXN)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <h4 className="mb-2.5 text-xs font-bold uppercase tracking-widest text-rose-300">
                3. Cláusulas oscuras adicionales
              </h4>
              <div className="space-y-2">
                {extras.map((extra) => {
                  const checked = selectedExtraIds.includes(extra.id);
                  return (
                    <label
                      key={extra.id}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 transition-colors ${
                        checked
                          ? 'border-rose-500/70 bg-rose-950/30'
                          : 'border-purple-900/50 bg-black/25 hover:border-purple-700'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleExtra(extra.id)}
                          className="mt-1 h-4 w-4 accent-rose-600"
                        />
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {extra.label}
                          </p>
                          <p className="text-xs text-zinc-400">{extra.description}</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-xs font-bold text-rose-300">
                        +${extra.price}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-purple-900/50 pt-4">
              <div className="flex items-center gap-3">
                <label
                  htmlFor="sessions-input"
                  className="text-sm font-semibold text-zinc-300"
                >
                  Número de citas:
                </label>
                <input
                  id="sessions-input"
                  type="number"
                  min={1}
                  max={15}
                  value={sessions}
                  onChange={(e) =>
                    onChangeSessions(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-20 rounded-lg border border-purple-800 bg-black/50 px-3 py-1.5 text-center text-sm font-bold text-white"
                />
              </div>

              <div className="text-right">
                <p className="text-xs text-zinc-400">Total estimado (parodia)</p>
                <p className="font-editorial text-3xl font-black text-rose-400">
                  ${estimatedTotal} <span className="text-sm font-sans">MXN</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onConfirm}
              className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-rose-600 to-purple-700 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-rose-950/60 transition-all hover:from-rose-500 hover:to-purple-600"
            >
              Firmar Contrato de Compañía
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
