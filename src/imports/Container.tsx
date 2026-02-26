import imgCarRent from "figma:asset/9dc2741c80442a9c10210d581cef155e54689565.png";

function CarRent() {
  return (
    <div className="h-[56px] relative shrink-0 w-[247px]" data-name="Car Rent">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgCarRent} />
      </div>
    </div>
  );
}

function Link() {
  return (
    <a className="content-stretch cursor-pointer flex items-start p-0 relative shrink-0" data-name="Link" href="https://www.rentautopark.md/">
      <CarRent />
    </a>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Container">
      <Link />
    </div>
  );
}