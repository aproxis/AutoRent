import svgPaths from "./svg-5fcqs6bp1o";
import imgPhoto from "figma:asset/3df6847c59893c8f546de376b44152c08fb7403f.png";
import imgPhoto1 from "figma:asset/db29212837496472b7a9bfb8dc7b1c03f357cb19.png";
import imgPhoto2 from "figma:asset/32271b1393a715c681633f14bb02580033f606bf.png";
import imgPhoto3 from "figma:asset/047f7ee8e422a87a7dc7712275913670a63a8b12.png";
import imgPhoto4 from "figma:asset/96f916a170b06185f0cf4b6c78ab65cfb9c737bd.png";
import imgPhoto5 from "figma:asset/1715b889824bcd631c08a497ce5b989a542b077e.png";
import imgPhoto6 from "figma:asset/5a47ee98c752b8a673e0b63593c1de245f0cd3ae.png";
import imgFrontViewOfRedCar from "figma:asset/f1c6d892f397e408dcf69a1606786f71d2994014.png";
import imgViewFromInsideACarLookingForwardShowingAPersonDrivingDownATreeLinedStreet from "figma:asset/871abb869dd0fbe7661234806805dbd606e8992f.png";
import { imgBottom } from "./svg-lyv7s";

function Component() {
  return (
    <div className="content-stretch flex items-start justify-center px-0 py-[0.5px] relative shrink-0" data-name="Component 1">
      <a className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-center text-nowrap" href="https://drivoxe.framer.website/">
        <p className="cursor-pointer leading-[24px] text-[20px]">HOME</p>
      </a>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 4">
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
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[20px] text-center text-nowrap">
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

function Heading5() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[20px] text-center text-nowrap">
        <p className="leading-[24px]">CARS</p>
      </div>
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

function Breadcrumb() {
  return (
    <div className="content-stretch flex gap-[10px] h-[24px] items-center justify-center overflow-clip pb-px pt-0 px-0 relative shrink-0 w-[804px]" data-name="Breadcrumb">
      <HomeAboutUs />
      <HomeAboutUs1 />
      <HomeAboutUs2 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#222] text-[56px] text-center text-nowrap">
        <p className="leading-[56px]">Our Impressive Fleet</p>
      </div>
    </div>
  );
}

function OurImpressiveFleet() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[938px]" data-name="Our Impressive Fleet">
      <Heading />
    </div>
  );
}

function Title() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full" data-name="Title">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[22px] items-center max-w-[inherit] px-[50px] py-0 relative w-full">
          <Breadcrumb />
          <OurImpressiveFleet />
        </div>
      </div>
    </div>
  );
}

function Photo() {
  return (
    <div className="h-[400px] min-h-[400px] relative shrink-0 w-full" data-name="Photo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[100.02%] left-0 max-w-none top-[-0.01%] w-full" src={imgPhoto} />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[56px] grow items-center min-h-px min-w-px pb-0 pt-[140px] px-0 relative shrink-0" data-name="Container">
      <Title />
      <Photo />
    </div>
  );
}

function HeaderHeader() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 right-0 top-0" data-name="Header - Header">
      <Container />
    </div>
  );
}

function Photo1() {
  return (
    <div className="h-[204px] min-h-[204px] relative shrink-0 w-full" data-name="Photo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[103.1%] left-0 max-w-none top-[-1.55%] w-full" src={imgPhoto1} />
      </div>
    </div>
  );
}

function AudiA4SedanHeading() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.69px] pt-0 px-0 relative shrink-0 w-full" data-name="Audi A4 Sedan → Heading 3">
      <a className="cursor-pointer flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[28.8px] relative shrink-0 text-[#222] text-[0px] text-[24px] w-full" href="https://drivoxe.framer.website/cars-detail/ford-mustang-convertible">
        <p className="mb-0">{`Ford - Mustang `}</p>
        <p>Convertible</p>
      </a>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[16px] text-nowrap">
        <p className="leading-[22.4px]">Starting at</p>
      </div>
    </div>
  );
}

function StartingAt() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] relative shrink-0" data-name="Starting at">
      <Container1 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-0 px-0 relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#222] text-[24px] text-nowrap">
        <p className="leading-[28.8px]">$59/day</p>
      </div>
    </div>
  );
}

function Component49Day() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] relative shrink-0" data-name="49/day">
      <Heading2 />
    </div>
  );
}

function Price() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pb-[0.01px] pt-0 px-0 relative shrink-0" data-name="Price">
      <StartingAt />
      <Component49Day />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap text-white">
        <p className="leading-[22.4px]">View</p>
      </div>
    </div>
  );
}

function SignUp() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sign up">
      <Container2 />
    </div>
  );
}

function Filled() {
  return (
    <div className="bg-[#fd3b3b] content-stretch flex items-center justify-center pb-[10px] pt-[9px] px-[26px] relative rounded-[32px] shrink-0" data-name="Filled">
      <SignUp />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Filled />
    </div>
  );
}

function Bottom() {
  return (
    <div className="h-[52.2px] relative shrink-0 w-full" data-name="Bottom">
      <div className="flex flex-row items-end size-full">
        <div className="content-stretch flex items-end justify-between relative size-full">
          <Price />
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-between min-h-px min-w-px relative shrink-0 w-full" data-name="Text">
      <AudiA4SedanHeading />
      <Bottom />
    </div>
  );
}

function Container4() {
  return (
    <div className="basis-0 bg-[#f8f8f8] grow h-[406px] min-h-px min-w-px relative rounded-[10px] shrink-0" data-name="Container">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[30.9px] items-start pb-[24px] pt-[12px] px-[12px] relative size-full">
          <Photo1 />
          <Text />
        </div>
      </div>
    </div>
  );
}

function LinkMain() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-full" data-name="Link - Main">
      <Container4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[0_689.34px_430px_0] items-start" data-name="Container">
      <LinkMain />
    </div>
  );
}

function Photo2() {
  return (
    <div className="h-[204px] min-h-[204px] relative shrink-0 w-full" data-name="Photo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[103.11%] left-0 max-w-none top-[-1.55%] w-full" src={imgPhoto2} />
      </div>
    </div>
  );
}

function AudiA4SedanHeading1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-0 px-0 relative shrink-0 w-full" data-name="Audi A4 Sedan → Heading 3">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#222] text-[24px] text-left w-full" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[28.8px]">Audi A4 Sedan</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[16px] text-left text-nowrap">
        <p className="leading-[22.4px]">Starting at</p>
      </div>
    </div>
  );
}

function StartingAt1() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] relative shrink-0" data-name="Starting at">
      <Container6 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-0 px-0 relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#222] text-[24px] text-left text-nowrap">
        <p className="leading-[28.8px]">$49/day</p>
      </div>
    </div>
  );
}

function Component49Day1() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] relative shrink-0" data-name="49/day">
      <Heading6 />
    </div>
  );
}

function Price1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pb-[0.01px] pt-0 px-0 relative shrink-0" data-name="Price">
      <StartingAt1 />
      <Component49Day1 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-left text-nowrap text-white">
        <p className="leading-[22.4px]">View</p>
      </div>
    </div>
  );
}

function SignUp1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sign up">
      <Container7 />
    </div>
  );
}

function Filled1() {
  return (
    <div className="bg-[#fd3b3b] content-stretch flex items-center justify-center pb-[10px] pt-[9px] px-[26px] relative rounded-[32px] shrink-0" data-name="Filled">
      <SignUp1 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Filled1 />
    </div>
  );
}

function Bottom1() {
  return (
    <div className="content-stretch flex h-[52.2px] items-end justify-between relative shrink-0 w-full" data-name="Bottom">
      <Price1 />
      <Container8 />
    </div>
  );
}

function Text1() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-between min-h-px min-w-px relative shrink-0 w-full" data-name="Text">
      <AudiA4SedanHeading1 />
      <Bottom1 />
    </div>
  );
}

function Container9() {
  return (
    <div className="basis-0 bg-[#f8f8f8] grow h-[406px] min-h-px min-w-px relative rounded-[10px] shrink-0" data-name="Container">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[31px] items-start pb-[24px] pt-[12px] px-[12px] relative size-full">
          <Photo2 />
          <Text1 />
        </div>
      </div>
    </div>
  );
}

function LinkMain1() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center overflow-clip p-0 relative shrink-0 w-full" data-name="Link - Main" href="https://drivoxe.framer.website/cars-detail/audi-a4-sedan">
      <Container9 />
    </a>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[0_344.67px_430px_344.66px] items-start" data-name="Container">
      <LinkMain1 />
    </div>
  );
}

function Photo3() {
  return (
    <div className="h-[204px] min-h-[204px] relative shrink-0 w-full" data-name="Photo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[103.1%] left-0 max-w-none top-[-1.55%] w-full" src={imgPhoto3} />
      </div>
    </div>
  );
}

function AudiA4SedanHeading2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-0 px-0 relative shrink-0 w-full" data-name="Audi A4 Sedan → Heading 3">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#222] text-[24px] text-left w-full" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[28.8px]">BMW X5 SUV</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[16px] text-left text-nowrap">
        <p className="leading-[22.4px]">Starting at</p>
      </div>
    </div>
  );
}

function StartingAt2() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] relative shrink-0" data-name="Starting at">
      <Container11 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-0 px-0 relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#222] text-[24px] text-left text-nowrap">
        <p className="leading-[28.8px]">$79/day</p>
      </div>
    </div>
  );
}

function Component49Day2() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] relative shrink-0" data-name="49/day">
      <Heading7 />
    </div>
  );
}

function Price2() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pb-[0.01px] pt-0 px-0 relative shrink-0" data-name="Price">
      <StartingAt2 />
      <Component49Day2 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-left text-nowrap text-white">
        <p className="leading-[22.4px]">View</p>
      </div>
    </div>
  );
}

function SignUp2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sign up">
      <Container12 />
    </div>
  );
}

function Filled2() {
  return (
    <div className="bg-[#fd3b3b] content-stretch flex items-center justify-center pb-[10px] pt-[9px] px-[26px] relative rounded-[32px] shrink-0" data-name="Filled">
      <SignUp2 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Filled2 />
    </div>
  );
}

function Bottom2() {
  return (
    <div className="h-[52.2px] relative shrink-0 w-full" data-name="Bottom">
      <div className="flex flex-row items-end size-full">
        <div className="content-stretch flex items-end justify-between pl-0 pr-[0.01px] py-0 relative size-full">
          <Price2 />
          <Container13 />
        </div>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-between min-h-px min-w-px relative shrink-0 w-full" data-name="Text">
      <AudiA4SedanHeading2 />
      <Bottom2 />
    </div>
  );
}

function Container14() {
  return (
    <div className="basis-0 bg-[#f8f8f8] grow h-[406px] min-h-px min-w-px relative rounded-[10px] shrink-0" data-name="Container">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[31px] items-start pb-[24px] pt-[12px] px-[12px] relative size-full">
          <Photo3 />
          <Text2 />
        </div>
      </div>
    </div>
  );
}

function LinkMain2() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center overflow-clip p-0 relative shrink-0 w-full" data-name="Link - Main" href="https://drivoxe.framer.website/cars-detail/bmw-x5-suv">
      <Container14 />
    </a>
  );
}

function Container15() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[0_0.01px_430px_689.33px] items-start" data-name="Container">
      <LinkMain2 />
    </div>
  );
}

function Photo4() {
  return (
    <div className="h-[204px] min-h-[204px] relative shrink-0 w-full" data-name="Photo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[103.1%] left-0 max-w-none top-[-1.55%] w-full" src={imgPhoto4} />
      </div>
    </div>
  );
}

function AudiA4SedanHeading3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.69px] pt-0 px-0 relative shrink-0 w-full" data-name="Audi A4 Sedan → Heading 3">
      <div className="cursor-pointer flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[28.8px] relative shrink-0 text-[#222] text-[24px] text-left w-full" role="link" tabIndex="0">
        <p className="mb-0">Mercedes-</p>
        <p>Benz-C Coupe</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[16px] text-left text-nowrap">
        <p className="leading-[22.4px]">Starting at</p>
      </div>
    </div>
  );
}

function StartingAt3() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] relative shrink-0" data-name="Starting at">
      <Container16 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-0 px-0 relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#222] text-[24px] text-left text-nowrap">
        <p className="leading-[28.8px]">$69/day</p>
      </div>
    </div>
  );
}

function Component49Day3() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] relative shrink-0" data-name="49/day">
      <Heading8 />
    </div>
  );
}

function Price3() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pb-[0.01px] pt-0 px-0 relative shrink-0" data-name="Price">
      <StartingAt3 />
      <Component49Day3 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-left text-nowrap text-white">
        <p className="leading-[22.4px]">View</p>
      </div>
    </div>
  );
}

function SignUp3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sign up">
      <Container17 />
    </div>
  );
}

function Filled3() {
  return (
    <div className="bg-[#fd3b3b] content-stretch flex items-center justify-center pb-[10px] pt-[9px] px-[26px] relative rounded-[32px] shrink-0" data-name="Filled">
      <SignUp3 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Filled3 />
    </div>
  );
}

function Bottom3() {
  return (
    <div className="h-[52.2px] relative shrink-0 w-full" data-name="Bottom">
      <div className="flex flex-row items-end size-full">
        <div className="content-stretch flex items-end justify-between relative size-full">
          <Price3 />
          <Container18 />
        </div>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-between min-h-px min-w-px relative shrink-0 w-full" data-name="Text">
      <AudiA4SedanHeading3 />
      <Bottom3 />
    </div>
  );
}

function Container19() {
  return (
    <div className="basis-0 bg-[#f8f8f8] grow h-[406px] min-h-px min-w-px relative rounded-[10px] shrink-0" data-name="Container">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[30.9px] items-start pb-[24px] pt-[12px] px-[12px] relative size-full">
          <Photo4 />
          <Text3 />
        </div>
      </div>
    </div>
  );
}

function LinkMain3() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center overflow-clip p-0 relative shrink-0 w-full" data-name="Link - Main" href="https://drivoxe.framer.website/cars-detail/mercedes-benz-c-class-coupe">
      <Container19 />
    </a>
  );
}

function Container20() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[430px_689.34px_0_0] items-start" data-name="Container">
      <LinkMain3 />
    </div>
  );
}

function Photo5() {
  return (
    <div className="h-[204px] min-h-[204px] relative shrink-0 w-full" data-name="Photo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[103.11%] left-0 max-w-none top-[-1.55%] w-full" src={imgPhoto5} />
      </div>
    </div>
  );
}

function AudiA4SedanHeading4() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.69px] pt-0 px-0 relative shrink-0 w-full" data-name="Audi A4 Sedan → Heading 3">
      <div className="cursor-pointer flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[28.8px] relative shrink-0 text-[#222] text-[24px] text-left w-full" role="link" tabIndex="0">
        <p className="mb-0">{`Toyota - `}</p>
        <p>Camry Hybrid</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[16px] text-left text-nowrap">
        <p className="leading-[22.4px]">Starting at</p>
      </div>
    </div>
  );
}

function StartingAt4() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] relative shrink-0" data-name="Starting at">
      <Container21 />
    </div>
  );
}

function Heading9() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-0 px-0 relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#222] text-[24px] text-left text-nowrap">
        <p className="leading-[28.8px]">$39/day</p>
      </div>
    </div>
  );
}

function Component49Day4() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] relative shrink-0" data-name="49/day">
      <Heading9 />
    </div>
  );
}

function Price4() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pb-[0.01px] pt-0 px-0 relative shrink-0" data-name="Price">
      <StartingAt4 />
      <Component49Day4 />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-left text-nowrap text-white">
        <p className="leading-[22.4px]">View</p>
      </div>
    </div>
  );
}

function SignUp4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sign up">
      <Container22 />
    </div>
  );
}

function Filled4() {
  return (
    <div className="bg-[#fd3b3b] content-stretch flex items-center justify-center pb-[10px] pt-[9px] px-[26px] relative rounded-[32px] shrink-0" data-name="Filled">
      <SignUp4 />
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Filled4 />
    </div>
  );
}

function Bottom4() {
  return (
    <div className="content-stretch flex h-[52.2px] items-end justify-between relative shrink-0 w-full" data-name="Bottom">
      <Price4 />
      <Container23 />
    </div>
  );
}

function Text4() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-between min-h-px min-w-px relative shrink-0 w-full" data-name="Text">
      <AudiA4SedanHeading4 />
      <Bottom4 />
    </div>
  );
}

function Container24() {
  return (
    <div className="basis-0 bg-[#f8f8f8] grow h-[406px] min-h-px min-w-px relative rounded-[10px] shrink-0" data-name="Container">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[30.9px] items-start pb-[24px] pt-[12px] px-[12px] relative size-full">
          <Photo5 />
          <Text4 />
        </div>
      </div>
    </div>
  );
}

function LinkMain4() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center overflow-clip p-0 relative shrink-0 w-full" data-name="Link - Main" href="https://drivoxe.framer.website/cars-detail/toyota-camry-hybrid">
      <Container24 />
    </a>
  );
}

function Container25() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[430px_344.67px_0_344.66px] items-start" data-name="Container">
      <LinkMain4 />
    </div>
  );
}

function Photo6() {
  return (
    <div className="h-[204px] min-h-[204px] relative shrink-0 w-full" data-name="Photo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[103.1%] left-0 max-w-none top-[-1.55%] w-full" src={imgPhoto6} />
      </div>
    </div>
  );
}

function AudiA4SedanHeading5() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-0 px-0 relative shrink-0 w-full" data-name="Audi A4 Sedan → Heading 3">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#222] text-[24px] text-left w-full" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[28.8px]">Tesla - Model 3</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[16px] text-left text-nowrap">
        <p className="leading-[22.4px]">Starting at</p>
      </div>
    </div>
  );
}

function StartingAt5() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] relative shrink-0" data-name="Starting at">
      <Container26 />
    </div>
  );
}

function Heading10() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-0 px-0 relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Syne:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#222] text-[24px] text-left text-nowrap">
        <p className="leading-[28.8px]">$99/day</p>
      </div>
    </div>
  );
}

function Component49Day5() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] relative shrink-0" data-name="49/day">
      <Heading10 />
    </div>
  );
}

function Price5() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pb-[0.01px] pt-0 px-0 relative shrink-0" data-name="Price">
      <StartingAt5 />
      <Component49Day5 />
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-left text-nowrap text-white">
        <p className="leading-[22.4px]">View</p>
      </div>
    </div>
  );
}

function SignUp5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sign up">
      <Container27 />
    </div>
  );
}

function Filled5() {
  return (
    <div className="bg-[#fd3b3b] content-stretch flex items-center justify-center pb-[10px] pt-[9px] px-[26px] relative rounded-[32px] shrink-0" data-name="Filled">
      <SignUp5 />
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Filled5 />
    </div>
  );
}

function Bottom5() {
  return (
    <div className="h-[52.2px] relative shrink-0 w-full" data-name="Bottom">
      <div className="flex flex-row items-end size-full">
        <div className="content-stretch flex items-end justify-between pl-0 pr-[0.01px] py-0 relative size-full">
          <Price5 />
          <Container28 />
        </div>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-between min-h-px min-w-px relative shrink-0 w-full" data-name="Text">
      <AudiA4SedanHeading5 />
      <Bottom5 />
    </div>
  );
}

function Container29() {
  return (
    <div className="basis-0 bg-[#f8f8f8] grow h-[406px] min-h-px min-w-px relative rounded-[10px] shrink-0" data-name="Container">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[31px] items-start pb-[24px] pt-[12px] px-[12px] relative size-full">
          <Photo6 />
          <Text5 />
        </div>
      </div>
    </div>
  );
}

function LinkMain5() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center overflow-clip p-0 relative shrink-0 w-full" data-name="Link - Main" href="https://drivoxe.framer.website/cars-detail/tesla-model-3">
      <Container29 />
    </a>
  );
}

function Container30() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[430px_0.01px_0_689.33px] items-start" data-name="Container">
      <LinkMain5 />
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap text-white">
        <p className="leading-[22.4px]">Load More</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container31 />
    </div>
  );
}

function Default() {
  return (
    <div className="bg-[#222] content-stretch flex h-[40px] items-center justify-center pb-[8.8px] pt-[7.8px] px-[50px] relative rounded-[10px] shrink-0" data-name="Default">
      <Container32 />
    </div>
  );
}

function Container33() {
  return (
    <div className="absolute bottom-[-80px] content-stretch flex flex-col items-start left-[410.77px]" data-name="Container">
      <Default />
    </div>
  );
}

function Article() {
  return (
    <div className="h-[836px] relative shrink-0 w-[1010px]" data-name="Article">
      <Container5 />
      <Container10 />
      <Container15 />
      <Container20 />
      <Container25 />
      <Container30 />
      <Container33 />
    </div>
  );
}

function PopularCarsHeading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Popular Cars → Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[20px] w-full">
        <p className="leading-[24px]">POPULAR CARS</p>
      </div>
    </div>
  );
}

function AWhiteCar() {
  return (
    <div className="absolute inset-0 rounded-[10px]" data-name="a white car">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[10px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgPhoto1} />
      </div>
    </div>
  );
}

function Photo7() {
  return (
    <div className="h-[83px] relative rounded-[10px] shrink-0 w-[104px]" data-name="Photo">
      <AWhiteCar />
    </div>
  );
}

function ToyotaCamryHybrid() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.605px] pt-0 px-0 relative shrink-0 w-full" data-name="Toyota Camry Hybrid">
      <a className="cursor-pointer flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[22.4px] relative shrink-0 text-[#222] text-[0px] text-[16px] text-nowrap" href="https://drivoxe.framer.website/cars-detail/ford-mustang-convertible">
        <p className="mb-0">{`Ford - Mustang `}</p>
        <p>Convertible</p>
      </a>
    </div>
  );
}

function Component39Day() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="$39/day">
      <a className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-nowrap" href="https://drivoxe.framer.website/cars-detail/ford-mustang-convertible">
        <p className="cursor-pointer leading-[22.4px] text-[16px]">$59/day</p>
      </a>
    </div>
  );
}

function Text6() {
  return (
    <div className="content-stretch flex flex-col gap-[7px] items-start min-w-[160px] relative shrink-0" data-name="Text">
      <ToyotaCamryHybrid />
      <Component39Day />
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Photo7 />
      <Text6 />
    </div>
  );
}

function LinkPopularCar() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-full" data-name="Link - Popular Car">
      <Container34 />
    </div>
  );
}

function FrontViewOfBlackCar() {
  return (
    <div className="absolute inset-0 rounded-[10px]" data-name="front view of black car">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[10px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgPhoto3} />
      </div>
    </div>
  );
}

function Photo8() {
  return (
    <div className="h-[83px] relative rounded-[10px] shrink-0 w-[104px]" data-name="Photo">
      <FrontViewOfBlackCar />
    </div>
  );
}

function ToyotaCamryHybrid1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Toyota Camry Hybrid">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">BMW X5 SUV</p>
      </div>
    </div>
  );
}

function Component39Day1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="$39/day">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">$79/day</p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="content-stretch flex flex-col gap-[7px] items-start min-w-[160px] relative shrink-0" data-name="Text">
      <ToyotaCamryHybrid1 />
      <Component39Day1 />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Photo8 />
      <Text7 />
    </div>
  );
}

function LinkPopularCar1() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center overflow-clip p-0 relative shrink-0 w-full" data-name="Link - Popular Car" href="https://drivoxe.framer.website/cars-detail/bmw-x5-suv">
      <Container35 />
    </a>
  );
}

function FrontViewOfWhiteCar() {
  return (
    <div className="absolute inset-0 rounded-[10px]" data-name="front view of white car">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[10px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgPhoto4} />
      </div>
    </div>
  );
}

function Photo9() {
  return (
    <div className="h-[83px] relative rounded-[10px] shrink-0 w-[104px]" data-name="Photo">
      <FrontViewOfWhiteCar />
    </div>
  );
}

function ToyotaCamryHybrid2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.605px] pt-0 px-0 relative shrink-0 w-full" data-name="Toyota Camry Hybrid">
      <div className="cursor-pointer flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[22.4px] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="mb-0">{`Mercedes-Benz-C `}</p>
        <p>Coupe</p>
      </div>
    </div>
  );
}

function Component39Day2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="$39/day">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">$69/day</p>
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="content-stretch flex flex-col gap-[7px] items-start relative shrink-0" data-name="Text">
      <ToyotaCamryHybrid2 />
      <Component39Day2 />
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Photo9 />
      <Text8 />
    </div>
  );
}

function LinkPopularCar2() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center overflow-clip p-0 relative shrink-0 w-full" data-name="Link - Popular Car" href="https://drivoxe.framer.website/cars-detail/mercedes-benz-c-class-coupe">
      <Container36 />
    </a>
  );
}

function FrontViewOfRedCar() {
  return (
    <div className="absolute inset-0 rounded-[10px]" data-name="front view of red car">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[10px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgFrontViewOfRedCar} />
      </div>
    </div>
  );
}

function Photo10() {
  return (
    <div className="h-[83px] relative rounded-[10px] shrink-0 w-[104px]" data-name="Photo">
      <FrontViewOfRedCar />
    </div>
  );
}

function ToyotaCamryHybrid3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.605px] pt-0 px-0 relative shrink-0 w-full" data-name="Toyota Camry Hybrid">
      <div className="cursor-pointer flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[22.4px] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="mb-0">{`Porsche - 911 `}</p>
        <p>Carrera</p>
      </div>
    </div>
  );
}

function Component39Day3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="$39/day">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[16px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">$129/day</p>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="content-stretch flex flex-col gap-[7px] items-start min-w-[160px] relative shrink-0" data-name="Text">
      <ToyotaCamryHybrid3 />
      <Component39Day3 />
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Photo10 />
      <Text9 />
    </div>
  );
}

function LinkPopularCar3() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center overflow-clip p-0 relative shrink-0 w-full" data-name="Link - Popular Car" href="https://drivoxe.framer.website/cars-detail/porsche-911-carrera">
      <Container37 />
    </a>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-name="Container">
      <LinkPopularCar />
      <LinkPopularCar1 />
      <LinkPopularCar2 />
      <LinkPopularCar3 />
    </div>
  );
}

function PopularCars() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Popular Cars">
      <PopularCarsHeading />
      <Container38 />
    </div>
  );
}

function CategoriesHeading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Categories → Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#7a7a7a] text-[20px] w-full">
        <p className="leading-[24px]">CATEGORIES</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#fd3b3b] text-[16px] text-nowrap">
        <p className="leading-[22.4px]">All Categories</p>
      </div>
    </div>
  );
}

function Hatchback() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Hatchback">
      <Container39 />
    </div>
  );
}

function Component2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Component 1">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-nowrap">
        <a className="block cursor-pointer leading-[22.4px] text-[16px]" href="https://drivoxe.framer.website/cars/suv">
          SUV
        </a>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Component2 />
    </div>
  );
}

function Coupe() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Coupe">
      <Container40 />
    </div>
  );
}

function Component3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Component 1">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-nowrap">
        <a className="block cursor-pointer leading-[22.4px] text-[16px]" href="https://drivoxe.framer.website/cars/convertible">
          Convertible
        </a>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Component3 />
    </div>
  );
}

function StationWagon() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Station Wagon">
      <Container41 />
    </div>
  );
}

function Left() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0" data-name="Left">
      <Hatchback />
      <Coupe />
      <StationWagon />
    </div>
  );
}

function Component4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Component 1">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-nowrap">
        <a className="block cursor-pointer leading-[22.4px] text-[16px]" href="https://drivoxe.framer.website/cars/coupe">
          Coupe
        </a>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Component4 />
    </div>
  );
}

function CityCar() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="City Car">
      <Container42 />
    </div>
  );
}

function Component5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Component 1">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-nowrap">
        <a className="block cursor-pointer leading-[22.4px] text-[16px]" href="https://drivoxe.framer.website/cars/sports-car">
          Sports Car
        </a>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Component5 />
    </div>
  );
}

function Vintage() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Vintage">
      <Container43 />
    </div>
  );
}

function Component6() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Component 1">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-nowrap">
        <a className="block cursor-pointer leading-[22.4px] text-[16px]" href="https://drivoxe.framer.website/cars/sedan">
          Sedan
        </a>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Component6 />
    </div>
  );
}

function Sedan() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sedan">
      <Container44 />
    </div>
  );
}

function Right() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0" data-name="Right">
      <CityCar />
      <Vintage />
      <Sedan />
    </div>
  );
}

function Cars() {
  return (
    <div className="content-stretch flex gap-[80px] items-start relative shrink-0 w-full" data-name="Cars">
      <Left />
      <Right />
    </div>
  );
}

function Categories() {
  return (
    <div className="content-stretch flex flex-col gap-[23px] items-start relative shrink-0 w-full" data-name="Categories">
      <CategoriesHeading />
      <Cars />
    </div>
  );
}

function SideBar() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start max-w-[280px] relative shrink-0 w-[280px]" data-name="Side Bar">
      <PopularCars />
      <Categories />
    </div>
  );
}

function SectionContainer() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full" data-name="Section - Container">
      <div className="flex flex-row justify-center max-w-[inherit] size-full">
        <div className="content-stretch flex gap-[50px] items-start justify-center max-w-[inherit] px-[50px] py-[80px] relative w-full">
          <Article />
          <SideBar />
        </div>
      </div>
    </div>
  );
}

function Cars1() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-0 pb-[100px] pt-0 px-0 right-0 top-[698px]" data-name="Cars">
      <SectionContainer />
    </div>
  );
}

function Top() {
  return <div className="absolute h-[80px] left-0 right-0 top-0" data-name="Top" />;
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

function Title1() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0 w-[507px]" data-name="Title">
      <DontMissAThingHeading />
      <SubscribeToOurNewsletterForExclusiveDealsAndUpdates />
    </div>
  );
}

function Container45() {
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
          <Container45 />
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

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap text-white">
        <p className="leading-[22.4px]">Submit</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container46 />
    </div>
  );
}

function ButtonDefault() {
  return (
    <div className="bg-[#222] relative rounded-[32px] shrink-0 w-full" data-name="Button - Default">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[10px] pt-[9px] px-[32px] relative w-full">
          <Container47 />
        </div>
      </div>
    </div>
  );
}

function Container48() {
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
      <Container48 />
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
    <div className="content-stretch flex flex-col gap-[56px] items-center max-w-[550px] min-w-[550px] relative shrink-0" data-name="Email form">
      <Title1 />
      <Newsletter />
    </div>
  );
}

function Heading11() {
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
      <Heading11 />
    </div>
  );
}

function Container49() {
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
      <Container49 />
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

function Container50() {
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
      <Container50 />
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

function Container51() {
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
      <Container51 />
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
    <div className="content-stretch flex flex-col gap-[17.99px] items-start relative shrink-0 w-[150px]" data-name="Menu 1">
      <QuickLink />
      <Menu />
    </div>
  );
}

function Heading12() {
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
      <Heading12 />
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px] text-[16px]">Cars</p>
      </div>
    </div>
  );
}

function Home3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container52 />
    </div>
  );
}

function LinkFooter3() {
  return (
    <a className="content-stretch cursor-pointer flex items-center p-0 relative shrink-0 w-full" data-name="Link - Footer" href="https://drivoxe.framer.website/cars">
      <Home3 />
    </a>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[100px]" data-name="Container">
      <LinkFooter3 />
    </div>
  );
}

function Container54() {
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
      <Container54 />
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

function Container55() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[100px]" data-name="Container">
      <LinkFooter4 />
    </div>
  );
}

function Menu4() {
  return (
    <div className="content-stretch flex flex-col gap-[11px] items-start relative shrink-0" data-name="Menu">
      <Container53 />
      <Container55 />
    </div>
  );
}

function Menu2() {
  return (
    <div className="content-stretch flex flex-col gap-[17.99px] items-start relative shrink-0 w-[140px]" data-name="Menu 2">
      <TheCars />
      <Menu4 />
    </div>
  );
}

function Heading13() {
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
      <Heading13 />
    </div>
  );
}

function Container56() {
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
      <Container56 />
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

function Container57() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[100px]" data-name="Container">
      <LinkFooter5 />
    </div>
  );
}

function Container58() {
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
      <Container58 />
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

function Container59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[100px]" data-name="Container">
      <LinkFooter6 />
    </div>
  );
}

function Container60() {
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
      <Container60 />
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

function Container61() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[100px]" data-name="Container">
      <LinkFooter7 />
    </div>
  );
}

function Menu5() {
  return (
    <div className="content-stretch flex flex-col gap-[11px] items-start relative shrink-0" data-name="Menu">
      <Container57 />
      <Container59 />
      <Container61 />
    </div>
  );
}

function Menu3() {
  return (
    <div className="content-stretch flex flex-col gap-[17.99px] items-start relative shrink-0 w-[171px]" data-name="Menu 3">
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

function Container62() {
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
      <Container62 />
    </div>
  );
}

function Menu6() {
  return (
    <div className="content-stretch flex flex-col gap-[54.99px] items-start min-w-[510.2799987792969px] relative shrink-0" data-name="Menu">
      <FooterMenu />
      <Copyright2023GoCarAllRightsReserved />
    </div>
  );
}

function Component1() {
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
      <Component1 />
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
    <a className="basis-0 bg-[#fd3b3b] content-stretch cursor-pointer flex flex-col grow items-center justify-center min-h-px min-w-px p-0 relative rounded-[100px] shrink-0 w-full" data-name="Link - Scroll to top" href="https://drivoxe.framer.website/cars#top">
      <MaskGroup />
    </a>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 size-[36px]" data-name="Container">
      <LinkScrollToTop />
    </div>
  );
}

function Right1() {
  return (
    <div className="content-stretch flex h-[211.81px] items-end justify-between relative shrink-0" data-name="Right">
      <Menu6 />
      <Container63 />
    </div>
  );
}

function Container64() {
  return (
    <div className="content-stretch flex items-end justify-between max-w-[1440px] pb-[56px] pt-0 px-[50px] relative shrink-0" data-name="Container">
      <EmailForm />
      <Right1 />
    </div>
  );
}

function FooterDesktop() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 pb-0 pt-[40px] px-0 right-[243.72px] top-[2226px]" data-name="Footer - Desktop">
      <BackgroundFooter />
      <Container64 />
    </div>
  );
}

function ViewFromInsideACarLookingForwardShowingAPersonDrivingDownATreeLinedStreet() {
  return (
    <div className="absolute inset-0 rounded-[30px]" data-name="View from inside a car looking forward, showing a person driving down a tree-lined street">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[30px]">
        <img alt="" className="absolute h-full left-[-4.12%] max-w-none top-0 w-[108.24%]" src={imgViewFromInsideACarLookingForwardShowingAPersonDrivingDownATreeLinedStreet} />
      </div>
    </div>
  );
}

function Heading14() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[20px] text-nowrap text-right text-white">
        <p className="leading-[24px]">Find Your Perfect Ride</p>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Heading14 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="font-['Syne:Bold',sans-serif] font-bold h-[112px] leading-[0] relative shrink-0 text-[56px] text-right text-white w-full" data-name="Heading 1">
      <div className="absolute flex flex-col h-[56px] justify-center right-[-13.87px] top-[27.5px] translate-y-[-50%] w-[852.696px]">
        <p className="leading-[56px]">{`Explore Our Fleet and Book `}</p>
      </div>
      <div className="absolute flex flex-col h-[56px] justify-center right-[-0.34px] top-[83.5px] translate-y-[-50%] w-[711.319px]">
        <p className="leading-[56px]">Your Dream Car Today!</p>
      </div>
    </div>
  );
}

function ReadyToGo() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[928px]" data-name="Ready to Go?">
      <Heading1 />
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-nowrap text-white" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">Let’s Drive with Us</p>
      </div>
    </div>
  );
}

function SignUp6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sign up">
      <Container66 />
    </div>
  );
}

function LinkFillWithArrow() {
  return (
    <a className="basis-0 bg-[#fd3b3b] cursor-pointer grow min-h-px min-w-px relative rounded-[32px] shrink-0 w-full" data-name="Link - Fill with arrow" href="https://drivoxe.framer.website/contact">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[8.79px] pt-[7.8px] px-[32px] relative size-full">
          <SignUp6 />
        </div>
      </div>
    </a>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-start justify-center relative shrink-0 w-[230px]" data-name="Container">
      <LinkFillWithArrow />
    </div>
  );
}

function Container68() {
  return (
    <div className="h-[432px] relative rounded-[30px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col gap-[30px] items-end pl-[100px] pr-[80px] py-[80px] relative size-full">
          <ViewFromInsideACarLookingForwardShowingAPersonDrivingDownATreeLinedStreet />
          <Container65 />
          <ReadyToGo />
          <Container67 />
        </div>
      </div>
    </div>
  );
}

function CtaSection() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-0 max-w-[1440px] px-[50px] py-0 right-0 top-[1794px]" data-name="CTA Section">
      <Container68 />
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-white h-[2570px] min-h-[900px] overflow-clip relative shrink-0 w-full" data-name="Background">
      <HeaderHeader />
      <Cars1 />
      <Top />
      <div className="absolute left-1/2 size-[0.01px] top-[1794px] translate-x-[-50%]" data-name="Rectangle" />
      <FooterDesktop />
      <CtaSection />
    </div>
  );
}

function Component7() {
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
      <Component7 />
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

function Container69() {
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
      <Container69 />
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

function Container70() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[67px]" data-name="Container">
      <LinkNavigation />
    </div>
  );
}

function Container71() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#222] text-[0px] text-left text-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px] text-[16px]">Cars</p>
      </div>
    </div>
  );
}

function Home9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="HOME">
      <Container71 />
    </div>
  );
}

function LinkNavigation1() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center p-0 relative shrink-0 w-full" data-name="Link - Navigation" href="https://drivoxe.framer.website/cars">
      <Home9 />
    </a>
  );
}

function Container72() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[45px]" data-name="Container">
      <LinkNavigation1 />
    </div>
  );
}

function Container73() {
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
      <Container73 />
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

function Container74() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[51px]" data-name="Container">
      <LinkNavigation2 />
    </div>
  );
}

function Container75() {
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
      <Container75 />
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

function Container76() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[56px]" data-name="Container">
      <LinkNavigation3 />
    </div>
  );
}

function Menu7() {
  return (
    <div className="content-stretch flex gap-[64px] items-start relative shrink-0" data-name="Menu">
      <Container70 />
      <Container72 />
      <Container74 />
      <Container76 />
    </div>
  );
}

function Container77() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Syne:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-nowrap text-white" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[22.4px]">Contact</p>
      </div>
    </div>
  );
}

function SignUp7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sign up">
      <Container77 />
    </div>
  );
}

function LinkFillWithArrow1() {
  return (
    <a className="basis-0 bg-[#fd3b3b] cursor-pointer grow min-h-px min-w-px relative rounded-[32px] shrink-0 w-full" data-name="Link - Fill with arrow" href="https://drivoxe.framer.website/contact">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[8.8px] pt-[7.8px] px-[32px] relative size-full">
          <SignUp7 />
        </div>
      </div>
    </a>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-start justify-center relative shrink-0 w-[132px]" data-name="Container">
      <LinkFillWithArrow1 />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center justify-center pl-0 pr-[4px] py-0 relative shrink-0" data-name="Button">
      <Container78 />
    </div>
  );
}

function Component8() {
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
      <Component8 />
    </div>
  );
}

function Container79() {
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
      <Container79 />
    </div>
  );
}

function Container80() {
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
      <Container80 />
    </div>
  );
}

function Container81() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-0" data-name="Container">
      <NavDesktopScroll />
    </div>
  );
}

function Backdrop() {
  return <div className="absolute bg-white inset-px rounded-[10px] shadow-[0px_0.602px_1.566px_-1.5px_rgba(0,0,0,0.17),0px_2.289px_5.95px_-3px_rgba(0,0,0,0.14),0px_10px_26px_-4.5px_rgba(0,0,0,0.02)]" data-name="Backdrop" />;
}

function Component9() {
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
      <Component9 />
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

function Container82() {
  return (
    <div className="h-[16px] relative shrink-0 w-[12px]" data-name="Container">
      <LogoMaskGroup />
    </div>
  );
}

function Component10() {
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
      <Component10 />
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
      <Container82 />
      <TextMaskGroup />
    </div>
  );
}

function Bottom6() {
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
      <Bottom6 />
      <Border />
    </a>
  );
}

function Container83() {
  return (
    <div className="absolute bottom-[1670px] content-stretch flex items-start justify-end left-0 p-[20px] w-[1440px]" data-name="Container">
      <LinkLight />
    </div>
  );
}

export default function Component1440WDark() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="1440w dark">
      <Container81 />
      <Container83 />
      <Background1 />
    </div>
  );
}