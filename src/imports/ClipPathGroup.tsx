import svgPaths from "./svg-6607pul8vv";
import { imgGroup } from "./svg-rrepe";

function Group() {
  return (
    <div className="absolute inset-[0_-0.04%_-0.09%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px] mask-size-[233.1px_233.1px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 233.2 233.3">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.p1497f380} fill="var(--fill-0, #D1A45A)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p1b744900} fill="var(--fill-0, #D1A45A)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[0_-0.04%_-0.09%_0]" data-name="Group">
      <Group />
    </div>
  );
}

export default function ClipPathGroup() {
  return (
    <div className="relative size-full" data-name="Clip path group">
      <Group1 />
    </div>
  );
}