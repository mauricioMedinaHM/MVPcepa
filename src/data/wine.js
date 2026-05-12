import heroImage from '../assets/cepa-malbec.png'

// ─── Datos simulados de un vino premium ──────────────────────────────────────
// CEPA Reserva Malbec 2022 — Finca Los Andes, Agrelo, Mendoza
export const WINE = {
  short_code: '9q47fko',
  image_url: heroImage,
  name: 'Reserva Malbec',
  variety: 'Malbec',
  vintage_year: 2022,
  harvest_date: '2022-03-18',
  harvest_kg: 2400,
  brix_at_harvest: 24.5,
  ph_at_harvest: 3.65,
  fermentation_days: 21,
  barrel_type: 'Roble francés (70% nueva)',
  barrel_months: 14,
  bottle_count: 4800,
  bottled_at: '2023-09-12',
  lot_code: '#CE2022-047',
  status: 'active',
  winemaker_name: 'Hernán Ruggeri',
  winemaker_note:
    'Este Malbec nació de una cosecha tardía en parcelas a 1.050 metros de altura. Las noches frescas de febrero concentraron el color y los aromas; el día del corte cada racimo se eligió a mano. Lo elaboramos con paciencia, sin prisa: extracciones suaves, levaduras propias y un paso lento por barrica que respeta la fruta. Cuando lo descorches, dejalo respirar — vas a sentir la altura, la roca y el oficio de quienes lo cuidaron.',
  winery: {
    name: 'Bodega CEPA',
    slug: 'cepa',
    location: 'Luján de Cuyo, Mendoza · Argentina',
    founded: 1962,
  },
  vineyard: {
    name: 'Finca Los Andes',
    location: 'Agrelo, Luján de Cuyo, Mendoza',
    altitude_m: 1050,
    soil_type: 'Aluvial pedregoso con calcáreo',
    planted_year: 1998,
  },
  sensory_profile: {
    red_fruit: 88,
    spices: 62,
    wood: 58,
    tannins: 78,
    acidity: 64,
    body: 82,
    service_temp_min: 16,
    service_temp_max: 18,
    decant_minutes: 30,
    glass_type: 'Borgoña',
  },
  pairings: [
    { dish: 'Bife de chorizo a las brasas', why: 'La carne con punto jugoso resalta la fruta madura y los taninos pulidos.' },
    { dish: 'Cordero patagónico al asador', why: 'Las notas especiadas y la grasa del cordero dialogan con la madera.' },
    { dish: 'Quesos duros estacionados (Reggianito 18m)', why: 'La acidez del vino limpia el paladar tras cada bocado.' },
  ],
  hash: '0x8f4a1c92b6e7d23f5a9c8b1e6d0f7a3c4b2e9d1f8a7c3b6e2d5f9a1c4b8e7d3f',
}

export default WINE
