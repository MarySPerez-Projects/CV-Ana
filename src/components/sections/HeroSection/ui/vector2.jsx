import { VECTOR_COLORS, normalizeHexColor } from './configVectors';

export const Vector2 = ({ className = '', color = VECTOR_COLORS.vector2 }) => {
  const fillColor = normalizeHexColor(color, VECTOR_COLORS.vector2);

  return (
    <svg
      viewBox="0 0 220 620"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M0 0C95 25 145 75 180 155C225 258 225 385 170 485C130 558 65 595 0 620V0Z"
        fill={fillColor}
      />
    </svg>
  );
};