import { VECTOR_COLORS, normalizeHexColor } from './configVectors';

export const Vector3 = ({ className = '', color = VECTOR_COLORS.vector3 }) => {
  const fillColor = normalizeHexColor(color, VECTOR_COLORS.vector3);

  return (
    <svg
      viewBox="0 0 700 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M0 20C140 0 310 -10 420 45C495 82 545 140 700 240H0V20Z"
        fill={fillColor}
      />
    </svg>
  );
};