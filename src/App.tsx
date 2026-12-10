import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { HeroHeader } from './components/HeroHeader';
import { ModelCard } from './components/ModelCard';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { RentalModal } from './components/RentalModal';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TierFilterBar } from './components/TierFilterBar';
import { useRentalCatalog } from './hooks/useRentalCatalog';

export function App() {
  const {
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
  } = useRentalCatalog();

  return (
    <div className="min-h-screen text-zinc-100">
      <Navbar />
      <HeroHeader content={heroContent} />

      <main>
        <AboutSection content={aboutContent} />
        <ServicesSection services={services} />
        <PackagesSection
          packages={packages}
          onSelectTier={selectPackageAndJumpToModels}
        />

        <section
          id="modelos"
          aria-label="Catálogo de modelos"
          className="border-b border-purple-950/50 px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-400">
                Catálogo Exclusivo
              </span>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                Nuestros Modelos Disponibles
              </h2>
              <p className="mt-3 text-sm text-zinc-400 sm:text-base">
                Filtra por categoría y elige al acompañante que mejor se adapte a tu
                presupuesto, tus traumas o tu urgencia nocturna.
              </p>
            </div>

            <div className="mt-10 mb-12">
              <TierFilterBar activeTier={tierFilter} onSelectTier={setTierFilter} />
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredModels.map((model) => (
                <ModelCard key={model.id} model={model} onRent={openRentalModal} />
              ))}
            </div>
          </div>
        </section>

        <TestimonialsSection testimonials={testimonials} />
      </main>

      <Footer />

      {selectedModel && (
        <RentalModal
          model={selectedModel}
          packages={packages}
          services={services}
          extras={extras}
          selectedPackageId={selectedPackageId}
          selectedServiceId={selectedServiceId}
          selectedExtraIds={selectedExtraIds}
          sessions={sessions}
          estimatedTotal={estimatedTotal}
          receipt={receipt}
          onSelectPackage={setSelectedPackageId}
          onSelectService={setSelectedServiceId}
          onToggleExtra={toggleExtra}
          onChangeSessions={setSessions}
          onConfirm={confirmRental}
          onClose={closeRentalModal}
        />
      )}
    </div>
  );
}

export default App;
