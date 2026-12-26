export default function Symbols() {
  return (
    <svg className="symbol" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <symbol id="location" viewBox="0 0 24 24">
          <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </symbol>
        <symbol id="call" viewBox="0 0 24 24">
          <path d="M7.3 3H4.4A2.3 2.3 0 0 0 2 5.6C3 14 10 21 18.4 22a2.3 2.3 0 0 0 2.6-2.4v-3l-5-2.4-2.1 2.1a17 17 0 0 1-6.2-6.2L9.8 8Z" />
        </symbol>
        <symbol id="family-frame" viewBox="0 0 360 442">
          <defs>
            <linearGradient id="sand" x2="0" y2="1">
              <stop stopColor="#f6e9c3" />
              <stop offset="1" stopColor="#dbc69c" />
            </linearGradient>
            <linearGradient id="vellum" x2="0" y2="1">
              <stop stopColor="#fffcf4" />
              <stop offset="1" stopColor="#f4eddf" />
            </linearGradient>
            <pattern id="lattice" width="18" height="18" patternUnits="userSpaceOnUse">
              <path
                d="M0 0 Q9 0 9 9 Q9 0 18 0 Q9 0 9 9 Q18 9 18 18 Q9 18 9 9 Q0 9 0 18 Q9 18 9 9 Q0 9 0 0"
                fill="none"
                stroke="#ad874f"
                strokeWidth=".7"
              />
            </pattern>
          </defs>
          <path fill="#ad8a4e" d="M169 14a11 11 0 1 1 22 0q-11-13-22 0" />
          <path stroke="#ad8a4e" d="M180 21v28" />
          <circle cx="180" cy="29" r="3.4" fill="#ad8a4e" />
          <path fill="url(#sand)" d="M11 419V225C11 91 151 82 180 39C209 82 349 91 349 225V419Z" />
          <path
            fill="url(#lattice)"
            stroke="#b28d52"
            d="M24 419V225C24 101 151 94 180 54C209 94 336 101 336 225V419Z"
          />
          <path
            fill="url(#vellum)"
            stroke="#bfa678"
            strokeWidth="3"
            d="M48 419V235Q25 195 58 178Q55 139 91 139Q95 103 133 109Q151 73 180 82Q209 73 227 109Q265 103 269 139Q305 139 302 178Q335 195 312 235V419Z"
          />
          <path fill="#d4bf91" d="M6 418H354v11H6Z" />
          <path fill="#e9dab7" d="M0 429H360v13H0Z" />
          <path stroke="#bba175" d="M0 429h360" />
        </symbol>
      </defs>
    </svg>
  );
}
