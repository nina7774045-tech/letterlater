interface TarotArtworkProps {
  roman: string;
}

export function TarotArtwork({ roman }: TarotArtworkProps) {
  switch (roman) {
    case 'VI':
      return (
        <svg viewBox="0 0 80 96" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="24" r="10" fill="#D99B52" fillOpacity="0.35" stroke="#9C3F09" strokeWidth="1.8" />
          <circle cx="31" cy="58" r="14" stroke="#9C3F09" strokeWidth="2" />
          <circle cx="49" cy="58" r="14" stroke="#556343" strokeWidth="2" />
          <path d="M40 10V6M40 42V38M26 24H22M58 24H54" stroke="#9C3F09" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'XIV':
      return (
        <svg viewBox="0 0 80 96" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 32H34L30 48H22L18 32Z" fill="#FADCD1" stroke="#9C3F09" strokeWidth="1.8" />
          <path d="M46 56H62L58 72H50L46 56Z" fill="#D5E6BD" stroke="#556343" strokeWidth="1.8" />
          <path
            d="M32 40C42 40 48 46 52 56"
            stroke="#D99B52"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />
        </svg>
      );
    case 'XVII':
      return (
        <svg viewBox="0 0 80 96" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M40 16L44.5 31.5L60 36L44.5 40.5L40 56L35.5 40.5L20 36L35.5 31.5L40 16Z"
            fill="#D99B52"
            fillOpacity="0.4"
            stroke="#9C3F09"
            strokeWidth="1.8"
          />
          <path d="M14 76C24 68 34 68 40 72C46 76 56 76 66 68" stroke="#556343" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'II':
      return (
        <svg viewBox="0 0 80 96" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M46 22C34 24 26 35 26 48C26 61 34 72 46 74C38 69 35 59 35 48C35 37 38 27 46 22Z"
            fill="#FADCD1"
            stroke="#9C3F09"
            strokeWidth="1.8"
          />
          <circle cx="52" cy="48" r="4" fill="#556343" />
        </svg>
      );
    case 'XIX':
      return (
        <svg viewBox="0 0 80 96" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="48" r="15" fill="#D99B52" fillOpacity="0.45" stroke="#9C3F09" strokeWidth="2" />
          <path
            d="M40 20V27M40 69V76M12 48H19M61 48H68M20 28L25 33M55 63L60 68M60 28L55 33M25 63L20 68"
            stroke="#9C3F09"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case '0':
    default:
      return (
        <svg viewBox="0 0 80 96" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M24 68C30 46 44 30 60 24C54 42 42 58 24 68Z"
            fill="#D5E6BD"
            stroke="#556343"
            strokeWidth="1.8"
          />
          <path d="M24 68C36 56 46 42 54 30" stroke="#9C3F09" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}
