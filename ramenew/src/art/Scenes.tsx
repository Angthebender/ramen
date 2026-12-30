import { line, oval, shape, wave } from "./ink";

// The person on the home page: hair up, eyes closed, mid-slurp.
export const Slurper = ({ className }: { className?: string }) => (
  <svg className={`ink big ${className || ""}`} viewBox="0 0 360 350" role="img" aria-label="Drawing of someone happily slurping noodles from a big bowl">
    <g className="steam">
      <path className="l" d={wave(62, 200, 58, 150, 2, 6, 3)} />
      <path className="l" style={{ animationDelay: ".6s" }} d={wave(306, 192, 312, 146, 2, 6, 4)} />
    </g>
    <path className="p" d={shape([[104, 250], [112, 214], [146, 198], [214, 198], [250, 214], [258, 250]], 4, 1)} />
    <path className="k" d={oval(182, 26, 25, 20, 2, 1.2)} />
    <path className="k" d={shape([[104, 128], [98, 84], [122, 46], [180, 32], [238, 46], [264, 86], [257, 130], [240, 160], [124, 160]], 6, 1.2)} />
    <path className="p" d={shape([[114, 116], [122, 84], [146, 88], [172, 74], [204, 86], [232, 78], [248, 114], [240, 156], [212, 184], [180, 190], [148, 184], [122, 156]], 8, 0.9)} />
    <path className="p" d={oval(109, 126, 9, 13, 3, 0.6)} />
    <path className="p" d={oval(252, 126, 9, 13, 4, 0.6)} />
    <path className="l" d={line([[136, 120], [147, 128], [160, 121]], 1, 0.5)} />
    <path className="l" d={line([[202, 121], [214, 128], [226, 119]], 2, 0.5)} />
    <path className="l" d={line([[134, 103], [146, 98], [156, 101]], 1, 0.5)} />
    <path className="l" d={line([[205, 101], [216, 97], [227, 102]], 2, 0.5)} />
    <circle className="blush" cx="136" cy="143" r="10" />
    <circle className="blush" cx="226" cy="143" r="10" />
    <path className="l" d={line([[180, 128], [175, 138], [182, 141]], 2, 0.4)} />
    <path className="p" d={oval(181, 160, 11, 8, 2, 0.4)} />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} className="l" d={wave(174 + i * 4.6, 162, 158 + i * 14, 262, 4, 3.5, i + 2)} />
    ))}
    <path className="p" d={shape([[232, 222], [262, 226], [286, 236], [276, 208], [306, 196], [330, 246], [334, 276], [300, 290], [240, 276]], 3, 0.8)} />
    <path className="l" d={line([[277, 214], [292, 206], [309, 204]], 4, 0.4)} />
    <path className="p" d={oval(180, 250, 124, 32, 3, 1)} />
    <path className="p thin" d={oval(180, 252, 111, 24, 4, 1)} />
    {[0, 1, 2].map((i) => (
      <path key={i} className="l" d={wave(112 + i * 6, 250 + i * 6, 244 - i * 6, 251 + i * 6, 6, 3, i + 9)} />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <path key={i} className="l" d={wave(174 + i * 4.6, 164, 158 + i * 14, 254, 4, 3.5, i + 2)} />
    ))}
    <path className="p" d={oval(104, 250, 18, 11, 5, 0.6)} />
    <path className="r" d={oval(105, 250, 8, 5.5, 5, 0.4)} />
    <path className="k" d="M238 254L244 206L272 210L264 258Z" />
    <path className="p" d="M56 252C60 270 114 284 180 284C246 284 300 270 304 252C304 294 268 330 226 340L134 340C92 330 56 294 56 252Z" />
    <path className="red thick" d={line([[74, 292], [120, 307], [180, 312], [240, 307], [286, 292]], 3, 1)} />
    <path className="l thick" d="M150 216L318 176M152 226L320 190" />
    <path className="p" d={shape([[272, 178], [286, 166], [304, 168], [316, 182], [312, 202], [296, 210], [278, 202]], 3, 0.8)} />
    <path className="t" d={line([[284, 181], [294, 184], [302, 182]], 1, 0.4)} />
    <path className="t" d={line([[284, 191], [294, 194], [301, 192]], 2, 0.4)} />
  </svg>
);

// A pot that is still asleep. Used while the search server wakes up.
export const SleepyPot = ({ className }: { className?: string }) => (
  <svg className={`ink ${className || ""}`} viewBox="0 0 200 170" aria-hidden="true">
    <path className="p" d={shape([[40, 74], [44, 134], [62, 150], [138, 150], [156, 134], [160, 74]], 3, 1)} />
    <path className="p" d={oval(100, 72, 64, 15, 3, 0.8)} />
    <path className="p" d={oval(100, 54, 9, 7, 2, 0.5)} />
    <path className="l" d={line([[38, 90], [20, 90], [20, 106], [40, 108]], 2, 0.6)} />
    <path className="l" d={line([[162, 90], [180, 90], [180, 106], [160, 108]], 3, 0.6)} />
    <path className="l" d={line([[70, 112], [79, 118], [88, 112]], 1, 0.4)} />
    <path className="l" d={line([[112, 112], [121, 118], [130, 112]], 2, 0.4)} />
    <circle className="blush" cx="68" cy="126" r="7" />
    <circle className="blush" cx="132" cy="126" r="7" />
    <path className="l" d={oval(100, 126, 4, 3, 2, 0.3)} />
    <g className="steam">
      <path className="l" d="M128 40h12l-12 13h12" />
      <path className="l" style={{ animationDelay: ".6s" }} d="M150 16h15l-15 16h15" />
    </g>
  </svg>
);

type IconKind = "search" | "clock" | "left" | "right" | "leaf" | "chili" | "close" | "list" | "check";
export const Icon = ({ kind, className }: { kind: IconKind; className?: string }) => (
  <svg className={`icon ${className || ""}`} viewBox="0 0 24 24" aria-hidden="true">
    {kind === "search" && <path d="M10.500 3.500C6 3.300 3.400 6.600 3.600 10.600C3.800 14.600 7 17 10.700 16.800C14.700 16.500 17 13.500 16.800 10C16.600 6.300 14 3.700 10.300 3.600M15.500 15.500L21 21.200" />}
    {kind === "clock" && <path d="M12.200 3C7 2.900 3.200 6.800 3.200 12C3.200 17.300 7 21 12.200 20.900C17.300 20.800 21 17 20.800 11.800C20.600 6.700 17 3.100 12 3.100M12 7.500L12.200 12.500L15.600 14.300" />}
    {kind === "left" && <path d="M20 12.200C15 11.700 9 11.900 4.200 12M10.500 5.500C8 7.800 6 10 4 12C6.200 14.200 8 16.300 10.400 18.600" />}
    {kind === "right" && <path d="M4 12.200C9 11.700 15 11.900 19.800 12M13.500 5.500C16 7.800 18 10 20 12C17.800 14.200 16 16.300 13.600 18.600" />}
    {kind === "leaf" && <path d="M4 20C6 14 10 10.500 15 8.500M6.200 16.200C3.600 9 10 3.600 20.300 4C20.800 13.500 15.500 19.500 6.200 16.200Z" />}
    {kind === "chili" && <path className="fillred" d="M4 18.500C9 18.300 13.500 14.500 15 8.500C17.500 7 20 8.500 19.300 11.300C17.800 17.500 11 21.500 4 18.500ZM17.200 7.800C17 5.800 18 4.200 20 3.600" />}
    {kind === "close" && <path d="M5 5.200C9.500 10 14.500 14.500 19.200 19M19 5C14.500 9.500 9.500 14.500 5 19.200" />}
    {kind === "list" && <path d="M8.500 6C12 5.700 16 6 20 5.900M8.500 12C12 12.200 16 11.900 20 12M8.500 18.100C12 17.900 16 18.200 20 18M4 6h.2M4 12h.2M4 18h.2" />}
    {kind === "check" && <path d="M4 12.500C6.500 14.500 8 16.500 9.600 19C12.500 13 16 8.500 20.500 4.500" />}
  </svg>
);
