/** Three stacked layers of a product: interface, services and data. */
export default function StackArt() {
  return (
    <svg className="stack" viewBox="50 10 460 590" role="img" aria-label="Three stacked layers of a software product: interface, services and data">
      <defs>
      <linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="100" y1="0" x2="300" y2="40">
      <stop offset="0" stopColor="#b3841f"/>
      <stop offset=".2" stopColor="#e9c65c"/>
      <stop offset=".36" stopColor="#fff2bd"/>
      <stop offset=".52" stopColor="#d6aa38"/>
      <stop offset="1" stopColor="#a47619"/>
      </linearGradient>
      <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#303034"/>
      <stop offset=".42" stopColor="#19191b"/>
      <stop offset=".425" stopColor="#0d0d0e"/>
      <stop offset="1" stopColor="#1a1a1c"/>
      </linearGradient>
      </defs>
      <g className="float">
      <g className="lay">
      <path d="M72 420L280 540v34L72 454z" fill="#1d1d20"/>
      <path d="M488 420L280 540v34l208-120z" fill="#0c0c0d"/>
      <path d="M280 300L488 420L280 540L72 420z" fill="url(#gloss)" stroke="url(#gold)" strokeWidth="1.6"/>
      <g transform="matrix(.866 .5 -.866 .5 280 300)">
      <rect x="176" y="14" width="50" height="26" rx="3" fill="#2c2c30"/>
      <rect x="182" y="24" width="8" height="6" rx="3" fill="#e6c257"/>
      <rect x="196" y="25" width="22" height="4" rx="3" fill="#8f897b"/>
      <rect x="176" y="51" width="50" height="26" rx="3" fill="#2c2c30"/>
      <rect x="182" y="61" width="8" height="6" rx="3" fill="#e6c257"/>
      <rect x="196" y="62" width="22" height="4" rx="3" fill="#8f897b"/>
      <rect x="176" y="88" width="50" height="26" rx="3" fill="#2c2c30"/>
      <rect x="182" y="98" width="8" height="6" rx="3" fill="#e6c257"/>
      <rect x="196" y="99" width="22" height="4" rx="3" fill="#8f897b"/>
      <rect x="176" y="125" width="50" height="26" rx="3" fill="#2c2c30"/>
      <rect x="182" y="135" width="8" height="6" rx="3" fill="#e6c257"/>
      <rect x="196" y="136" width="22" height="4" rx="3" fill="#8f897b"/>
      <rect x="176" y="162" width="50" height="26" rx="3" fill="#2c2c30"/>
      <rect x="182" y="172" width="8" height="6" rx="3" fill="#e6c257"/>
      <rect x="196" y="173" width="22" height="4" rx="3" fill="#8f897b"/>
      <rect x="176" y="199" width="50" height="26" rx="3" fill="#2c2c30"/>
      <rect x="182" y="209" width="8" height="6" rx="3" fill="#e6c257"/>
      <rect x="196" y="210" width="22" height="4" rx="3" fill="#8f897b"/>
      <rect x="14" y="176" width="26" height="50" rx="3" fill="#2c2c30"/>
      <rect x="24" y="182" width="6" height="8" rx="3" fill="#e6c257"/>
      <rect x="25" y="196" width="4" height="22" rx="3" fill="#8f897b"/>
      <rect x="51" y="176" width="26" height="50" rx="3" fill="#2c2c30"/>
      <rect x="61" y="182" width="6" height="8" rx="3" fill="#e6c257"/>
      <rect x="62" y="196" width="4" height="22" rx="3" fill="#8f897b"/>
      <rect x="88" y="176" width="26" height="50" rx="3" fill="#2c2c30"/>
      <rect x="98" y="182" width="6" height="8" rx="3" fill="#e6c257"/>
      <rect x="99" y="196" width="4" height="22" rx="3" fill="#8f897b"/>
      <rect x="125" y="176" width="26" height="50" rx="3" fill="#2c2c30"/>
      <rect x="135" y="182" width="6" height="8" rx="3" fill="#e6c257"/>
      <rect x="136" y="196" width="4" height="22" rx="3" fill="#8f897b"/>
      </g>
      <path d="M72 454l208 120l208-120" fill="none" stroke="#6e5520"/>
      <text transform="matrix(.866 .5 0 1 88 452)" fill="#f1dc98" fontSize="16" fontWeight="600">Data</text>
      </g>
      <path className="flow" d="M92 331v92" stroke="#e6c257" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path className="flow" d="M280 439v92" stroke="#e6c257" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path className="flow" d="M468 331v92" stroke="#e6c257" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <g className="lay">
      <path d="M72 285L280 405v34L72 319z" fill="#1d1d20"/>
      <path d="M488 285L280 405v34l208-120z" fill="#0c0c0d"/>
      <path d="M280 165L488 285L280 405L72 285z" fill="url(#gloss)" stroke="url(#gold)" strokeWidth="1.6"/>
      <g transform="matrix(.866 .5 -.866 .5 280 165)">
      <rect x="172" y="16" width="54" height="42" rx="6" fill="#2c2c30"/>
      <circle cx="199" cy="37" r="9" fill="none" stroke="#8f897b" strokeWidth="3"/>
      <rect x="172" y="70" width="54" height="42" rx="6" fill="#2c2c30"/>
      <circle cx="199" cy="91" r="9" fill="none" stroke="#e6c257" strokeWidth="3"/>
      <rect x="172" y="124" width="54" height="42" rx="6" fill="#2c2c30"/>
      <circle cx="199" cy="145" r="9" fill="none" stroke="#8f897b" strokeWidth="3"/>
      <rect x="172" y="178" width="54" height="42" rx="6" fill="#2c2c30"/>
      <circle cx="199" cy="199" r="9" fill="none" stroke="#e6c257" strokeWidth="3"/>
      <rect x="16" y="172" width="42" height="54" rx="6" fill="#2c2c30"/>
      <circle cx="37" cy="199" r="9" fill="none" stroke="#e6c257" strokeWidth="3"/>
      <rect x="70" y="172" width="42" height="54" rx="6" fill="#2c2c30"/>
      <circle cx="91" cy="199" r="9" fill="none" stroke="#8f897b" strokeWidth="3"/>
      <rect x="124" y="172" width="42" height="54" rx="6" fill="#2c2c30"/>
      <circle cx="145" cy="199" r="9" fill="none" stroke="#e6c257" strokeWidth="3"/>
      </g>
      <path d="M72 319l208 120l208-120" fill="none" stroke="#6e5520"/>
      <text transform="matrix(.866 .5 0 1 88 317)" fill="#f1dc98" fontSize="16" fontWeight="600">Services</text>
      </g>
      <path className="flow" d="M92 196v92" stroke="#e6c257" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path className="flow" d="M280 304v92" stroke="#e6c257" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path className="flow" d="M468 196v92" stroke="#e6c257" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <g className="lay">
      <path d="M72 150L280 270v34L72 184z" fill="#1d1d20"/>
      <path d="M488 150L280 270v34l208-120z" fill="#0c0c0d"/>
      <path d="M280 30L488 150L280 270L72 150z" fill="url(#gloss)" stroke="url(#gold)" strokeWidth="1.6"/>
      <g transform="matrix(.866 .5 -.866 .5 280 30)">
      <rect x="12" y="12" width="216" height="20" rx="3" fill="#2c2c30"/>
      <circle cx="24" cy="22" r="3.5" fill="#e6c257"/>
      <circle cx="36" cy="22" r="3.5" fill="#8f897b"/>
      <circle cx="48" cy="22" r="3.5" fill="#8f897b"/>
      <rect x="12" y="40" width="44" height="188" rx="3" fill="#2c2c30"/>
      <rect x="20" y="52" width="28" height="6" rx="3" fill="#e6c257"/>
      <rect x="20" y="70" width="28" height="6" rx="3" fill="#6b675d"/>
      <rect x="20" y="88" width="28" height="6" rx="3" fill="#6b675d"/>
      <rect x="20" y="106" width="28" height="6" rx="3" fill="#6b675d"/>
      <rect x="20" y="124" width="28" height="6" rx="3" fill="#6b675d"/>
      <rect x="64" y="40" width="164" height="104" rx="3" fill="#2c2c30"/>
      <rect x="76" y="102" width="12" height="30" rx="2" fill="#77715f"/>
      <rect x="97" y="86" width="12" height="46" rx="2" fill="#77715f"/>
      <rect x="118" y="94" width="12" height="38" rx="2" fill="#77715f"/>
      <rect x="139" y="74" width="12" height="58" rx="2" fill="#77715f"/>
      <rect x="160" y="82" width="12" height="50" rx="2" fill="#77715f"/>
      <rect x="181" y="54" width="12" height="78" rx="2" fill="#e6c257"/>
      <rect x="202" y="68" width="12" height="64" rx="2" fill="#77715f"/>
      <rect x="64" y="152" width="78" height="76" rx="3" fill="#2c2c30"/>
      <rect x="150" y="152" width="78" height="76" rx="3" fill="url(#gold)"/>
      <rect x="74" y="164" width="40" height="6" rx="3" fill="#efe9da"/>
      <rect x="74" y="180" width="56" height="5" rx="3" fill="#6b675d"/>
      <rect x="74" y="192" width="48" height="5" rx="3" fill="#6b675d"/>
      <rect x="160" y="164" width="40" height="6" rx="3" fill="#141005"/>
      <rect x="160" y="206" width="56" height="10" rx="3" fill="#141005"/>
      </g>
      <path d="M72 184l208 120l208-120" fill="none" stroke="#6e5520"/>
      <text transform="matrix(.866 .5 0 1 88 182)" fill="#f1dc98" fontSize="16" fontWeight="600">Interface</text>
      </g>
      </g></svg>
  );
}
