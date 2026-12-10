import { useMemo, useState } from 'react';
import { agencyService } from '../services/agencyService';
import { modelService, type ModelWithImage } from '../services/modelService';
import { rentalService } from '../services/rentalService';
import type {
  PackageTierId,
  RentalExtra,
  RentalPackage,
  RentalReceipt,
  ServiceOption,
} from '../types/rental.types';

export function useRentalCatalog() {
  const allModels = useMemo(() => modelService.getAllModels(), []);
  const packages = useMemo(() => rentalService.getPackages(), []);
  const extras = useMemo(() => rentalService.getExtras(), []);
  const services = useMemo(() => agencyService.getServices(), []);
  const heroContent = useMemo(() => agencyService.getHeroContent(), []);
  const aboutContent = useMemo(() => agencyService.getAboutContent(), []);
  const testimonials = useMemo(() => agencyService.getTestimonials(), []);

  const [tierFilter, setTierFilter] = useState<PackageTierId | 'all'>('all');
  const [selectedModel, setSelectedModel] = useState<ModelWithImage | null>(null);
  const [selectedPackageId, setSelectedPackageId] = useState<PackageTierId>('premium');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(services[0].id);
  const [selectedExtraIds, setSelectedExtraIds] = useState<string[]>([]);
  const [sessions, setSessions] = useState<number>(1);
  const [receipt, setReceipt] = useState<RentalReceipt | null>(null);

  const filteredModels = useMemo(
    () => modelService.filterByTier(allModels, tierFilter),
    [allModels, tierFilter],
  );

  const selectedPackage: RentalPackage = useMemo(
    () => rentalService.getPackageById(selectedPackageId),
    [selectedPackageId],
  );

  const selectedService: ServiceOption = useMemo(
    () => agencyService.getServiceById(selectedServiceId),
    [selectedServiceId],
  );

  const selectedExtras: RentalExtra[] = useMemo(
    () => extras.filter((extra) => selectedExtraIds.includes(extra.id)),
    [extras, selectedExtraIds],
  );

  const estimatedTotal = useMemo(() => {
    if (!selectedModel) return 0;
    return rentalService.calculateTotal(
      selectedModel.sessionRate,
      selectedPackage,
      selectedService,
      selectedExtras,
      sessions,
    );
  }, [selectedModel, selectedPackage, selectedService, selectedExtras, sessions]);

  const openRentalModal = (model: ModelWithImage, preselectedServiceId?: string) => {
    setSelectedModel(model);
    setSelectedPackageId(model.tier);
    setSelectedServiceId(preselectedServiceId ?? services[0].id);
    setSelectedExtraIds([]);
    setSessions(1);
    setReceipt(null);
  };

  const closeRentalModal = () => {
    setSelectedModel(null);
    setReceipt(null);
  };

  const toggleExtra = (extraId: string) => {
    setSelectedExtraIds((prev) =>
      prev.includes(extraId)
        ? prev.filter((id) => id !== extraId)
        : [...prev, extraId],
    );
  };

  const selectPackageAndJumpToModels = (tier: PackageTierId) => {
    setTierFilter(tier);
    const catalogSection = document.getElementById('modelos');
    catalogSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const confirmRental = () => {
    if (!selectedModel) return;
    const generated = rentalService.createReceipt(
      selectedModel,
      selectedPackage,
      selectedService,
      selectedExtras,
      sessions,
    );
    setReceipt(generated);
  };

  return {
    heroContent,
    aboutContent,
    services,
    testimonials,
    filteredModels,
    packages,
    extras,
    tierFilter,
    setTierFilter,
    selectedModel,
    selectedPackageId,
    setSelectedPackageId,
    selectedServiceId,
    setSelectedServiceId,
    selectedExtraIds,
    sessions,
    setSessions,
    estimatedTotal,
    receipt,
    openRentalModal,
    closeRentalModal,
    toggleExtra,
    selectPackageAndJumpToModels,
    confirmRental,
  };
}
