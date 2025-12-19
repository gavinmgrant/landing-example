function Icon() {
  return (
    <svg
      preserveAspectRatio="xMidYMid meet"
      data-bbox="20 20 159.999 160"
      viewBox="20 20 159.999 160"
      height="200"
      width="200"
      xmlns="http://www.w3.org/2000/svg"
      data-type="color"
      role="img"
      aria-label="Homepage"
    >
      <defs>
        <style>
          {`#comp-lw3c3n7z_r_comp-lw3c38vb svg [data-color="1"] {fill: #000000;}`}
        </style>
      </defs>
      <g>
        <path
          fill="currentColor"
          d="m119.672 114.688-8.31-6.355V180l8.745-3.091c4.068-1.44 6.802-5.187 6.801-9.342l-.272-39.153c-.037-5.367-2.575-10.37-6.965-13.727Z"
          data-color="1"
        />
        <path
          fill="currentColor"
          d="M40.253 155.067c1.85 1.464 4.135 2.236 6.448 2.281a10.83 10.83 0 0 0 5.431-1.329L87.53 136.22c4.853-2.718 8.125-7.317 8.976-12.623l1.613-10.044-65.04 35.833 7.176 5.681Z"
          data-color="1"
        />
        <path
          fill="currentColor"
          d="M69.695 110.126a19.423 19.423 0 0 0 7.138-1.214l9.924-3.689-65.044-35.835-1.566 8.772c-.731 4.081 1.304 8.214 5.075 10.293l35.669 19.351a19.236 19.236 0 0 0 8.804 2.322Z"
          data-color="1"
        />
        <path
          fill="currentColor"
          d="m80.328 85.31 8.31 6.355V20l-8.745 3.09c-4.068 1.439-6.802 5.187-6.801 9.341l.272 39.151c.037 5.367 2.575 10.371 6.965 13.728Z"
          data-color="1"
        />
        <path
          fill="currentColor"
          d="M159.749 44.928h-.002c-3.34-2.644-8.106-3.03-11.879-.951l-35.398 19.8c-4.853 2.715-8.124 7.314-8.976 12.62l-1.613 10.046 65.043-35.834-7.176-5.681Z"
          data-color="1"
        />
        <path
          fill="currentColor"
          d="m174.789 111.553-35.682-19.359a19.309 19.309 0 0 0-15.942-1.108l-9.924 3.689 65.044 35.836 1.567-8.773c.729-4.081-1.305-8.214-5.064-10.285Z"
          data-color="1"
        />
      </g>
    </svg>
  );
}

export default function Logo() {
  return (
    <div className="flex items-center gap-2 px-1">
      <div className="flex size-6 items-center justify-center">
        <Icon />
      </div>
      <p className="text-base font-medium uppercase">BGS</p>
    </div>
  );
}
