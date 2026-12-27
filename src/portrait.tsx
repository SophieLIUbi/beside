type FaceProps = { id: string; size?: number };

export function Portrait({ id, size = 64 }: FaceProps) {
  const clipId = `portrait-clip-${id}`;
  return (
    <svg
      className={`portrait portrait-${id}`}
      width={size}
      height={size}
      viewBox="0 0 80 80"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="40" cy="40" r="40" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {id === "eli" && <Eli />}
        {id === "helen" && <Helen />}
        {id === "sam" && <Sam />}
        {id === "mochi" && <Mochi />}
        {id === "reed" && <Reed />}
        {id !== "eli" && id !== "helen" && id !== "sam" && id !== "mochi" && id !== "reed" && <Maya />}
      </g>
    </svg>
  );
}

function Maya() {
  return (
    <>
      <circle cx="40" cy="40" r="40" fill="#c46a4a" />
      <path
        d="M17 50c1-18 11-30 23-30s22 12 23 30c0 12-5 22-12 26H29c-7-4-12-14-12-26z"
        fill="#3a241c"
      />
      <circle cx="40" cy="48" r="20" fill="#f4d0c0" />
      <path
        d="M20 44c2-14 10-22 20-22s18 8 20 22c-6-8-12-11-20-11s-14 3-20 11z"
        fill="#3a241c"
      />
      <circle cx="33" cy="50" r="1.7" fill="#2a211c" />
      <circle cx="48" cy="50" r="1.7" fill="#2a211c" />
      <path
        d="M34 58c2.4 2.4 9 2.4 12 0"
        fill="none"
        stroke="#a85a4a"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="27" cy="55" r="2.2" fill="#e7a090" opacity="0.7" />
      <circle cx="54" cy="55" r="2.2" fill="#e7a090" opacity="0.7" />
    </>
  );
}

function Eli() {
  return (
    <>
      <circle cx="40" cy="40" r="40" fill="#3f5c4e" />
      <circle cx="40" cy="48" r="20" fill="#e7c6aa" />
      <path
        d="M20 44c2-14 10-22 20-22s18 8 20 22c-6-8-12-11-20-11s-14 3-20 11z"
        fill="#241c16"
      />
      <path d="M30 46h6" stroke="#241c16" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M45 46h6" stroke="#241c16" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="33" cy="50" r="1.5" fill="#241c16" />
      <circle cx="48" cy="50" r="1.5" fill="#241c16" />
      <path
        d="M35 58c2 1.6 8 1.6 10 0"
        fill="none"
        stroke="#8d5a42"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M24 70h32v10H24z" fill="#1e2c26" />
      <path d="M36 64h8v8h-8z" fill="#e7c6aa" />
    </>
  );
}

function Helen() {
  return (
    <>
      <circle cx="40" cy="40" r="40" fill="#4d6d82" />
      <circle cx="40" cy="50" r="19" fill="#f0d2bc" />
      <path
        d="M22 42c2-8 8-16 18-18 10 2 16 10 18 18-6-2-10 2-18 2s-12-4-18-2z"
        fill="#6d5346"
      />
      <circle cx="40" cy="22" r="8" fill="#6d5346" />
      <path d="M30 24c2-8 6-12 10-12s8 4 10 12" fill="none" stroke="#6d5346" strokeWidth="4" />
      <circle cx="32.5" cy="50" r="5.5" fill="none" stroke="#24323c" strokeWidth="1.3" />
      <circle cx="47.5" cy="50" r="5.5" fill="none" stroke="#24323c" strokeWidth="1.3" />
      <path d="M38 50h4" stroke="#24323c" strokeWidth="1.3" />
      <circle cx="32.5" cy="50" r="1.3" fill="#24323c" />
      <circle cx="47.5" cy="50" r="1.3" fill="#24323c" />
      <path
        d="M35 60c2 2 8 2 10 0"
        fill="none"
        stroke="#a06a58"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="58" cy="54" r="1.6" fill="#f4efe6" />
    </>
  );
}

function Sam() {
  return (
    <>
      <circle cx="40" cy="40" r="40" fill="#7a4e6a" />
      <circle cx="40" cy="50" r="19" fill="#f0cbb8" />
      <circle cx="24" cy="36" r="8" fill="#2c221c" />
      <circle cx="34" cy="28" r="9" fill="#2c221c" />
      <circle cx="46" cy="27" r="9" fill="#2c221c" />
      <circle cx="57" cy="35" r="8" fill="#2c221c" />
      <path d="M20 46c4-8 12-12 20-12s16 4 20 12c-6 2-12 1-20 1s-14 1-20-1z" fill="#2c221c" />
      <path d="M31 49c1.2 1.2 2 1.2 3.2 0" fill="none" stroke="#2c221c" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M46 49c1.2 1.2 2 1.2 3.2 0" fill="none" stroke="#2c221c" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M34 58c2.2 3 9.5 3 12 0"
        fill="none"
        stroke="#9a5b58"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="26" cy="56" r="2" fill="#e7a090" opacity="0.75" />
      <circle cx="54" cy="56" r="2" fill="#e7a090" opacity="0.75" />
    </>
  );
}

function Mochi() {
  return (
    <>
      <circle cx="40" cy="40" r="40" fill="#c47a3a" />
      <path d="M16 40c2-18 11-28 20-24 3 7 2 15-1 20-7 2-13 3-19 4z" fill="#d4924a" />
      <path d="M64 40c-2-18-11-28-20-24-3 7-2 15 1 20 7 2 13 3 19 4z" fill="#d4924a" />
      <path d="M21 37c4-6 9-8 12-5-2 6-6 10-12 11z" fill="#f0d2b0" />
      <path d="M59 37c-4-6-9-8-12-5 2 6 6 10 12 11z" fill="#f0d2b0" />
      <ellipse cx="40" cy="49" rx="22" ry="19" fill="#e8b989" />
      <ellipse cx="40" cy="54" rx="12" ry="9" fill="#f3d7b8" />
      <ellipse cx="32.5" cy="49" rx="2.3" ry="2.7" fill="#2a211c" />
      <ellipse cx="47.5" cy="49" rx="2.3" ry="2.7" fill="#2a211c" />
      <path d="M38 54.5h4l-2 3.1z" fill="#c46a4a" />
      <path
        d="M26 53c5.2 1.3 8.4 1.3 10.5 0M43.5 53c5.2 1.3 8.4 1.3 10.5 0"
        fill="none"
        stroke="#8a5a38"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M35 60c2.2 2.1 7.8 2.1 10 0"
        fill="none"
        stroke="#8a5a38"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </>
  );
}

function Reed() {
  return (
    <>
      <circle cx="40" cy="40" r="40" fill="#4a5560" />
      <circle cx="40" cy="48" r="20" fill="#d7c4b0" />
      <path
        d="M20 44c2-14 10-22 20-22s18 8 20 22c-6-8-12-11-20-11s-14 3-20 11z"
        fill="#2a3036"
      />
      <path d="M30 46h6" stroke="#1c2228" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M45 46h6" stroke="#1c2228" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="33" cy="50" r="1.5" fill="#1c2228" />
      <circle cx="48" cy="50" r="1.5" fill="#1c2228" />
      <path
        d="M35 58c2 1.4 8 1.4 10 0"
        fill="none"
        stroke="#8d6a52"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M24 70h32v10H24z" fill="#2f3840" />
      <path d="M36 64h8v8h-8z" fill="#d7c4b0" />
    </>
  );
}
