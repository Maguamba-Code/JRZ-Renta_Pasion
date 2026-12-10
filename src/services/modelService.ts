import modelsData from '../data/models.json';
import type { ModelProfile, PackageTierId } from '../types/rental.types';
import { resolveModelImage } from './imageRegistry';

export interface ModelWithImage extends ModelProfile {
  imageUrl: string;
}

/**
 * Servicio encargado únicamente de consultar y transformar las fichas de modelos.
 */
export const modelService = {
  getAllModels(): ModelWithImage[] {
    const models = modelsData as ModelProfile[];
    return models.map((model) => ({
      ...model,
      imageUrl: resolveModelImage(model.imageKey, model.stageName),
    }));
  },

  filterByTier(
    models: ModelWithImage[],
    tier: PackageTierId | 'all',
  ): ModelWithImage[] {
    if (tier === 'all') {
      return models;
    }
    return models.filter((model) => model.tier === tier);
  },
};
