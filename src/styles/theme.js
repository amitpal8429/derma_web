
export const theme = {

  bg:         "#0A0F1E",
  bgCard:     "#FFFFFF",
  bgCardHover:"#FCF8F8",
  border:     "rgba(100,160,255,0.12)",
  borderHover:"rgba(100,160,255,0.28)",
  accent:     "#4F8EF7",
  accentGlow: "rgba(79,142,247,0.25)",
  accentSoft: "rgba(79,142,247,0.12)",
  gold:       "#F5C842",
  goldSoft:   "rgba(245,200,66,0.12)",
  green:      "#3DD68C",
  greenSoft:  "rgba(61,214,140,0.12)",
  pink:       "#F76B8A",
  pinkSoft:   "rgba(247,107,138,0.12)",
  purple:     "#7B6CF7",
  text:       "#000000",
  textMuted:  "#7A8BB5",
  textFaint:  "#3D4D70",
  display:    "'Playfair Display', Georgia, serif",
  body:       "'DM Sans', system-ui, sans-serif",
  radiusSm:   "8px",
  radiusMd:   "14px",
  radiusLg:   "20px",
  radiusXl:   "28px",
};
export const keyframes = `
  @keyframes fadeIn     { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes slideUp    { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes scaleIn    { from { opacity: 0; transform: scale(0.93); }     to { opacity: 1; transform: scale(1); } }
  @keyframes floatY     { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
  @keyframes rotateSlow { from { transform: rotate(0deg); }               to { transform: rotate(360deg); } }
  @keyframes gradShift  { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
  @keyframes pulse      { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
`;

export default theme;