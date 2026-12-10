/**
 * The rotation shown as a strip of film: one frame per month, each frame
 * holding the one paid service that month. Sprocket holes run along the
 * top and bottom edge. The strip rolls slowly sideways; the frames are
 * drawn twice so the loop is seamless. Reduced motion stops the roll.
 *
 * Service tiles use each service's own colour with its name set in type.
 * They stand in for real logos until permission to use those is sorted.
 */

type Frame = { month: string; service: string; colour: string; ink: string };

const FRAMES: Frame[] = [
  { month: "Jan", service: "Netflix", colour: "#E50914", ink: "#FFFFFF" },
  { month: "Feb", service: "Binge", colour: "#FFE500", ink: "#0A0B0D" },
  { month: "Mar", service: "Stan", colour: "#04BEFE", ink: "#0A0B0D" },
  { month: "Apr", service: "Disney+", colour: "#113CCF", ink: "#FFFFFF" },
  { month: "May", service: "Prime Video", colour: "#00A8E1", ink: "#0A0B0D" },
  { month: "Jun", service: "Apple TV+", colour: "#000000", ink: "#FFFFFF" },
  { month: "Jul", service: "Paramount+", colour: "#0064FF", ink: "#FFFFFF" },
  { month: "Aug", service: "HBO Max", colour: "#8C3AF7", ink: "#FFFFFF" },
  { month: "Sep", service: "Netflix", colour: "#E50914", ink: "#FFFFFF" },
  { month: "Oct", service: "Binge", colour: "#FFE500", ink: "#0A0B0D" },
  { month: "Nov", service: "Stan", colour: "#04BEFE", ink: "#0A0B0D" },
  { month: "Dec", service: "Disney+", colour: "#113CCF", ink: "#FFFFFF" },
];

function Sprockets() {
  return <div className="sprockets h-4 w-full shrink-0" aria-hidden />;
}

function Frames({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 gap-3 pr-3" aria-hidden={hidden || undefined}>
      {FRAMES.map((f, i) => (
        <li
          key={`${f.month}-${i}`}
          className={`flex w-32 shrink-0 flex-col gap-2 rounded-sm border bg-standby p-2 sm:w-36 ${
            i === 0 ? "border-signal" : "border-line"
          }`}
        >
          <span
            className={`data text-xs ${i === 0 ? "text-signal" : "text-static"}`}
          >
            {f.month}
          </span>
          <span
            className="flex h-16 items-center justify-center rounded-sm px-2 text-center font-display text-sm font-extrabold tracking-tight ring-1 ring-static/30"
            style={{ backgroundColor: f.colour, color: f.ink }}
          >
            {f.service}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function FilmStrip() {
  return (
    <figure className="w-full">
      <div className="film overflow-hidden rounded-md border border-line bg-ground py-2">
        <Sprockets />
        <div className="py-2">
          <div className="roll flex w-max">
            <Frames />
            <Frames hidden />
          </div>
        </div>
        <Sprockets />
      </div>
      <figcaption className="sr-only">
        An example year: Netflix in January, Binge in February, Stan in
        March, Disney+ in April, and so on, one paid service each month.
      </figcaption>
    </figure>
  );
}
