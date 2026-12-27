import { VECTOR_COLORS, normalizeHexColor } from './configVectors';

export const Vector1 = ({ className = '', color = VECTOR_COLORS.vector1 }) => {
  const fillColor = normalizeHexColor(color, VECTOR_COLORS.vector1);

  return (
    <svg
      viewBox="0 0 500 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M500 120C470 50 420 0 385 0C330 0 345 95 315 165C280 245 215 235 125 265C25 298 -25 430 15 560H500V120Z"
        fill={fillColor}
      />
    </svg>
  );
};