export default function Logo() {
  return (
    <div className="logo-mark" aria-label="BlueTech logo">
      <svg viewBox="0 0 120 50" role="img" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f4c81" />
            <stop offset="100%" stopColor="#27a9f5" />
          </linearGradient>
        </defs>
        <circle cx="15" cy="25" r="12" fill="url(#logoGradient)" />
        <circle cx="15" cy="25" r="6" fill="white" opacity="0.9" />
        <text x="35" y="30" fill="#0f4c81" fontSize="20" fontWeight="700" fontFamily="Arial, sans-serif">BlueTech</text>
      </svg>
    </div>
  );
}
