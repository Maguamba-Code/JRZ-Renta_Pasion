import packagesData from '../data/packages.json';
import type {
  ModelProfile,
  PackageTierId,
  RentalExtra,
  RentalPackage,
  RentalReceipt,
  ServiceOption,
} from '../types/rental.types';

const DARK_PARODY_CLAUSES = [
  'La agencia no se responsabiliza si te enamoras, si te roban la cena o si el lunes te miran raro en Recursos Humanos.',
  'Cualquier parecido con compañeros reales de la oficina es pura sátira interna; prohíbase llorar en silencio al leer la factura.',
  'Una vez confirmada la compañía, no hay reembolso por arrepentimiento moral, silencios incómodos ni crisis existenciales.',
  'Este documento no es deducible de impuestos, aunque emocionalmente cuente como pérdida total.',
];

/**
 * Servicio encargado de paquetes, extras, cálculo de tarifas y emisión del contrato paródico.
 */
export const rentalService = {
  getPackages(): RentalPackage[] {
    return packagesData.packages as RentalPackage[];
  },

  getExtras(): RentalExtra[] {
    return packagesData.extras as RentalExtra[];
  },

  getPackageById(id: PackageTierId): RentalPackage {
    const found = this.getPackages().find((pkg) => pkg.id === id);
    return found ?? this.getPackages()[0];
  },

  calculateTotal(
    sessionRate: number,
    selectedPackage: RentalPackage,
    selectedService: ServiceOption,
    selectedExtras: RentalExtra[],
    sessions: number,
  ): number {
    const baseSessionTotal = sessionRate * selectedPackage.multiplier * sessions;
    const extrasTotal = selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
    return Math.round(baseSessionTotal + selectedService.surcharge + extrasTotal);
  },

  createReceipt(
    model: ModelProfile,
    selectedPackage: RentalPackage,
    selectedService: ServiceOption,
    selectedExtras: RentalExtra[],
    sessions: number,
  ): RentalReceipt {
    const totalPrice = this.calculateTotal(
      model.sessionRate,
      selectedPackage,
      selectedService,
      selectedExtras,
      sessions,
    );
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const clauseIndex = Math.floor(Math.random() * DARK_PARODY_CLAUSES.length);

    return {
      receiptCode: `JRZ-${model.stageName.slice(0, 3).toUpperCase()}-${randomCode}`,
      model,
      selectedPackage,
      selectedService,
      selectedExtras,
      sessions,
      totalPrice,
      parodyClause: DARK_PARODY_CLAUSES[clauseIndex],
    };
  },
};
