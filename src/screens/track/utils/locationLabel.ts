type GeocodedAddress = {
  city?: string | null;
  district?: string | null;
  isoCountryCode?: string | null;
  name?: string | null;
  region?: string | null;
  subregion?: string | null;
};

const BRAZIL_STATE_CODES: Record<string, string> = {
  acre: 'AC',
  alagoas: 'AL',
  amapá: 'AP',
  amapa: 'AP',
  amazonas: 'AM',
  bahia: 'BA',
  ceará: 'CE',
  ceara: 'CE',
  'distrito federal': 'DF',
  'espírito santo': 'ES',
  'espirito santo': 'ES',
  goiás: 'GO',
  goias: 'GO',
  maranhão: 'MA',
  maranhao: 'MA',
  'mato grosso': 'MT',
  'mato grosso do sul': 'MS',
  'minas gerais': 'MG',
  pará: 'PA',
  para: 'PA',
  paraíba: 'PB',
  paraiba: 'PB',
  paraná: 'PR',
  parana: 'PR',
  pernambuco: 'PE',
  piauí: 'PI',
  piaui: 'PI',
  'rio de janeiro': 'RJ',
  'rio grande do norte': 'RN',
  'rio grande do sul': 'RS',
  rondônia: 'RO',
  rondonia: 'RO',
  roraima: 'RR',
  'santa catarina': 'SC',
  'são paulo': 'SP',
  'sao paulo': 'SP',
  sergipe: 'SE',
  tocantins: 'TO',
};

export function formatLocationLabelFromAddress(address?: GeocodedAddress | null) {
  if (!address) {
    return undefined;
  }

  const locality = firstPresent([
    address.district,
    withoutDuplicateCity(address.subregion, address.city),
    address.city,
    address.name,
  ]);
  const region = formatRegion(address.region, address.isoCountryCode);

  if (locality && region) {
    return `${locality}, ${region}`;
  }

  return locality ?? region;
}

function firstPresent(values: Array<string | null | undefined>) {
  return values.find((value): value is string => typeof value === 'string' && value.trim().length > 0)?.trim();
}

function withoutDuplicateCity(value?: string | null, city?: string | null) {
  if (!value || !city) {
    return value;
  }

  return normalize(value) === normalize(city) ? undefined : value;
}

function formatRegion(region?: string | null, isoCountryCode?: string | null) {
  if (!region) {
    return undefined;
  }

  const trimmedRegion = region.trim();

  if (trimmedRegion.length === 2) {
    return trimmedRegion.toUpperCase();
  }

  if (isoCountryCode?.toUpperCase() !== 'BR') {
    return trimmedRegion;
  }

  return BRAZIL_STATE_CODES[normalize(trimmedRegion)] ?? trimmedRegion;
}

function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
