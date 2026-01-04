// Standard SVGs modified for React. Source: Wikimedia Commons / Cburnett (GFDL/GPL)
// Simplified for code embedding.

export const ChessPieces = {
  w: {
    p: (props: any) => (
      <svg
        viewBox="0 0 45 45"
        {...props}
        className="w-full h-full drop-shadow-lg"
      >
        <path
          d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"
          stroke="#000"
          strokeWidth="1.5"
          fill="#fff"
        />
      </svg>
    ),
    n: (props: any) => (
      <svg
        viewBox="0 0 45 45"
        {...props}
        className="w-full h-full drop-shadow-lg"
      >
        <path
          d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"
          stroke="#000"
          strokeWidth="1.5"
          fill="#fff"
        />
        <path
          d="M24 18c.38 2.32-2.41 5.11-4.5 6-1.54.66-2.43 2.62-1.5 5.5"
          stroke="#000"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    ), // Simplified Knight
    b: (props: any) => (
      <svg
        viewBox="0 0 45 45"
        {...props}
        className="w-full h-full drop-shadow-lg"
      >
        <g
          fill="#fff"
          fillRule="evenodd"
          stroke="#000"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <g fill="#fff" stroke="#000" strokeLinecap="butt">
            <path d="M9 36c3.39-.97 9.11-1.45 13.5-1.45 4.39 0 10.11.48 13.5 1.45 0 0 .65.65.65 2.1 0 1.45-.65 2.9-.65 2.9H9s-.65-1.45-.65-2.9c0-1.45.65-2.1.65-2.1z" />
            <path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z" />
            <path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z" />
          </g>
          <path
            d="M17.5 26h10M15 30h15M22.5 15.5v5M20 18h5"
            strokeLinejoin="miter"
          />
        </g>
      </svg>
    ),
    r: (props: any) => (
      <svg
        viewBox="0 0 45 45"
        {...props}
        className="w-full h-full drop-shadow-lg"
      >
        <g
          fill="#fff"
          fillRule="evenodd"
          stroke="#000"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"
            strokeLinecap="butt"
          />
          <path d="M34 14l-3 3H14l-3-3" />
          <path
            d="M31 17v12.5c1.71 2.89 2.5 5.45 2.5 6.5h-5c-1.5-5.5-3.5-7.5-6-7.5-2.5 0-4.5 2-6 7.5H9c0-1.05.79-3.61 2.5-6.5V17"
            strokeLinecap="butt"
          />
        </g>
      </svg>
    ),
    q: (props: any) => (
      <svg
        viewBox="0 0 45 45"
        {...props}
        className="w-full h-full drop-shadow-lg"
      >
        <g
          fill="#fff"
          fillRule="evenodd"
          stroke="#000"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM24.5 7.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM10.5 20.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM38.5 20.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0z" />
          <path
            d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-13.5V25l-7-11z"
            strokeLinecap="butt"
          />
          <path
            d="M9 26c0 2 1.5 2 2.5 4 1 2.5 1 4.5 1 4.5h20s0-2 1-4.5c1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"
            strokeLinecap="butt"
          />
          <path
            d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0"
            fill="none"
          />
          <path
            d="M9 39h27v-3H9v3zM11 36v-3h23v3H11z"
            width="22"
            height="3"
            strokeLinecap="butt"
          />
        </g>
      </svg>
    ),
    k: (props: any) => (
      <svg
        viewBox="0 0 45 45"
        {...props}
        className="w-full h-full drop-shadow-lg"
      >
        <g
          fill="#fff"
          fillRule="evenodd"
          stroke="#000"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22.5 11.63V6M20 8h5" strokeLinejoin="miter" />
          <path
            d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"
            fill="#fff"
            strokeLinecap="butt"
          />
          <path
            d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-1-5 2-8 2s-4-4-8-4-4 4-8 4-5-3-8-2c-3 6 6 10.5 6 10.5v7z"
            fill="#fff"
            strokeLinecap="butt"
          />
          <path
            d="M11.5 30c5.5-3 15.5-3 21 0M11.5 33.5c5.5-3 15.5-3 21 0M11.5 37c5.5-3 15.5-3 21 0"
            fill="none"
          />
        </g>
      </svg>
    ),
  },
  b: {
    p: (props: any) => (
      <svg
        viewBox="0 0 45 45"
        {...props}
        className="w-full h-full drop-shadow-lg"
      >
        <path
          d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"
          stroke="#000"
          strokeWidth="1.5"
          fill="#111"
        />
      </svg>
    ),
    n: (props: any) => (
      <svg
        viewBox="0 0 45 45"
        {...props}
        className="w-full h-full drop-shadow-lg"
      >
        <path
          d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"
          stroke="#000"
          strokeWidth="1.5"
          fill="#111"
        />
        <path
          d="M24 18c.38 2.32-2.41 5.11-4.5 6-1.54.66-2.43 2.62-1.5 5.5"
          strokeWidth="1.5"
          fill="none"
          stroke="#fff"
        />
      </svg>
    ),
    b: (props: any) => (
      <svg
        viewBox="0 0 45 45"
        {...props}
        className="w-full h-full drop-shadow-lg"
      >
        <g
          fill="#111"
          fillRule="evenodd"
          stroke="#000"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <g fill="#111" stroke="#000" strokeLinecap="butt">
            <path d="M9 36c3.39-.97 9.11-1.45 13.5-1.45 4.39 0 10.11.48 13.5 1.45 0 0 .65.65.65 2.1 0 1.45-.65 2.9-.65 2.9H9s-.65-1.45-.65-2.9c0-1.45.65-2.1.65-2.1z" />
            <path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z" />
            <path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z" />
          </g>
          <path
            d="M17.5 26h10M15 30h15M22.5 15.5v5M20 18h5"
            strokeLinejoin="miter"
            stroke="#fff"
          />
        </g>
      </svg>
    ),
    r: (props: any) => (
      <svg
        viewBox="0 0 45 45"
        {...props}
        className="w-full h-full drop-shadow-lg"
      >
        <g
          fill="#111"
          fillRule="evenodd"
          stroke="#000"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"
            strokeLinecap="butt"
          />
          <path d="M34 14l-3 3H14l-3-3" />
          <path
            d="M31 17v12.5c1.71 2.89 2.5 5.45 2.5 6.5h-5c-1.5-5.5-3.5-7.5-6-7.5-2.5 0-4.5 2-6 7.5H9c0-1.05.79-3.61 2.5-6.5V17"
            strokeLinecap="butt"
          />
        </g>
      </svg>
    ),
    q: (props: any) => (
      <svg
        viewBox="0 0 45 45"
        {...props}
        className="w-full h-full drop-shadow-lg"
      >
        <g
          fill="#111"
          fillRule="evenodd"
          stroke="#000"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <g stroke="#000" strokeWidth="1.5" strokeLinecap="butt">
            <path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-13.5V25l-7-11z" />
            <path d="M9 26c0 2 1.5 2 2.5 4 1 2.5 1 4.5 1 4.5h20s0-2 1-4.5c1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" />
          </g>
          <g
            fill="#111"
            stroke="#000"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM24.5 7.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM10.5 20.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM38.5 20.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0z" />
            <path
              d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0"
              fill="none"
              stroke="#fff"
            />
            <path
              d="M9 39h27v-3H9v3zM11 36v-3h23v3H11z"
              width="22"
              height="3"
              strokeLinecap="butt"
            />
          </g>
        </g>
      </svg>
    ),
    k: (props: any) => (
      <svg
        viewBox="0 0 45 45"
        {...props}
        className="w-full h-full drop-shadow-lg"
      >
        <g
          fill="#111"
          fillRule="evenodd"
          stroke="#000"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22.5 11.63V6M20 8h5" strokeLinejoin="miter" stroke="#fff" />
          <path
            d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"
            fill="#111"
            strokeLinecap="butt"
          />
          <path
            d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-1-5 2-8 2s-4-4-8-4-4 4-8 4-5-3-8-2c-3 6 6 10.5 6 10.5v7z"
            fill="#111"
            strokeLinecap="butt"
          />
          <path
            d="M11.5 30c5.5-3 15.5-3 21 0M11.5 33.5c5.5-3 15.5-3 21 0M11.5 37c5.5-3 15.5-3 21 0"
            fill="none"
            stroke="#fff"
          />
        </g>
      </svg>
    ),
  },
};
