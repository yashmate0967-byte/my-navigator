
export type SpectralLayer = 'True Color (RGB)' | 'NDVI Health' | 'Soil Moisture Heatmap' | 'Thermal Irradiance';

export interface AnalysisOutcome {
  dossier_metadata: {
    region_status: 'Optimal' | 'Degraded' | 'Warning';
    calculated_hectares: number;
    confidence_interval: string;
  };
  geochemical_analysis: {
    ph_level: number;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    soil_moisture: string;
  };
  spectral_indices: {
    ndvi: number;
    evi: number;
    savi: number;
  };
  stress_metrics: {
    score: number;
    primary_factor: 'Thermal' | 'Hydraulic' | 'Nutrient';
  };
  growth_forecast: {
    month: string;
    projection: number;
  }[];
  executive_summary: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface CustomIndex {
  name: string;
  formula: string;
}
