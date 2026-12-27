export const VECTOR_COLORS = {
  vector1: '#f5e4d4', 
  vector2: '#fadcd3', 
  vector3: '#f5e4d4', 
};

export const normalizeHexColor = (value, fallback = '#f5e4d4') => {
  if (typeof value !== 'string') return fallback;

  const trimmed = value.trim();
  const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
  const isValidHex =
    /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(
      withHash
    );

  return isValidHex ? withHash : fallback;
};