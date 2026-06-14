// Carbon Emission Multipliers (in kg CO2 equivalent)

export const TRANSPORT_MULTIPLIERS = {
  car: 0.17,      // per km
  bike: 0.08,     // per km
  bus: 0.03,      // per km
  metro: 0.02,     // per km
  train: 0.04,     // per km
  flight: 0.25,    // per km
};

export const ENERGY_MULTIPLIERS = {
  electricityKwh: 0.45,   // per kWh
  acHour: 0.60,           // per hour of AC use
  applianceHour: 0.40,    // per hour of heavy appliances
};

export const LIFESTYLE_MULTIPLIERS = {
  food: {
    heavyMeat: 250,       // kg CO2 per month
    mediumMeat: 180,      // kg CO2 per month
    vegetarian: 100,      // kg CO2 per month
    vegan: 60,            // kg CO2 per month
  },
  waterKiloLiter: 0.30,   // per 1000 Liters (1 kL)
  shopping: {
    heavy: 120,           // kg CO2 per month
    moderate: 50,         // kg CO2 per month
    minimalist: 10,       // kg CO2 per month
  }
};

export interface CalculatorInputs {
  // Transport (km per month)
  carKm: number;
  bikeKm: number;
  busKm: number;
  metroKm: number;
  trainKm: number;
  flightKm: number;

  // Energy (monthly)
  electricityKwh: number;
  acHoursPerDay: number;
  applianceHoursPerDay: number;

  // Lifestyle (monthly)
  foodHabit: 'heavyMeat' | 'mediumMeat' | 'vegetarian' | 'vegan';
  waterUsageLitersPerDay: number;
  shoppingHabit: 'heavy' | 'moderate' | 'minimalist';
}

export interface EmissionBreakdown {
  transport: number;
  energy: number;
  food: number;
  water: number;
  shopping: number;
  totalMonthly: number;
  totalAnnual: number;
  score: number;
  grade: string;
  level: string;
}

export function calculateEmissions(inputs: CalculatorInputs): EmissionBreakdown {
  // 1. Transport CO2
  const transport = 
    (inputs.carKm * TRANSPORT_MULTIPLIERS.car) +
    (inputs.bikeKm * TRANSPORT_MULTIPLIERS.bike) +
    (inputs.busKm * TRANSPORT_MULTIPLIERS.bus) +
    (inputs.metroKm * TRANSPORT_MULTIPLIERS.metro) +
    (inputs.trainKm * TRANSPORT_MULTIPLIERS.train) +
    (inputs.flightKm * TRANSPORT_MULTIPLIERS.flight);

  // 2. Energy CO2
  const energy = 
    (inputs.electricityKwh * ENERGY_MULTIPLIERS.electricityKwh) +
    (inputs.acHoursPerDay * 30 * ENERGY_MULTIPLIERS.acHour) +
    (inputs.applianceHoursPerDay * 30 * ENERGY_MULTIPLIERS.applianceHour);

  // 3. Food CO2
  const food = LIFESTYLE_MULTIPLIERS.food[inputs.foodHabit] || LIFESTYLE_MULTIPLIERS.food.vegetarian;

  // 4. Water CO2 (convert daily liters to monthly kiloliters)
  const water = (inputs.waterUsageLitersPerDay * 30 / 1000) * LIFESTYLE_MULTIPLIERS.waterKiloLiter;

  // 5. Shopping CO2
  const shopping = LIFESTYLE_MULTIPLIERS.shopping[inputs.shoppingHabit] || LIFESTYLE_MULTIPLIERS.shopping.moderate;

  const totalMonthly = transport + energy + food + water + shopping;
  const totalAnnual = totalMonthly * 12;

  // 6. Sustainability Score (Feature 6)
  // We compute sub-scores for each category, scale them relative to typical averages
  // A lower carbon footprint means a higher sustainability score.
  // We establish standard benchmark footprints (in kg CO2 / month) where score = 100 is excellent and 0 is high impact.
  
  // Transport Benchmark: 0 to 600 kg
  const tScore = Math.max(0, Math.min(100, 100 - (transport / 600) * 100));
  // Energy Benchmark: 0 to 500 kg
  const eScore = Math.max(0, Math.min(100, 100 - (energy / 500) * 100));
  // Food Benchmark: vegan (100) vs heavyMeat (0)
  const fMap = { vegan: 100, vegetarian: 80, mediumMeat: 40, heavyMeat: 10 };
  const fScore = fMap[inputs.foodHabit];
  // Water Benchmark: 0 to 500 Liters/day
  const wScore = Math.max(0, Math.min(100, 100 - (inputs.waterUsageLitersPerDay / 500) * 100));
  // Shopping Benchmark: minimalist (100) vs heavy (10)
  const sMap = { minimalist: 100, moderate: 60, heavy: 10 };
  const sScore = sMap[inputs.shoppingHabit];

  // Weightings: Transport (30%), Energy (30%), Food (20%), Water (10%), Shopping (10%)
  const score = Math.round(
    (tScore * 0.30) +
    (eScore * 0.30) +
    (fScore * 0.20) +
    (wScore * 0.10) +
    (sScore * 0.10)
  );

  // Score Ranges:
  // 0–40 High Impact
  // 41–70 Moderate Impact
  // 71–100 Eco Friendly
  let level = 'Moderate Impact';
  let grade = 'B';

  if (score >= 71) {
    level = 'Eco Friendly';
    if (score >= 95) grade = 'A+';
    else if (score >= 85) grade = 'A';
    else grade = 'A-';
  } else if (score >= 41) {
    level = 'Moderate Impact';
    if (score >= 60) grade = 'B';
    else if (score >= 50) grade = 'C+';
    else grade = 'C';
  } else {
    level = 'High Impact';
    if (score >= 25) grade = 'D';
    else grade = 'F';
  }

  return {
    transport: Math.round(transport),
    energy: Math.round(energy),
    food: Math.round(food),
    water: Math.round(water),
    shopping: Math.round(shopping),
    totalMonthly: Math.round(totalMonthly),
    totalAnnual: Math.round(totalAnnual),
    score,
    grade,
    level,
  };
}

export const DEFAULT_CALCULATOR_INPUTS: CalculatorInputs = {
  carKm: 300,
  bikeKm: 100,
  busKm: 50,
  metroKm: 120,
  trainKm: 0,
  flightKm: 0,
  electricityKwh: 220,
  acHoursPerDay: 4,
  applianceHoursPerDay: 3,
  foodHabit: 'vegetarian',
  waterUsageLitersPerDay: 150,
  shoppingHabit: 'moderate',
};
