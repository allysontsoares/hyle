import type { ReactNode, SVGProps } from "react";

/* Shapes shared by the drawings below, on a 200 by 112 canvas. */

type Shape = SVGProps<SVGRectElement> & { x: number; y: number; w: number; h?: number };

/** A surface: field, card, popup. */
const Box = ({ w, h = 20, ...props }: Shape) => (
  <rect
    width={w}
    height={h}
    rx={4}
    fill="var(--colors-bg-default)"
    stroke="var(--colors-border-default)"
    {...props}
  />
);
/** A line of text. */
const Text = ({ w, h = 5, ...props }: Shape) => (
  <rect width={w} height={h} rx={h / 2} fill="var(--colors-gray-7)" {...props} />
);
/** A line of text that matters more. */
const Strong = (props: Shape) => <Text fill="var(--colors-gray-10)" {...props} />;
/** A quiet filled area. */
const Fill = ({ w, h = 20, ...props }: Shape) => (
  <rect width={w} height={h} rx={3} fill="var(--colors-gray-5)" {...props} />
);
/** The part in the accent color. */
const Accent = ({ w, h = 20, ...props }: Shape) => (
  <rect width={w} height={h} rx={3} fill="var(--colors-accent-default)" {...props} />
);
const Dot = (props: SVGProps<SVGCircleElement>) => (
  <circle fill="var(--colors-gray-7)" {...props} />
);
const Line = (props: SVGProps<SVGPathElement>) => (
  <path
    fill="none"
    stroke="var(--colors-gray-10)"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  />
);
const Check = (props: SVGProps<SVGPathElement>) => (
  <Line d="m0 4 3 3 6-7" stroke="var(--colors-accent-fg)" {...props} />
);
const AccentLine = (props: SVGProps<SVGPathElement>) => (
  <Line stroke="var(--colors-accent-default)" {...props} />
);
const Backdrop = () => <rect width={200} height={112} fill="var(--colors-gray-a4)" />;

const DRAWINGS: Record<string, ReactNode> = {
  "action-bar": (
    <>
      <Text x={40} y={20} w={120} />
      <Text x={40} y={32} w={96} />
      <Text x={40} y={44} w={108} />
      <Box x={34} y={66} w={132} h={26} />
      <Strong x={44} y={76.5} w={30} />
      <Fill x={83} y={72} w={1} h={14} />
      <Text x={93} y={76.5} w={22} />
      <Text x={122} y={76.5} w={18} fill="var(--colors-red-9)" />
      <Line d="m152 76.5 5 5m0-5-5 5" strokeWidth={1.5} />
    </>
  ),
  accordion: (
    <>
      <Strong x={45} y={24} w={50} />
      <Line d="m147 28 4-4 4 4" />
      <Text x={45} y={38} w={95} />
      <Text x={45} y={48} w={70} />
      <Fill x={45} y={63} w={110} h={1} />
      <Strong x={45} y={73} w={62} />
      <Line d="m147 74 4 4 4-4" />
      <Fill x={45} y={88} w={110} h={1} />
    </>
  ),
  alert: (
    <>
      <Box x={35} y={36} w={130} h={40} />
      <Dot cx={52} cy={56} r={6} fill="var(--colors-accent-default)" />
      <Strong x={68} y={47} w={50} />
      <Text x={68} y={60} w={80} />
    </>
  ),
  "angle-slider": (
    <>
      <circle cx={100} cy={56} r={30} fill="none" stroke="var(--colors-gray-5)" strokeWidth={7} />
      <AccentLine d="M100 26a30 30 0 0 1 21.2 8.8" strokeWidth={7} />
      <circle
        cx={121.2}
        cy={34.8}
        r={5.5}
        fill="var(--colors-bg-default)"
        stroke="var(--colors-accent-default)"
        strokeWidth={2}
      />
      <Strong x={90} y={53.5} w={20} />
    </>
  ),
  avatar: (
    <>
      {[70, 100, 130].map((cx, index) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy={56}
            r={18}
            fill={index === 1 ? "var(--colors-accent-default)" : "var(--colors-gray-5)"}
            stroke="var(--colors-bg-subtle)"
            strokeWidth={3}
          />
          <Text
            x={cx - 6}
            y={53.5}
            w={12}
            fill={index === 1 ? "var(--colors-accent-fg)" : "var(--colors-gray-10)"}
          />
        </g>
      ))}
    </>
  ),
  badge: (
    <>
      <Accent x={46} y={47} w={48} h={18} rx={9} />
      <Text x={58} y={53.5} w={24} fill="var(--colors-accent-fg)" />
      <Box x={106} y={47} w={48} h={18} rx={9} />
      <Strong x={118} y={53.5} w={24} />
    </>
  ),
  button: (
    <>
      <Accent x={62} y={43} w={76} h={26} rx={4} />
      <Text x={82} y={53.5} w={36} fill="var(--colors-accent-fg)" />
    </>
  ),
  card: (
    <>
      <Box x={55} y={16} w={90} h={80} />
      <Strong x={66} y={28} w={42} />
      <Text x={66} y={40} w={66} />
      <Text x={66} y={50} w={54} />
      <Accent x={104} y={72} w={30} h={13} />
    </>
  ),
  checkbox: (
    <>
      <Accent x={62} y={34} w={16} h={16} />
      <Check transform="translate(65.5 38.5)" />
      <Strong x={88} y={39.5} w={50} />
      <Box x={62} y={62} w={16} h={16} rx={3} />
      <Strong x={88} y={67.5} w={36} />
    </>
  ),
  clipboard: (
    <>
      <Box x={35} y={44} w={102} h={24} />
      <Text x={45} y={53.5} w={62} />
      <Box x={143} y={44} w={24} h={24} />
      <Line d="M151 60h-1v-9h8v1M153 54h8v8h-8z" strokeWidth={1.5} />
    </>
  ),
  "color-picker": (
    <>
      <Box x={58} y={14} w={84} h={84} />
      <Fill x={66} y={22} w={68} h={34} fill="var(--colors-accent-default)" />
      <circle cx={112} cy={34} r={4} fill="none" stroke="var(--colors-accent-fg)" strokeWidth={2} />
      {["red", "orange", "grass", "blue", "purple"].map((scale, index) => (
        <Dot key={scale} cx={71.5 + index * 14} cy={71} r={5} fill={`var(--colors-${scale}-9)`} />
      ))}
      <Text x={66} y={84} w={40} />
    </>
  ),
  combobox: (
    <>
      <Box x={48} y={16} w={104} h={22} />
      <Strong x={57} y={24.5} w={24} />
      <AccentLine d="M85 21v12" strokeWidth={1.5} />
      <Line d="m138 25 3 3 3-3" />
      <Box x={48} y={44} w={104} h={52} />
      <Fill x={52} y={48} w={96} h={14} />
      <Strong x={58} y={52.5} w={46} />
      <Text x={58} y={67.5} w={58} />
      <Text x={58} y={82} w={38} />
    </>
  ),
  "date-picker": (
    <>
      <Box x={56} y={12} w={88} h={88} />
      <Strong x={64} y={21} w={34} />
      <Line d="m125 20-3 3.5 3 3.500M133 20l3 3.5-3 3.5" strokeWidth={1.5} />
      <Accent x={98.5} y={48} w={13} h={13} />
      {Array.from({ length: 24 }, (_, day) => (
        <Dot
          key={day}
          cx={69 + (day % 6) * 12}
          cy={38.5 + Math.floor(day / 6) * 16}
          r={2.5}
          fill={day === 9 ? "var(--colors-accent-fg)" : "var(--colors-gray-7)"}
        />
      ))}
    </>
  ),
  dialog: (
    <>
      <Backdrop />
      <Box x={48} y={24} w={104} h={64} />
      <Strong x={58} y={35} w={46} />
      <Text x={58} y={47} w={80} />
      <Box x={84} y={66} w={26} h={13} rx={3} />
      <Accent x={115} y={66} w={27} h={13} />
    </>
  ),
  drawer: (
    <>
      <Backdrop />
      <Box x={124} y={-4} w={80} h={120} />
      <Strong x={136} y={18} w={34} />
      <Text x={136} y={32} w={50} />
      <Text x={136} y={42} w={42} />
      <Accent x={160} y={86} w={28} h={13} />
    </>
  ),
  field: (
    <>
      <Strong x={48} y={27} w={34} />
      <Box x={48} y={40} w={104} h={24} />
      <Text x={57} y={49.5} w={50} />
      <Text x={48} y={74} w={76} />
    </>
  ),
  fieldset: (
    <>
      <Strong x={48} y={16} w={50} h={6} />
      <Text x={48} y={33} w={26} />
      <Box x={48} y={43} w={49} h={18} />
      <Text x={103} y={33} w={26} />
      <Box x={103} y={43} w={49} h={18} />
      <Text x={48} y={70} w={34} />
      <Box x={48} y={80} w={104} h={18} />
    </>
  ),
  "file-upload": (
    <>
      <Box x={42} y={22} w={116} h={68} strokeDasharray="4 3" />
      <Line d="M100 54V38m-6 6 6-6 6 6" stroke="var(--colors-accent-default)" />
      <Strong x={76} y={63} w={48} />
      <Text x={84} y={74} w={32} />
    </>
  ),
  input: (
    <>
      <Box x={42} y={44} w={116} h={24} />
      <Text x={52} y={53.5} w={54} />
    </>
  ),
  menu: (
    <>
      <Box x={56} y={14} w={44} h={18} />
      <Strong x={64} y={20.5} w={28} />
      <Box x={56} y={38} w={88} h={60} />
      <Fill x={60} y={42} w={80} h={15} />
      <Strong x={67} y={47} w={40} />
      <Text x={67} y={64} w={50} />
      <Fill x={57} y={76} w={86} h={1} />
      <Text x={67} y={84} w={34} fill="var(--colors-red-9)" />
    </>
  ),
  "number-input": (
    <>
      <Box x={56} y={43} w={88} h={26} />
      <Strong x={66} y={53.5} w={18} />
      <Fill x={124} y={43.5} w={1} h={25} />
      <Fill x={124} y={55.5} w={19.5} h={1} />
      <Line d="m131 51 3-3 3 3M131 61l3 3 3-3" strokeWidth={1.5} />
    </>
  ),
  pagination: (
    <>
      <Line d="m42 51-5 5 5 5M158 51l5 5-5 5" />
      {[54, 78, 102, 126].map((x, index) =>
        index === 1 ? (
          <g key={x}>
            <Accent x={x} y={46} w={20} />
            <Text x={x + 7} y={53.5} w={6} fill="var(--colors-accent-fg)" />
          </g>
        ) : (
          <g key={x}>
            <Box x={x} y={46} w={20} />
            <Strong x={x + 7} y={53.5} w={6} />
          </g>
        ),
      )}
    </>
  ),
  "pin-input": (
    <>
      {[44, 73, 102, 131].map((x, index) => (
        <g key={x}>
          <Box
            x={x}
            y={42}
            w={24}
            h={28}
            stroke={index === 2 ? "var(--colors-accent-default)" : "var(--colors-border-default)"}
            strokeWidth={index === 2 ? 2 : 1}
          />
          {index < 2 ? <Dot cx={x + 12} cy={56} r={3} fill="var(--colors-gray-10)" /> : null}
        </g>
      ))}
    </>
  ),
  popover: (
    <>
      <Box x={78} y={78} w={44} h={18} />
      <Strong x={87} y={84.5} w={26} />
      <Box x={50} y={16} w={100} h={50} />
      <path
        d="m94 66 6 6 6-6"
        fill="var(--colors-bg-default)"
        stroke="var(--colors-border-default)"
      />
      <Strong x={60} y={27} w={40} />
      <Text x={60} y={39} w={76} />
      <Text x={60} y={49} w={56} />
    </>
  ),
  progress: (
    <>
      <Fill x={42} y={52} w={116} h={8} rx={4} />
      <Accent x={42} y={52} w={74} h={8} rx={4} />
    </>
  ),
  "radio-group": (
    <>
      <Dot cx={70} cy={42} r={8} fill="var(--colors-accent-default)" />
      <Dot cx={70} cy={42} r={3} fill="var(--colors-accent-fg)" />
      <Strong x={88} y={39.5} w={48} />
      <Dot
        cx={70}
        cy={70}
        r={8}
        fill="var(--colors-bg-default)"
        stroke="var(--colors-border-default)"
      />
      <Strong x={88} y={67.5} w={36} />
    </>
  ),
  "scroll-area": (
    <>
      <Box x={52} y={18} w={96} h={76} />
      {[30, 42, 54, 66, 78].map((y, index) => (
        <Text key={y} x={62} y={y} w={index % 2 ? 50 : 64} />
      ))}
      <Fill x={139} y={24} w={4} h={64} rx={2} />
      <Strong x={139} y={24} w={4} h={26} rx={2} />
    </>
  ),
  "segment-group": (
    <>
      <Strong x={46} y={49} w={26} />
      <Text x={87} y={49} w={26} />
      <Text x={128} y={49} w={26} />
      <Fill x={40} y={66} w={120} h={1} />
      <Accent x={40} y={65} w={38} h={2} rx={1} />
    </>
  ),
  select: (
    <>
      <Box x={48} y={16} w={104} h={22} />
      <Strong x={57} y={24.5} w={46} />
      <Line d="m138 25 3-3 3 3M138 29l3 3 3-3" strokeWidth={1.5} />
      <Box x={48} y={44} w={104} h={52} />
      <Text x={58} y={53} w={38} />
      <Fill x={52} y={63} w={96} h={14} />
      <Strong x={58} y={67.5} w={46} />
      <AccentLine d="m134 70 3 3 5-6" />
      <Text x={58} y={83} w={54} />
    </>
  ),
  skeleton: (
    <>
      <Dot cx={62} cy={56} r={16} fill="var(--colors-gray-5)" />
      <Fill x={88} y={43} w={70} h={8} />
      <Fill x={88} y={60} w={48} h={8} />
    </>
  ),
  slider: (
    <>
      <Fill x={42} y={53} w={116} h={6} rx={3} />
      <Accent x={42} y={53} w={66} h={6} rx={3} />
      <circle
        cx={108}
        cy={56}
        r={8}
        fill="var(--colors-bg-default)"
        stroke="var(--colors-accent-default)"
        strokeWidth={2}
      />
    </>
  ),
  switch: (
    <>
      <Accent x={76} y={43} w={48} h={26} rx={13} />
      <Dot cx={111} cy={56} r={10} fill="var(--colors-accent-fg)" />
    </>
  ),
  table: (
    <>
      <Box x={40} y={20} w={120} h={72} />
      <Fill x={40.5} y={20.5} w={119} h={18} />
      {[38, 56, 74].map((y) => (
        <Fill key={y} x={40.5} y={y} w={119} h={1} />
      ))}
      {[27, 45, 63, 81].map((y, index) => (
        <g key={y}>
          {index === 0 ? <Strong x={49} y={y} w={24} /> : <Text x={49} y={y} w={34} />}
          {index === 0 ? <Strong x={122} y={y} w={24} /> : <Text x={122} y={y} w={16} />}
        </g>
      ))}
    </>
  ),
  tabs: (
    <>
      <Strong x={48} y={28} w={26} />
      <Text x={88} y={28} w={26} />
      <Text x={128} y={28} w={24} />
      <Fill x={42} y={43} w={116} h={1} />
      <Accent x={42} y={42} w={38} h={2} rx={1} />
      <Text x={48} y={58} w={94} />
      <Text x={48} y={70} w={80} />
      <Text x={48} y={82} w={56} />
    </>
  ),
  "tags-input": (
    <>
      <Box x={34} y={42} w={132} h={28} />
      <Fill x={40} y={48} w={36} h={16} />
      <Strong x={46} y={53.5} w={16} />
      <Line d="m67 54 4 4m0-4-4 4" strokeWidth={1.5} />
      <Fill x={81} y={48} w={36} h={16} />
      <Strong x={87} y={53.5} w={16} />
      <Line d="m108 54 4 4m0-4-4 4" strokeWidth={1.5} />
      <AccentLine d="M124 50v12" strokeWidth={1.5} />
    </>
  ),
  textarea: (
    <>
      <Box x={44} y={24} w={112} h={64} />
      <Text x={54} y={36} w={84} />
      <Text x={54} y={47} w={92} />
      <Text x={54} y={58} w={48} />
      <Line d="m145 84 7-7M150 84l2-2" stroke="var(--colors-gray-7)" strokeWidth={1.5} />
    </>
  ),
  toast: (
    <>
      <Box x={84} y={60} w={104} h={40} />
      <Strong x={95} y={71} w={44} />
      <Text x={95} y={83} w={66} />
      <Line d="m173 69 5 5m0-5-5 5" strokeWidth={1.5} />
      <Box x={90} y={52} w={92} h={8} opacity={0.6} rx={3} />
    </>
  ),
  tooltip: (
    <>
      <rect x={68} y={28} width={64} height={22} rx={4} fill="var(--colors-gray-12)" />
      <path d="m95 50 5 5 5-5z" fill="var(--colors-gray-12)" />
      <Text x={78} y={36.5} w={44} fill="var(--colors-gray-1)" />
      <Box x={76} y={62} w={48} h={22} />
      <Strong x={86} y={70.5} w={28} />
    </>
  ),
  "tree-view": (
    <>
      <Line d="m58 28 4 4 4-4" />
      <Strong x={74} y={27.5} w={34} />
      <Fill x={62} y={40} w={1} h={46} />
      <Line d="m76 45 4 4-4 4" />
      <Strong x={90} y={46.5} w={44} />
      <Text x={90} y={62.5} w={36} />
      <Text x={90} y={78.5} w={50} />
    </>
  ),
};

/** A small drawing of a component, in the current theme's colors. */
export function Thumbnail({ name }: { name: string }) {
  const drawing = DRAWINGS[name];
  if (!drawing) throw new Error(`No drawing for ${name}`);
  return (
    <svg viewBox="0 0 200 112" aria-hidden="true" className="block w-full">
      {drawing}
    </svg>
  );
}
