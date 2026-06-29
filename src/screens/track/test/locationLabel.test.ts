import { formatLocationLabelFromAddress } from '../utils/locationLabel';

describe('formatLocationLabelFromAddress', () => {
  it('formats a Brazilian neighborhood with state abbreviation', () => {
    expect(
      formatLocationLabelFromAddress({
        city: 'São Paulo',
        district: 'Vila Curuçá',
        isoCountryCode: 'BR',
        region: 'São Paulo',
      }),
    ).toBe('Vila Curuçá, SP');
  });

  it('falls back to city when district is missing', () => {
    expect(
      formatLocationLabelFromAddress({
        city: 'São Paulo',
        isoCountryCode: 'BR',
        region: 'SP',
      }),
    ).toBe('São Paulo, SP');
  });
});
