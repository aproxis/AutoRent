import svgPaths from "./svg-u7aq308iu8";
import imgContainer from "figma:asset/54736722bb3485f6a98b0a84d09163009e297489.png";
import imgPhoto from "figma:asset/e4db62512f6fedf6dd4340202765333d250c93a1.png";
import imgImageDesktopPhotoMdznS65ZnfuxYmWnRz7MYzPa11GPng from "figma:asset/77d50c76644b6ce39edb2ca8e7b80e41fe92ea84.png";
import imgImageDesktopPhotoNvWVsLsqJwC03XJqSEewIldmRjoPng from "figma:asset/6f6099b0aa47541123932b0f27caecc6601562d6.png";
import imgImageDesktopPhotoDBVmu4IsWEgATqzG9NpkmfHwkU8Png from "figma:asset/3d5acb84781e8b309ee351c81a1ee30dd2488191.png";
import imgPhoto1 from "figma:asset/32271b1393a715c681633f14bb02580033f606bf.png";
import imgPhoto2 from "figma:asset/047f7ee8e422a87a7dc7712275913670a63a8b12.png";
import imgPhoto3 from "figma:asset/ff271590f92a4f801bea228528e7ddb296912bf6.png";
import imgSideViewOfBlackCarWithBlackBackground from "figma:asset/62a0477a84232b44968865fdc1d138562db37b12.png";
import { imgGroup, imgBottom } from "./svg-zedp6";

function Component() {
  return (
    <div className="content-stretch flex items-start px-0 py-[0.5px] relative shrink-0" data-name="Component 1">
      <a className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[0px] text-nowrap text-white" href="https://drivoxe.framer.website/">
        <p className="cursor-pointer leading-[24px] text-[20px]">HOME</p>
      </a>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <Component />
    </div>
  );
}

function HomeAboutUs() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Home/About us">
      <Heading3 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[20px] text-nowrap text-white">
        <p className="leading-[24px]">/</p>
      </div>
    </div>
  );
}

function HomeAboutUs1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Home/About us">
      <Heading4 />
    </div>
  );
}

function Component5() {
  return (
    <div className="content-stretch flex items-start px-0 py-[0.5px] relative shrink-0" data-name="Component 1">
      <a className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[0px] text-nowrap text-white" href="https://drivoxe.framer.website/">
        <p className="cursor-pointer leading-[24px] text-[20px]">CARS</p>
      </a>
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <Component5 />
    </div>
  );
}

function HomeAboutUs2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Home/About us">
      <Heading5 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[20px] text-nowrap text-white">
        <p className="leading-[24px]">CARS DETAIL</p>
      </div>
    </div>
  );
}

function HomeAboutUs3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Home/About us">
      <Heading6 />
    </div>
  );
}

function Breadcrumb() {
  return (
    <div className="content-stretch flex gap-[10px] h-[24px] items-center overflow-clip pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Breadcrumb">
      <HomeAboutUs />
      <HomeAboutUs1 />
      <HomeAboutUs2 />
      <HomeAboutUs1 />
      <HomeAboutUs3 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[56px] text-white w-full">
        <p className="leading-[56px]">Car Details</p>
      </div>
    </div>
  );
}

function CarDetails() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Car Details">
      <Heading />
    </div>
  );
}

function Title() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full" data-name="Title">
      <div className="flex flex-col items-end justify-end max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-end justify-end max-w-[inherit] pb-[50px] pt-0 px-[50px] relative w-full">
          <Breadcrumb />
          <CarDetails />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col h-[318px] items-center justify-end relative shrink-0 w-[1440px]" data-name="Container">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-0.16%] max-w-none top-0 w-[100.32%]" src={imgContainer} />
      </div>
      <Title />
    </div>
  );
}

function HeaderHeader() {
  return (
    <div className="absolute content-stretch flex items-start justify-center left-0 overflow-clip pb-0 pt-[90px] px-0 right-0 top-0" data-name="Header - Header">
      <Container />
    </div>
  );
}

function Photo() {
  return (
    <div className="h-full relative shrink-0 w-[678.95px]" data-name="Photo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[100.28%] left-0 max-w-none top-[-0.14%] w-full" src={imgPhoto} />
      </div>
    </div>
  );
}

function ImageDesktop() {
  return (
    <div className="content-stretch flex h-[480px] items-center justify-center overflow-clip relative shrink-0 w-full" data-name="Image - Desktop">
      <Photo />
    </div>
  );
}

function ImageDesktopPhotoMdznS65ZnfuxYmWnRz7MYzPa11GPng() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Image - Desktop → Photo → MdznS65ZnfuxYMWnRZ7mYzPA11g.png">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[103.16%] left-0 max-w-none top-[-1.58%] w-full" src={imgImageDesktopPhotoMdznS65ZnfuxYmWnRz7MYzPa11GPng} />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col h-[200px] items-start justify-center relative shrink-0 w-[206.31px]" data-name="Container">
      <ImageDesktopPhotoMdznS65ZnfuxYmWnRz7MYzPa11GPng />
    </div>
  );
}

function ImageDesktopPhotoNvWVsLsqJwC03XJqSEewIldmRjoPng() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Image - Desktop → Photo → nvWVsLsqJwC03xJqSEewIldmRjo.png">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[103.16%] left-0 max-w-none top-[-1.58%] w-full" src={imgImageDesktopPhotoNvWVsLsqJwC03XJqSEewIldmRjoPng} />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col h-[200px] items-start justify-center relative shrink-0 w-[206.31px]" data-name="Container">
      <ImageDesktopPhotoNvWVsLsqJwC03XJqSEewIldmRjoPng />
    </div>
  );
}

function ImageDesktopPhotoDBVmu4IsWEgATqzG9NpkmfHwkU8Png() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Image - Desktop → Photo → dBVmu4isWEgATqzG9NpkmfHwkU8.png">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[103.16%] left-0 max-w-none top-[-1.58%] w-full" src={imgImageDesktopPhotoDBVmu4IsWEgATqzG9NpkmfHwkU8Png} />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col h-[200px] items-start justify-center relative shrink-0 w-[206.31px]" data-name="Container">
      <ImageDesktopPhotoDBVmu4IsWEgATqzG9NpkmfHwkU8Png />
    </div>
  );
}

function PhotoBar() {
  return (
    <div className="content-stretch flex gap-[30px] items-start relative shrink-0 w-full" data-name="Photo bar">
      <Container1 />
      <Container2 />
      <Container3 />
    </div>
  );
}

function Gallery() {
  return (
    <div className="content-stretch flex flex-col gap-[26px] items-start max-w-[800px] relative shrink-0" data-name="Gallery">
      <ImageDesktop />
      <PhotoBar />
    </div>
  );
}

function VanguardCx2ConvertibleHeading() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-0" data-name="Vanguard CX2 Convertible → Heading 1">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[56px] relative shrink-0 text-[#222] text-[56px] text-nowrap">
        <p className="mb-0">{`Ford - Mustang `}</p>
        <p>Convertible</p>
      </div>
    </div>
  );
}

function StartingAtHeading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Starting at → Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[20px] w-full">
        <p className="leading-[24px]">Starting at</p>
      </div>
    </div>
  );
}

function Component59DayHeading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="$59/day → Heading 2">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#222] text-[48px] w-full">
        <p className="leading-[62.4px]">$59/day</p>
      </div>
    </div>
  );
}

function Price() {
  return (
    <div className="absolute content-stretch flex flex-col gap-px items-start left-0 right-0 top-[136px]" data-name="Price">
      <StartingAtHeading />
      <Component59DayHeading />
    </div>
  );
}

function ElevateYourJourneyWithTheFordMustangConvertibleTheEpitomeOfAmericanMuscleAndOpenAirExcitementFeelTheWindInYourHairAsYouExperienceThePowerStyleAndIconicAllureOfThisClassicMasterpieceCruiseWithConfidenceTopDown() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[247.3px]" data-name="Elevate your journey with the Ford Mustang Convertible, the epitome of American muscle and open-air excitement. Feel the wind in your hair as you experience the power, style, and iconic allure of this classic masterpiece. Cruise with confidence, top down.">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[21.6px] relative shrink-0 text-[#7a7a7a] text-[18px] text-nowrap">
        <p className="mb-0">{`Elevate your journey with the Ford Mustang Convertible, the `}</p>
        <p className="mb-0">{`epitome of American muscle and open-air excitement. Feel the `}</p>
        <p className="mb-0">{`wind in your hair as you experience the power, style, and iconic `}</p>
        <p>allure of this classic masterpiece. Cruise with confidence, top down.</p>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="h-[334.78px] relative shrink-0 w-full" data-name="About">
      <VanguardCx2ConvertibleHeading />
      <Price />
      <ElevateYourJourneyWithTheFordMustangConvertibleTheEpitomeOfAmericanMuscleAndOpenAirExcitementFeelTheWindInYourHairAsYouExperienceThePowerStyleAndIconicAllureOfThisClassicMasterpieceCruiseWithConfidenceTopDown />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-nowrap text-white" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">Book Now</p>
      </div>
    </div>
  );
}

function SignUp() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sign up">
      <Container4 />
    </div>
  );
}

function LinkFillWithArrow() {
  return (
    <a className="basis-0 bg-[#fd3b3b] cursor-pointer grow min-h-px min-w-px relative rounded-[32px] shrink-0 w-full" data-name="Link - Fill with arrow" href="https://drivoxe.framer.website/contact">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[8.8px] pt-[7.79px] px-[32px] relative size-full">
          <SignUp />
        </div>
      </div>
    </a>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <LinkFillWithArrow />
    </div>
  );
}

function Container6() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-between min-h-px min-w-px overflow-clip relative shrink-0 w-full" data-name="Container">
      <About />
      <Container5 />
    </div>
  );
}

function Specifications() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] pt-0 px-0 relative shrink-0 w-full" data-name="SPECIFICATIONS">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[18px] w-full">
        <p className="leading-[21.6px]">SPECIFICATIONS</p>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[17.06%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-3.594px] mask-size-[23px_23px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 15.8125">
        <g id="Group">
          <path d={svgPaths.p2ded7a00} fill="var(--fill-0, #FD3B3B)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-[2.08%_0]" data-name="Clip path group">
      <Group />
    </div>
  );
}

function Svg2() {
  return (
    <div className="absolute inset-0 overflow-clip" data-name="svg-801817109_5203">
      <ClipPathGroup />
    </div>
  );
}

function Component1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Component 2">
      <Svg2 />
    </div>
  );
}

function Fi2() {
  return (
    <div className="content-stretch flex flex-col h-[24px] items-start justify-center relative shrink-0 w-[23px]" data-name="fi_2962303">
      <Component1 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.6px] pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#222] text-[18px] w-full">
        <p className="leading-[21.6px]">Convertible</p>
      </div>
    </div>
  );
}

function Convertible() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Convertible">
      <Container7 />
    </div>
  );
}

function Component6() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="1">
      <Fi2 />
      <Convertible />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[8.99%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-1.658px] mask-size-[23px_23px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.0001 19.6841">
        <g id="Group">
          <path d={svgPaths.p1e06c900} fill="var(--fill-0, #FD3B3B)" id="Vector" />
          <path d={svgPaths.p307d50f0} fill="var(--fill-0, #FD3B3B)" id="Vector_2" />
          <path d={svgPaths.p36e91400} fill="var(--fill-0, #FD3B3B)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup1() {
  return (
    <div className="absolute contents inset-[2.08%_0]" data-name="Clip path group">
      <Group1 />
    </div>
  );
}

function Svg1() {
  return (
    <div className="absolute inset-0 overflow-clip" data-name="svg633619882_9037">
      <ClipPathGroup1 />
    </div>
  );
}

function Component7() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Component 2">
      <Svg1 />
    </div>
  );
}

function Fi1() {
  return (
    <div className="content-stretch flex flex-col h-[24px] items-start justify-center relative shrink-0 w-[23px]" data-name="fi_2061866">
      <Component7 />
    </div>
  );
}

function Component50LiterV() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px pb-[0.6px] pt-0 px-0 relative shrink-0" data-name="5.0-liter V8">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#222] text-[18px] w-full">
        <p className="leading-[21.6px]">5.0-liter V8</p>
      </div>
    </div>
  );
}

function Title1() {
  return (
    <div className="basis-0 content-stretch flex grow items-start min-h-px min-w-px relative shrink-0" data-name="Title">
      <Component50LiterV />
    </div>
  );
}

function Component8() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="2">
      <Fi1 />
      <Title1 />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[18.06%_-0.01%_18.06%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-3.833px] mask-size-[23px_23px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.0014 15.3332">
        <g id="Group">
          <path d={svgPaths.p19e056c0} fill="var(--fill-0, #FD3B3B)" id="Vector" />
          <path d={svgPaths.p3635ea00} fill="var(--fill-0, #FD3B3B)" id="Vector_2" />
          <path d={svgPaths.pc762940} fill="var(--fill-0, #FD3B3B)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup2() {
  return (
    <div className="absolute contents inset-[2.08%_0]" data-name="Clip path group">
      <Group2 />
    </div>
  );
}

function Svg3() {
  return (
    <div className="absolute inset-0 overflow-clip" data-name="svg1057076925_3349">
      <ClipPathGroup2 />
    </div>
  );
}

function Component9() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Component 2">
      <Svg3 />
    </div>
  );
}

function Fi3() {
  return (
    <div className="content-stretch flex flex-col h-[24px] items-start justify-center relative shrink-0 w-[23px]" data-name="fi_3251952">
      <Component9 />
    </div>
  );
}

function Component450Hp() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px pb-[0.6px] pt-0 px-0 relative shrink-0" data-name="450 HP">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#222] text-[18px] w-full">
        <p className="leading-[21.6px]">450 HP</p>
      </div>
    </div>
  );
}

function Title2() {
  return (
    <div className="basis-0 content-stretch flex grow items-start min-h-px min-w-px relative shrink-0" data-name="Title">
      <Component450Hp />
    </div>
  );
}

function Component2() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="3">
      <Fi3 />
      <Title2 />
    </div>
  );
}

function Left() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[285.53px]" data-name="Left">
      <Component6 />
      <Component8 />
      <Component2 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px] mask-size-[23px_23px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 23">
        <g id="Group">
          <path d={svgPaths.p13969ec0} fill="var(--fill-0, #FD3B3B)" id="Vector" />
          <path d={svgPaths.p10858500} fill="var(--fill-0, #FD3B3B)" id="Vector_2" />
          <path d={svgPaths.p3ef56380} fill="var(--fill-0, #FD3B3B)" id="Vector_3" />
          <path d={svgPaths.p10981c00} fill="var(--fill-0, #FD3B3B)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup3() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group3 />
    </div>
  );
}

function Svg() {
  return (
    <div className="absolute inset-0 overflow-clip" data-name="svg347911827_3793">
      <ClipPathGroup3 />
    </div>
  );
}

function Component10() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Component 2">
      <Svg />
    </div>
  );
}

function Fi() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-center left-0 size-[23px] top-0" data-name="fi_2053323">
      <Component10 />
    </div>
  );
}

function TitleAutomatic() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[35px] pb-[0.59px] pt-0 px-0 right-0 top-[-1px]" data-name="Title → Automatic">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#222] text-[18px] text-nowrap">
        <p className="leading-[21.6px]">Automatic</p>
      </div>
    </div>
  );
}

function Component3() {
  return (
    <div className="h-[23px] relative shrink-0 w-full" data-name="4">
      <Fi />
      <TitleAutomatic />
    </div>
  );
}

function Component11() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Component 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 24">
        <g id="svg-930898571_3560">
          <path d={svgPaths.p62063c0} fill="var(--fill-0, #FD3B3B)" id="Vector" />
          <path d={svgPaths.pfac22f0} fill="var(--fill-0, #FD3B3B)" id="Vector_2" />
          <path d={svgPaths.p3dccf280} fill="var(--fill-0, #FD3B3B)" id="Vector_3" />
          <path d={svgPaths.p18ebad80} fill="var(--fill-0, #FD3B3B)" id="Vector_4" />
          <path d={svgPaths.p2f79d900} fill="var(--fill-0, #FD3B3B)" id="Vector_5" />
          <path d={svgPaths.p37e27500} fill="var(--fill-0, #FD3B3B)" id="Vector_6" />
          <path d={svgPaths.p3499e900} fill="var(--fill-0, #FD3B3B)" id="Vector_7" />
          <path d={svgPaths.p3d217b00} fill="var(--fill-0, #FD3B3B)" id="Vector_8" />
        </g>
      </svg>
    </div>
  );
}

function Fi4() {
  return (
    <div className="absolute content-stretch flex flex-col h-[24px] items-start justify-center left-0 top-0 w-[23px]" data-name="fi_5102957">
      <Component11 />
    </div>
  );
}

function Title4Passengers() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[35px] pb-[0.59px] pt-0 px-0 right-0 top-[-1px]" data-name="Title → 4 passengers">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#222] text-[18px] text-nowrap">
        <p className="leading-[21.6px]">4 passengers</p>
      </div>
    </div>
  );
}

function Component4() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="5">
      <Fi4 />
      <Title4Passengers />
    </div>
  );
}

function Right() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[285.54px]" data-name="Right">
      <Component3 />
      <Component4 />
    </div>
  );
}

function Features() {
  return (
    <div className="content-stretch flex gap-[40px] items-start relative shrink-0 w-full" data-name="Features">
      <Left />
      <Right />
    </div>
  );
}

function Specification() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Specification">
      <Specifications />
      <Features />
    </div>
  );
}

function Description() {
  return (
    <div className="content-stretch flex flex-col gap-[79px] items-start min-w-[611.0499877929688px] relative self-stretch shrink-0" data-name="Description">
      <Container6 />
      <Specification />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex gap-[50px] items-start max-w-[1440px] px-[50px] py-[100px] relative shrink-0" data-name="Container">
      <Gallery />
      <Description />
    </div>
  );
}

function CarDetail() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 overflow-clip right-0 top-[408px]" data-name="Car Detail">
      <Container8 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#222] text-[48px] w-full">
        <p className="leading-[62.4px]">Car Features</p>
      </div>
    </div>
  );
}

function CarFeatures() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[50px] top-[-1px] w-[297.69px]" data-name="Car Features">
      <Heading1 />
    </div>
  );
}

function ConvertibleTopHeading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Convertible Top → Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[20px] w-full">
        <p className="leading-[24px]">Convertible Top</p>
      </div>
    </div>
  );
}

function EnjoyTheOpenAirExperienceWithAnEasyPowerOperatedConvertibleTop() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Enjoy the open-air experience with an easy power-operated convertible top.">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[21.6px] relative shrink-0 text-[#7a7a7a] text-[18px] w-full">
        <p className="mb-0">{`Enjoy the open-air experience with `}</p>
        <p>a power-operated convertible top.</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-[#f8f8f8] min-h-[104px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10.795px] items-start min-h-[inherit] pb-[14.81px] pt-[10px] px-[20px] relative w-full">
          <ConvertibleTopHeading />
          <EnjoyTheOpenAirExperienceWithAnEasyPowerOperatedConvertibleTop />
        </div>
      </div>
    </div>
  );
}

function Feature() {
  return (
    <div className="absolute content-stretch flex flex-col items-center justify-center left-0 overflow-clip right-[508.15px] top-0" data-name="Feature">
      <Container9 />
    </div>
  );
}

function ConvertibleTopHeading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Convertible Top → Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[20px] w-full">
        <p className="leading-[24px]">Sport Mode</p>
      </div>
    </div>
  );
}

function EnjoyTheOpenAirExperienceWithAnEasyPowerOperatedConvertibleTop1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Enjoy the open-air experience with an easy power-operated convertible top.">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[21.6px] relative shrink-0 text-[#7a7a7a] text-[18px] w-full">
        <p className="mb-0">{`Unleash the full power of the V8 `}</p>
        <p>engine for an exhilarating ride.</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[#f8f8f8] min-h-[104px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10.795px] items-start min-h-[inherit] pb-[14.81px] pt-[10px] px-[20px] relative w-full">
          <ConvertibleTopHeading1 />
          <EnjoyTheOpenAirExperienceWithAnEasyPowerOperatedConvertibleTop1 />
        </div>
      </div>
    </div>
  );
}

function Feature1() {
  return (
    <div className="absolute content-stretch flex flex-col items-center justify-center left-[508.15px] overflow-clip right-0 top-0" data-name="Feature">
      <Container10 />
    </div>
  );
}

function ConvertibleTopHeading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Convertible Top → Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[20px] w-full">
        <p className="leading-[24px]">Infotainment System</p>
      </div>
    </div>
  );
}

function EnjoyTheOpenAirExperienceWithAnEasyPowerOperatedConvertibleTop2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] pt-0 px-0 relative shrink-0 w-full" data-name="Enjoy the open-air experience with an easy power-operated convertible top.">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[18px] w-full">
        <p className="leading-[21.6px]">Stay connected with a modern multimedia system.</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="bg-[#f8f8f8] min-h-[104px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[11px] items-start min-h-[inherit] pb-[36.41px] pt-[10px] px-[20px] relative w-full">
          <ConvertibleTopHeading2 />
          <EnjoyTheOpenAirExperienceWithAnEasyPowerOperatedConvertibleTop2 />
        </div>
      </div>
    </div>
  );
}

function Feature2() {
  return (
    <div className="absolute content-stretch flex flex-col items-center justify-center left-0 overflow-clip right-[508.15px] top-[128px]" data-name="Feature">
      <Container11 />
    </div>
  );
}

function ConvertibleTopHeading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Convertible Top → Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[20px] w-full">
        <p className="leading-[24px]">Advanced Safety</p>
      </div>
    </div>
  );
}

function EnjoyTheOpenAirExperienceWithAnEasyPowerOperatedConvertibleTop3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Enjoy the open-air experience with an easy power-operated convertible top.">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[21.6px] relative shrink-0 text-[#7a7a7a] text-[18px] w-full">
        <p className="mb-0">{`Benefit from modern safety features, `}</p>
        <p>including airbags and stability control.</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="bg-[#f8f8f8] min-h-[104px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10.795px] items-start min-h-[inherit] pb-[14.81px] pt-[10px] px-[20px] relative w-full">
          <ConvertibleTopHeading3 />
          <EnjoyTheOpenAirExperienceWithAnEasyPowerOperatedConvertibleTop3 />
        </div>
      </div>
    </div>
  );
}

function Feature3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 w-full" data-name="Feature">
      <Container12 />
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[128px_0_128px_508.15px] items-start" data-name="Container">
      <Feature3 />
    </div>
  );
}

function ConvertibleTopHeading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Convertible Top → Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[20px] w-full">
        <p className="leading-[24px]">Leather Interior</p>
      </div>
    </div>
  );
}

function EnjoyTheOpenAirExperienceWithAnEasyPowerOperatedConvertibleTop4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Enjoy the open-air experience with an easy power-operated convertible top.">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[21.6px] relative shrink-0 text-[#7a7a7a] text-[18px] w-full">
        <p className="mb-0">{`Experience premium comfort `}</p>
        <p>with leather-trimmed seats.</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="bg-[#f8f8f8] min-h-[104px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10.795px] items-start min-h-[inherit] pb-[14.81px] pt-[10px] px-[20px] relative w-full">
          <ConvertibleTopHeading4 />
          <EnjoyTheOpenAirExperienceWithAnEasyPowerOperatedConvertibleTop4 />
        </div>
      </div>
    </div>
  );
}

function Feature4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 w-full" data-name="Feature">
      <Container14 />
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[256px_508.15px_0_0] items-start" data-name="Container">
      <Feature4 />
    </div>
  );
}

function ConvertibleTopHeading5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Convertible Top → Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[20px] w-full">
        <p className="leading-[24px]">Iconic Design</p>
      </div>
    </div>
  );
}

function EnjoyTheOpenAirExperienceWithAnEasyPowerOperatedConvertibleTop5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Enjoy the open-air experience with an easy power-operated convertible top.">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[21.6px] relative shrink-0 text-[#7a7a7a] text-[18px] w-full">
        <p className="mb-0">{`Turn heads with the timeless, `}</p>
        <p>bold styling of the Ford Mustang.</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-[#f8f8f8] min-h-[104px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10.795px] items-start min-h-[inherit] pb-[14.81px] pt-[10px] px-[20px] relative w-full">
          <ConvertibleTopHeading5 />
          <EnjoyTheOpenAirExperienceWithAnEasyPowerOperatedConvertibleTop5 />
        </div>
      </div>
    </div>
  );
}

function Feature5() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 w-full" data-name="Feature">
      <Container16 />
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[256px_0_0_508.15px] items-start" data-name="Container">
      <Feature5 />
    </div>
  );
}

function Left1() {
  return (
    <div className="absolute h-[360px] left-[397.69px] right-[50px] top-0" data-name="Left">
      <Feature />
      <Feature1 />
      <Feature2 />
      <Container13 />
      <Container15 />
      <Container17 />
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[360px] max-w-[1440px] relative shrink-0 w-full" data-name="Container">
      <CarFeatures />
      <Left1 />
    </div>
  );
}

function Feature6() {
  return (
    <div className="absolute content-stretch flex flex-col items-center justify-center left-0 right-0 top-[1314px]" data-name="Feature">
      <Container18 />
    </div>
  );
}

function YouMayAlsoLikeHeading() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="You may also like → Heading 2">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#222] text-[48px] text-center text-nowrap">
        <p className="leading-[62.4px]">You may also like</p>
      </div>
    </div>
  );
}

function Photo1() {
  return (
    <div className="h-[160px] relative shrink-0 w-full" data-name="Photo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[127.84%] left-0 max-w-none top-[-13.92%] w-full" src={imgPhoto} />
      </div>
    </div>
  );
}

function AudiA4Sedan() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Audi A4 Sedan">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-center text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px] text-[16px]">Ford - Mustang Convertible</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-center text-nowrap">
        <p className="leading-[22.4px]">$59/day</p>
      </div>
    </div>
  );
}

function Component49Day() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="49/day">
      <Container19 />
    </div>
  );
}

function Price1() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Price">
      <Component49Day />
    </div>
  );
}

function Bottom() {
  return (
    <div className="content-stretch flex h-[22.41px] items-end relative shrink-0 w-full" data-name="Bottom">
      <Price1 />
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col gap-[9.99px] items-start relative shrink-0 w-[259.64px]" data-name="Text">
      <AudiA4Sedan />
      <Bottom />
    </div>
  );
}

function Container20() {
  return (
    <div className="bg-[#f8f8f8] h-[283px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[19px] items-center pb-[24px] pt-[12px] px-[12px] relative size-full">
          <Photo1 />
          <Text />
        </div>
      </div>
    </div>
  );
}

function LinkSimilarCar() {
  return (
    <a className="basis-0 content-stretch cursor-pointer flex flex-col grow items-center justify-center min-h-[283px] min-w-px overflow-clip p-0 relative shrink-0 w-full" data-name="Link - Similar Car" href="https://drivoxe.framer.website/cars-detail/ford-mustang-convertible">
      <Container20 />
    </a>
  );
}

function Container21() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow h-[283px] items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Container">
      <LinkSimilarCar />
    </div>
  );
}

function Photo2() {
  return (
    <div className="h-[160px] relative shrink-0 w-full" data-name="Photo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[127.84%] left-0 max-w-none top-[-13.92%] w-full" src={imgPhoto1} />
      </div>
    </div>
  );
}

function AudiA4Sedan1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Audi A4 Sedan">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-center text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">Audi A4 Sedan</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-center text-nowrap">
        <p className="leading-[22.4px]">$49/day</p>
      </div>
    </div>
  );
}

function Component49Day1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="49/day">
      <Container22 />
    </div>
  );
}

function Price2() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Price">
      <Component49Day1 />
    </div>
  );
}

function Bottom1() {
  return (
    <div className="content-stretch flex h-[22.41px] items-end relative shrink-0 w-full" data-name="Bottom">
      <Price2 />
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex flex-col gap-[9.99px] items-start relative shrink-0 w-[259.64px]" data-name="Text">
      <AudiA4Sedan1 />
      <Bottom1 />
    </div>
  );
}

function Container23() {
  return (
    <div className="bg-[#f8f8f8] h-[283px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[19px] items-center pb-[24px] pt-[12px] px-[12px] relative size-full">
          <Photo2 />
          <Text1 />
        </div>
      </div>
    </div>
  );
}

function LinkSimilarCar1() {
  return (
    <a className="basis-0 content-stretch cursor-pointer flex flex-col grow items-center justify-center min-h-[283px] min-w-px overflow-clip p-0 relative shrink-0 w-full" data-name="Link - Similar Car" href="https://drivoxe.framer.website/cars-detail/audi-a4-sedan">
      <Container23 />
    </a>
  );
}

function Container24() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow h-[283px] items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Container">
      <LinkSimilarCar1 />
    </div>
  );
}

function Photo3() {
  return (
    <div className="h-[160px] relative shrink-0 w-full" data-name="Photo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[127.84%] left-0 max-w-none top-[-13.92%] w-full" src={imgPhoto2} />
      </div>
    </div>
  );
}

function AudiA4Sedan2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Audi A4 Sedan">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-center text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">BMW X5 SUV</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-center text-nowrap">
        <p className="leading-[22.4px]">$79/day</p>
      </div>
    </div>
  );
}

function Component49Day2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="49/day">
      <Container25 />
    </div>
  );
}

function Price3() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Price">
      <Component49Day2 />
    </div>
  );
}

function Bottom2() {
  return (
    <div className="content-stretch flex h-[22.41px] items-end relative shrink-0 w-full" data-name="Bottom">
      <Price3 />
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex flex-col gap-[9.99px] items-start relative shrink-0 w-[259.64px]" data-name="Text">
      <AudiA4Sedan2 />
      <Bottom2 />
    </div>
  );
}

function Container26() {
  return (
    <div className="bg-[#f8f8f8] h-[283px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[19px] items-center pb-[24px] pt-[12px] px-[12px] relative size-full">
          <Photo3 />
          <Text2 />
        </div>
      </div>
    </div>
  );
}

function LinkSimilarCar2() {
  return (
    <a className="basis-0 content-stretch cursor-pointer flex flex-col grow items-center justify-center min-h-[283px] min-w-px overflow-clip p-0 relative shrink-0 w-full" data-name="Link - Similar Car" href="https://drivoxe.framer.website/cars-detail/bmw-x5-suv">
      <Container26 />
    </a>
  );
}

function Container27() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow h-[283px] items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Container">
      <LinkSimilarCar2 />
    </div>
  );
}

function Photo4() {
  return (
    <div className="h-[160px] relative shrink-0 w-full" data-name="Photo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[127.84%] left-0 max-w-none top-[-13.92%] w-full" src={imgPhoto3} />
      </div>
    </div>
  );
}

function AudiA4Sedan3() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Audi A4 Sedan">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-center text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">Mercedes-Benz-C Coupe</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-center text-nowrap">
        <p className="leading-[22.4px]">$69/day</p>
      </div>
    </div>
  );
}

function Component49Day3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="49/day">
      <Container28 />
    </div>
  );
}

function Price4() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Price">
      <Component49Day3 />
    </div>
  );
}

function Bottom3() {
  return (
    <div className="content-stretch flex h-[22.41px] items-end relative shrink-0 w-full" data-name="Bottom">
      <Price4 />
    </div>
  );
}

function Text3() {
  return (
    <div className="content-stretch flex flex-col gap-[9.99px] items-start relative shrink-0 w-[259.64px]" data-name="Text">
      <AudiA4Sedan3 />
      <Bottom3 />
    </div>
  );
}

function Container29() {
  return (
    <div className="bg-[#f8f8f8] h-[283px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[19px] items-center pb-[24px] pt-[12px] px-[12px] relative size-full">
          <Photo4 />
          <Text3 />
        </div>
      </div>
    </div>
  );
}

function LinkSimilarCar3() {
  return (
    <a className="basis-0 content-stretch cursor-pointer flex flex-col grow items-center justify-center min-h-[283px] min-w-px overflow-clip p-0 relative shrink-0 w-full" data-name="Link - Similar Car" href="https://drivoxe.framer.website/cars-detail/mercedes-benz-c-class-coupe">
      <Container29 />
    </a>
  );
}

function Container30() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow h-[283px] items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Container">
      <LinkSimilarCar3 />
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex gap-[30px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Container21 />
      <Container24 />
      <Container27 />
      <Container30 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col gap-[56px] items-end max-w-[1440px] min-w-[1440px] pb-[100px] pt-[99px] px-[50px] relative shrink-0" data-name="Container">
      <YouMayAlsoLikeHeading />
      <Container31 />
    </div>
  );
}

function SimilarCars() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 overflow-clip right-0 top-[1674px]" data-name="Similar Cars">
      <Container32 />
    </div>
  );
}

function SideViewOfBlackCarWithBlackBackground() {
  return (
    <div className="absolute inset-0 rounded-[30px]" data-name="side view of black car with black background">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[30px]">
        <img alt="" className="absolute h-full left-[-0.11%] max-w-none top-0 w-[100.22%]" src={imgSideViewOfBlackCarWithBlackBackground} />
      </div>
    </div>
  );
}

function Heading7() {
  return (
    <div className="font-['Syne:Bold',sans-serif] font-bold h-[168px] leading-[0] relative shrink-0 text-[56px] text-center text-white w-full" data-name="Heading 1">
      <div className="absolute flex flex-col h-[56px] justify-center left-[calc(50%+5.79px)] top-[27.5px] translate-x-[-50%] translate-y-[-50%] w-[653.747px]">
        <p className="leading-[56px]">{`Book Your Adventure `}</p>
      </div>
      <div className="absolute flex flex-col h-[56px] justify-center left-[calc(50%+6.9px)] top-[83.5px] translate-x-[-50%] translate-y-[-50%] w-[600.427px]">
        <p className="leading-[56px]">{`Today and Feel the `}</p>
      </div>
      <div className="absolute flex flex-col h-[56px] justify-center left-[calc(50%+0.17px)] top-[139.5px] translate-x-[-50%] translate-y-[-50%] w-[767.62px]">
        <p className="leading-[56px]">Power of the Open Road.</p>
      </div>
    </div>
  );
}

function ReadyToGo() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[826px]" data-name="Ready to Go?">
      <Heading7 />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-nowrap text-white" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">Book Now</p>
      </div>
    </div>
  );
}

function SignUp1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sign up">
      <Container33 />
    </div>
  );
}

function LinkFillWithArrow1() {
  return (
    <a className="basis-0 bg-[#fd3b3b] cursor-pointer grow min-h-px min-w-px relative rounded-[32px] shrink-0 w-full" data-name="Link - Fill with arrow" href="https://drivoxe.framer.website/contact">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[8.8px] pt-[7.79px] px-[32px] relative size-full">
          <SignUp1 />
        </div>
      </div>
    </a>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <LinkFillWithArrow1 />
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[400px] relative rounded-[30px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[46px] items-center px-[80px] py-[58px] relative size-full">
          <SideViewOfBlackCarWithBlackBackground />
          <ReadyToGo />
          <Container34 />
        </div>
      </div>
    </div>
  );
}

function CtaSection() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-0 max-w-[1440px] min-w-[1440px] px-[50px] py-0 right-0 top-[2275.41px]" data-name="CTA Section">
      <Container35 />
    </div>
  );
}

function BackgroundFooter() {
  return <div className="absolute bg-[#f8f8f8] inset-[-55.06%_0_0.38%_0]" data-name="Background (Footer)" />;
}

function DontMissAThingHeading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Don’t Miss a Thing → Heading 1">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[56px] relative shrink-0 text-[#222] text-[56px] w-full">
        <p className="mb-0">{`Don’t Miss `}</p>
        <p>a Thing</p>
      </div>
    </div>
  );
}

function SubscribeToOurNewsletterForExclusiveDealsAndUpdates() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] pt-0 px-0 relative shrink-0 w-full" data-name="Subscribe to our newsletter for exclusive deals and updates.">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[18px] text-nowrap w-full">
        <p className="leading-[21.6px]">Subscribe to our newsletter for exclusive deals and updates.</p>
      </div>
    </div>
  );
}

function Title3() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0 w-[507px]" data-name="Title">
      <DontMissAThingHeading />
      <SubscribeToOurNewsletterForExclusiveDealsAndUpdates />
    </div>
  );
}

function Container36() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[16px] w-full">
        <p className="leading-[normal]">Enter your email</p>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[15px] py-[10.5px] relative size-full">
          <Container36 />
        </div>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#f8f8f8] content-stretch flex flex-col h-[40px] items-start justify-center overflow-clip relative rounded-[32px] shrink-0 w-full" data-name="Background">
      <Input />
      <div className="absolute inset-0 rounded-[32px]" data-name="Border">
        <div aria-hidden="true" className="absolute border border-[#7a7a7a] border-solid inset-0 pointer-events-none rounded-[32px]" />
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Label">
      <Background />
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap text-white">
        <p className="leading-[22.4px]">Submit</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container37 />
    </div>
  );
}

function ButtonDefault() {
  return (
    <div className="bg-[#222] relative rounded-[32px] shrink-0 w-full" data-name="Button - Default">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[10px] pt-[9px] px-[32px] relative w-full">
          <Container38 />
        </div>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[145px]" data-name="Container">
      <ButtonDefault />
    </div>
  );
}

function Form() {
  return (
    <div className="basis-0 content-stretch flex gap-[10px] grow items-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="Form">
      <Label />
      <Container39 />
    </div>
  );
}

function Newsletter() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-full" data-name="Newsletter">
      <Form />
    </div>
  );
}

function EmailForm() {
  return (
    <div className="content-stretch flex flex-col gap-[56px] items-center max-w-[550px] relative shrink-0 w-[550px]" data-name="Email form">
      <Title3 />
      <Newsletter />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-0 px-0 relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#222] text-[24px] text-nowrap">
        <p className="leading-[28.8px]">Quick Link</p>
      </div>
    </div>
  );
}

function QuickLink() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Quick Link">
      <Heading2 />
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <a className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-nowrap" href="https://drivoxe.framer.website/">
        <p className="cursor-pointer leading-[22.4px] text-[16px]">Home</p>
      </a>
    </div>
  );
}

function Home() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container40 />
    </div>
  );
}

function LinkFooter() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Link - Footer">
      <Home />
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">About Us</p>
      </div>
    </div>
  );
}

function Home1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container41 />
    </div>
  );
}

function LinkFooter1() {
  return (
    <a className="content-stretch cursor-pointer flex items-center p-0 relative shrink-0 w-full" data-name="Link - Footer" href="https://drivoxe.framer.website/about">
      <Home1 />
    </a>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">Contact</p>
      </div>
    </div>
  );
}

function Home2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container42 />
    </div>
  );
}

function LinkFooter2() {
  return (
    <a className="content-stretch cursor-pointer flex items-center p-0 relative shrink-0 w-full" data-name="Link - Footer" href="https://drivoxe.framer.website/contact">
      <Home2 />
    </a>
  );
}

function Menu() {
  return (
    <div className="content-stretch flex flex-col gap-[11px] items-start relative shrink-0 w-full" data-name="Menu">
      <LinkFooter />
      <LinkFooter1 />
      <LinkFooter2 />
    </div>
  );
}

function Menu1() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-[150px]" data-name="Menu 1">
      <QuickLink />
      <Menu />
    </div>
  );
}

function Heading8() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-0 px-0 relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#222] text-[24px] text-nowrap">
        <p className="leading-[28.8px]">The Cars</p>
      </div>
    </div>
  );
}

function TheCars() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="The Cars">
      <Heading8 />
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <a className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-nowrap" href="https://drivoxe.framer.website/cars">
        <p className="cursor-pointer leading-[22.4px] text-[16px]">Cars</p>
      </a>
    </div>
  );
}

function Home3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container43 />
    </div>
  );
}

function LinkFooter3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Link - Footer">
      <Home3 />
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[100px]" data-name="Container">
      <LinkFooter3 />
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">FAQ</p>
      </div>
    </div>
  );
}

function Home4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container45 />
    </div>
  );
}

function LinkFooter4() {
  return (
    <a className="content-stretch cursor-pointer flex items-center p-0 relative shrink-0 w-full" data-name="Link - Footer" href="https://drivoxe.framer.website/faq">
      <Home4 />
    </a>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[100px]" data-name="Container">
      <LinkFooter4 />
    </div>
  );
}

function Menu4() {
  return (
    <div className="content-stretch flex flex-col gap-[11px] items-start relative shrink-0" data-name="Menu">
      <Container44 />
      <Container46 />
    </div>
  );
}

function Menu2() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-[140px]" data-name="Menu 2">
      <TheCars />
      <Menu4 />
    </div>
  );
}

function Heading9() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-0 px-0 relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#222] text-[24px] text-nowrap">
        <p className="leading-[28.8px]">Social Media</p>
      </div>
    </div>
  );
}

function SocialMedia() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Social Media">
      <Heading9 />
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">Instagram</p>
      </div>
    </div>
  );
}

function Home5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container47 />
    </div>
  );
}

function LinkFooter5() {
  return (
    <a className="content-stretch cursor-pointer flex items-center p-0 relative shrink-0 w-full" data-name="Link - Footer" href="https://instagram.com/peterdraw.co">
      <Home5 />
    </a>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[100px]" data-name="Container">
      <LinkFooter5 />
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">LinkedIn</p>
      </div>
    </div>
  );
}

function Home6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container49 />
    </div>
  );
}

function LinkFooter6() {
  return (
    <a className="content-stretch cursor-pointer flex items-center p-0 relative shrink-0 w-full" data-name="Link - Footer" href="https://www.linkedin.com/company/peterdraw-co/">
      <Home6 />
    </a>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[100px]" data-name="Container">
      <LinkFooter6 />
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">Facebook</p>
      </div>
    </div>
  );
}

function Home7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container51 />
    </div>
  );
}

function LinkFooter7() {
  return (
    <a className="content-stretch cursor-pointer flex items-center p-0 relative shrink-0 w-full" data-name="Link - Footer" href="https://facebook.com/peterdrawstudio">
      <Home7 />
    </a>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[100px]" data-name="Container">
      <LinkFooter7 />
    </div>
  );
}

function Menu5() {
  return (
    <div className="content-stretch flex flex-col gap-[11px] items-start relative shrink-0" data-name="Menu">
      <Container48 />
      <Container50 />
      <Container52 />
    </div>
  );
}

function Menu3() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-[171px]" data-name="Menu 3">
      <SocialMedia />
      <Menu5 />
    </div>
  );
}

function FooterMenu() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Footer Menu">
      <Menu1 />
      <Menu2 />
      <Menu3 />
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[14px] text-nowrap">
        <p className="leading-[16.8px]">Copyright © 2023 GoCar. All rights reserved.</p>
      </div>
    </div>
  );
}

function Copyright2023GoCarAllRightsReserved() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Copyright © 2023 GoCar. All rights reserved.">
      <Container53 />
    </div>
  );
}

function Menu6() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[55px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Menu">
      <FooterMenu />
      <Copyright2023GoCarAllRightsReserved />
    </div>
  );
}

function Component12() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Component 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Component 1">
          <path d={svgPaths.pb6d5c0} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[16px]" data-name="image fill">
      <Component12 />
    </div>
  );
}

function Mask() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] w-[16px]" data-name="Mask">
      <ImageFill />
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Mask Group">
      <Mask />
      <div className="absolute bg-white left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Background" />
    </div>
  );
}

function LinkScrollToTop() {
  return (
    <a className="basis-0 bg-[#fd3b3b] content-stretch cursor-pointer flex flex-col grow items-center justify-center min-h-px min-w-px p-0 relative rounded-[100px] shrink-0 w-full" data-name="Link - Scroll to top" href="https://drivoxe.framer.website/cars-detail/ford-mustang-convertible#header">
      <MaskGroup />
    </a>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 size-[36px]" data-name="Container">
      <LinkScrollToTop />
    </div>
  );
}

function Right1() {
  return (
    <div className="content-stretch flex h-[211.81px] items-end justify-between relative shrink-0 w-[602.98px]" data-name="Right">
      <Menu6 />
      <Container54 />
    </div>
  );
}

function Container55() {
  return (
    <div className="basis-0 grow max-w-[1440px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="flex flex-row items-end max-w-[inherit] size-full">
        <div className="content-stretch flex items-end justify-between max-w-[inherit] pb-[56px] pt-0 px-[50px] relative w-full">
          <EmailForm />
          <Right1 />
        </div>
      </div>
    </div>
  );
}

function FooterDesktop() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 pb-0 pt-[40px] px-0 right-0 top-[2675.41px]" data-name="Footer - Desktop">
      <BackgroundFooter />
      <Container55 />
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-white h-[3019.41px] min-h-[900px] overflow-clip relative shrink-0 w-full" data-name="Background">
      <HeaderHeader />
      <CarDetail />
      <Feature6 />
      <SimilarCars />
      <CtaSection />
      <div className="absolute left-1/2 size-[0.01px] top-[2675.41px] translate-x-[-50%]" data-name="Rectangle" />
      <FooterDesktop />
    </div>
  );
}

function Component13() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Component 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 150 24">
        <g clipPath="url(#clip0_5_1171)" id="svg10564500751">
          <path d={svgPaths.p1998710} fill="var(--fill-0, #222222)" id="Vector" />
          <path d={svgPaths.p14f02400} fill="var(--fill-0, #222222)" id="Vector_2" />
          <path d={svgPaths.p3f718780} fill="var(--fill-0, #222222)" id="Vector_3" />
          <path d={svgPaths.p1da52d80} fill="var(--fill-0, #222222)" id="Vector_4" />
          <path d={svgPaths.p288e0600} fill="var(--fill-0, #222222)" id="Vector_5" />
          <path d={svgPaths.p9015080} fill="var(--fill-0, #222222)" id="Vector_6" />
          <path d={svgPaths.p217bdf00} fill="var(--fill-0, #222222)" id="Vector_7" />
          <path d={svgPaths.p2388e500} fill="var(--fill-0, #222222)" id="Vector_8" />
          <path d={svgPaths.p1998710} id="Vector_9" stroke="var(--stroke-0, #222222)" strokeMiterlimit="10" strokeWidth="2" />
          <path d={svgPaths.p14f02400} id="Vector_10" stroke="var(--stroke-0, #222222)" strokeMiterlimit="10" strokeWidth="2" />
          <path d={svgPaths.p3f718780} id="Vector_11" stroke="var(--stroke-0, #222222)" strokeMiterlimit="10" strokeWidth="2" />
          <path d={svgPaths.p1da52d80} id="Vector_12" stroke="var(--stroke-0, #222222)" strokeMiterlimit="10" strokeWidth="2" />
          <path d={svgPaths.p288e0600} id="Vector_13" stroke="var(--stroke-0, #222222)" strokeMiterlimit="10" strokeWidth="2" />
          <path d={svgPaths.p9015080} id="Vector_14" stroke="var(--stroke-0, #222222)" strokeMiterlimit="10" strokeWidth="2" />
          <path d={svgPaths.p217bdf00} id="Vector_15" stroke="var(--stroke-0, #222222)" strokeMiterlimit="10" strokeWidth="2" />
          <path d={svgPaths.p2388e500} id="Vector_16" stroke="var(--stroke-0, #222222)" strokeMiterlimit="10" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_5_1171">
            <rect fill="white" height="24" width="150" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Drivoxe() {
  return (
    <div className="content-stretch flex flex-col h-[24px] items-start justify-center relative shrink-0 w-[150px]" data-name="Drivoxe.">
      <Component13 />
    </div>
  );
}

function LinkGoToHomepage() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Link - Go to homepage">
      <Drivoxe />
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <a className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-nowrap" href="https://drivoxe.framer.website/">
        <p className="cursor-pointer leading-[22.4px] text-[16px]">Home</p>
      </a>
    </div>
  );
}

function Home8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container56 />
    </div>
  );
}

function LinkNavigation() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Link - Navigation">
      <Home8 />
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[67px]" data-name="Container">
      <LinkNavigation />
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <a className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-nowrap" href="https://drivoxe.framer.website/cars">
        <p className="cursor-pointer leading-[22.4px] text-[16px]">Cars</p>
      </a>
    </div>
  );
}

function Home9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container58 />
    </div>
  );
}

function LinkNavigation1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Link - Navigation">
      <Home9 />
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[45px]" data-name="Container">
      <LinkNavigation1 />
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">FAQ</p>
      </div>
    </div>
  );
}

function Home10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container60 />
    </div>
  );
}

function LinkNavigation2() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center p-0 relative shrink-0 w-full" data-name="Link - Navigation" href="https://drivoxe.framer.website/faq">
      <Home10 />
    </a>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[51px]" data-name="Container">
      <LinkNavigation2 />
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">About</p>
      </div>
    </div>
  );
}

function Home11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container62 />
    </div>
  );
}

function LinkNavigation3() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center p-0 relative shrink-0 w-full" data-name="Link - Navigation" href="https://drivoxe.framer.website/about">
      <Home11 />
    </a>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[56px]" data-name="Container">
      <LinkNavigation3 />
    </div>
  );
}

function Menu7() {
  return (
    <div className="content-stretch flex gap-[64px] items-start relative shrink-0" data-name="Menu">
      <Container57 />
      <Container59 />
      <Container61 />
      <Container63 />
    </div>
  );
}

function Container64() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-nowrap text-white" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">Contact</p>
      </div>
    </div>
  );
}

function SignUp2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sign up">
      <Container64 />
    </div>
  );
}

function LinkFillWithArrow2() {
  return (
    <a className="basis-0 bg-[#fd3b3b] cursor-pointer grow min-h-px min-w-px relative rounded-[32px] shrink-0 w-full" data-name="Link - Fill with arrow" href="https://drivoxe.framer.website/contact">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[8.8px] pt-[7.8px] px-[32px] relative size-full">
          <SignUp2 />
        </div>
      </div>
    </a>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-start justify-center relative shrink-0 w-[132px]" data-name="Container">
      <LinkFillWithArrow2 />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center justify-center pl-0 pr-[4px] py-0 relative shrink-0" data-name="Button">
      <Container65 />
    </div>
  );
}

function Component14() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Component 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Component 1">
          <path d={svgPaths.pc71b800} fill="var(--fill-0, #222222)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ButtonSearchIcon() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-center min-h-px min-w-px overflow-clip relative rounded-[10px] shrink-0 w-full" data-name="Button - Search Icon">
      <Component14 />
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-start justify-center relative shrink-0 w-[26px]" data-name="Container">
      <ButtonSearchIcon />
    </div>
  );
}

function Cta() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="CTA">
      <Button />
      <div className="bg-[#fd3b3b] h-[27px] shrink-0 w-px" data-name="Vertical Divider" />
      <Container66 />
    </div>
  );
}

function Container67() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between max-w-[inherit] px-[50px] py-[28px] relative w-full">
          <LinkGoToHomepage />
          <Menu7 />
          <Cta />
        </div>
      </div>
    </div>
  );
}

function NavDesktopScroll() {
  return (
    <div className="backdrop-blur-[5px] backdrop-filter bg-[rgba(255,255,255,0.2)] content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Nav - Desktop - Scroll">
      <Container67 />
    </div>
  );
}

function Container68() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-0" data-name="Container">
      <NavDesktopScroll />
    </div>
  );
}

function Backdrop() {
  return <div className="absolute bg-white inset-px rounded-[10px] shadow-[0px_0.602px_1.566px_-1.5px_rgba(0,0,0,0.17),0px_2.289px_5.95px_-3px_rgba(0,0,0,0.14),0px_10px_26px_-4.5px_rgba(0,0,0,0.02)]" data-name="Backdrop" />;
}

function Component15() {
  return (
    <div className="h-[20px] relative shrink-0 w-[12px]" data-name="Component 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 20">
        <g id="Component 1">
          <path d={svgPaths.p5ca1b00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill1() {
  return (
    <div className="content-stretch flex flex-col h-[20px] items-center justify-center overflow-clip relative shrink-0 w-[12px]" data-name="image fill">
      <Component15 />
    </div>
  );
}

function LogoMask() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-1/2 top-0 translate-x-[-50%] w-[12px]" data-name="Logo:mask">
      <ImageFill1 />
    </div>
  );
}

function LogoMaskGroup() {
  return (
    <div className="absolute h-[20px] left-1/2 top-[-2px] translate-x-[-50%] w-[12px]" data-name="Logo:mask-group">
      <LogoMask />
      <div className="absolute bg-black h-[20px] left-1/2 top-0 translate-x-[-50%] w-[12px]" data-name="Logo" />
    </div>
  );
}

function Container69() {
  return (
    <div className="h-[16px] relative shrink-0 w-[12px]" data-name="Container">
      <LogoMaskGroup />
    </div>
  );
}

function Component16() {
  return (
    <div className="h-[10px] relative shrink-0 w-[97px]" data-name="Component 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 97 10">
        <g clipPath="url(#clip0_5_1165)" id="Component 1">
          <path d={svgPaths.p29f9900} fill="var(--fill-0, black)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_5_1165">
            <rect fill="white" height="10" width="97" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ImageFill2() {
  return (
    <div className="content-stretch flex flex-col h-[10px] items-center justify-center overflow-clip relative shrink-0 w-[97px]" data-name="image fill">
      <Component16 />
    </div>
  );
}

function TextMask() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-1/2 translate-y-[-50%] w-[97px]" data-name="Text:mask">
      <ImageFill2 />
    </div>
  );
}

function TextMaskGroup() {
  return (
    <div className="h-[10px] relative shrink-0 w-[97px]" data-name="Text:mask-group">
      <TextMask />
      <div className="absolute bg-black h-[10px] left-0 top-1/2 translate-y-[-50%] w-[97px]" data-name="Text" />
    </div>
  );
}

function Content() {
  return (
    <div className="absolute content-stretch flex gap-[10px] inset-[28.95%_7.5%] items-center" data-name="Content">
      <Container69 />
      <TextMaskGroup />
    </div>
  );
}

function Bottom4() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0%] mask-size-[100%_100%] opacity-[0.06] rounded-[11px]" data-name="Bottom" style={{ maskImage: `url('${imgBottom}')` }}>
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0px_0px_0px_1px_black]" />
    </div>
  );
}

function Border() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] inset-0 opacity-[0.04] rounded-[11px]" data-name="Border">
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0px_0px_0px_1px_black]" />
    </div>
  );
}

function LinkLight() {
  return (
    <a className="block cursor-pointer h-[38px] relative shrink-0 w-[140px]" data-name="Link - Light" href="https://www.framer.com/">
      <Backdrop />
      <Content />
      <Bottom4 />
      <Border />
    </a>
  );
}

function Container70() {
  return (
    <div className="absolute bottom-[2119.41px] content-stretch flex items-start justify-end left-0 p-[20px] w-[1440px]" data-name="Container">
      <LinkLight />
    </div>
  );
}

export default function Component1440WDark() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="1440w dark">
      <Container68 />
      <Container70 />
      <Background1 />
    </div>
  );
}