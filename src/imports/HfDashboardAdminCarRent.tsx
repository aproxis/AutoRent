import svgPaths from "./svg-jzfocq0kik";
import imgCar from "figma:asset/702f356e48fe531e6fd2626c5d1041dbfcde3341.png";
import imgCar1 from "figma:asset/2385cc01da9bb791587b8022c475d39822c50c17.png";
import imgCar2 from "figma:asset/2e45bdb64d6f5df6dab1d18d948223ba47972f21.png";
import imgCar3 from "figma:asset/92f74dec074acdd579ecaf8742bac9eede524b1f.png";
import imgImage from "figma:asset/f1f56cb57c6c5d88e94501a481b5f732536c2851.png";

function VuesaxBoldHome() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/bold/home">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="home">
          <path d={svgPaths.p15f5d180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, white)" />
          <path d={svgPaths.p1a4bb100} id="Vector_2" opacity="0" stroke="var(--stroke-0, white)" />
        </g>
      </svg>
    </div>
  );
}

function Home() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="home">
      <VuesaxBoldHome />
    </div>
  );
}

function Dashboard() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Dashboard">
      <Home />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[28px] justify-center leading-[0] relative shrink-0 text-[16px] text-justify text-white tracking-[-0.32px] w-[96px]">
        <p className="leading-[1.5]">Dashboard</p>
      </div>
    </div>
  );
}

function VuesaxLinearCar() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/car">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="car">
          <path d={svgPaths.p3fbc1380} id="Vector" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p2032bb00} id="Vector_2" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M4 8H3" id="Vector_3" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M21 8H20" id="Vector_4" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M12 3V5" id="Vector_5" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M10.5 5H13.5" id="Vector_6" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M6 15H9" id="Vector_7" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M15 15H18" id="Vector_8" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <g id="Vector_9" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function VuesaxLinearCar1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="vuesax/linear/car">
      <VuesaxLinearCar />
    </div>
  );
}

function House() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="House">
      <VuesaxLinearCar1 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[28px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[16px] text-justify tracking-[-0.32px] w-[80px]">
        <p className="leading-[1.5]">Car Rent</p>
      </div>
    </div>
  );
}

function VuesaxLinearChart() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/chart">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="chart">
          <path d="M3 22H21" id="Vector" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <g id="Group">
            <path d={svgPaths.p3595100} id="Vector_2" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.pcea6900} id="Vector_3" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p1b8db200} id="Vector_4" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
          <g id="Vector_5" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function VuesaxLinearChart1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="vuesax/linear/chart">
      <VuesaxLinearChart />
    </div>
  );
}

function Insight() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Insight">
      <VuesaxLinearChart1 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[28px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[16px] text-justify tracking-[-0.32px] w-[56px]">
        <p className="leading-[1.5]">Insight</p>
      </div>
    </div>
  );
}

function EmptyWalletChange() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="empty-wallet-change">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="vuesax/linear/empty-wallet-change">
          <g id="Group">
            <path d={svgPaths.p10296f00} id="Vector" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p14f87800} id="Vector_2" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
          <path d={svgPaths.p1793d0f0} id="Vector_3" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M7 12H14" id="Vector_4" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <g id="Group_2">
            <path d={svgPaths.p19fd5d00} id="Vector_5" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
            <path d={svgPaths.p301d9a40} id="Vector_6" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
            <path d={svgPaths.p2affa200} id="Vector_7" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
            <path d={svgPaths.p197c3880} id="Vector_8" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          </g>
          <g id="Vector_9" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function Order() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Order">
      <EmptyWalletChange />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[28px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[16px] text-justify tracking-[-0.32px] w-[92px]">
        <p className="leading-[1.5]">Reimburse</p>
      </div>
    </div>
  );
}

function VuesaxLinearMessage() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/message">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="message">
          <path d={svgPaths.p1b229e80} id="Vector" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d="M15.9965 11H16.0054" id="Vector_2" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M11.9955 11H12.0045" id="Vector_3" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M7.99451 11H8.00349" id="Vector_4" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M24 0H0V24H24V0Z" id="Vector_5" opacity="0" stroke="var(--stroke-0, #90A3BF)" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Message() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="message">
      <VuesaxLinearMessage />
    </div>
  );
}

function Order1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Order">
      <Message />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[28px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[16px] text-justify tracking-[-0.32px] w-[48px]">
        <p className="leading-[1.5]">Inbox</p>
      </div>
    </div>
  );
}

function VuesaxLinearCalendar() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/calendar">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="calendar">
          <path d="M8 2V5" id="Vector" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d="M16 2V5" id="Vector_2" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d="M3.5 9.09H20.5" id="Vector_3" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d={svgPaths.pb7b9300} id="Vector_4" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <g id="Vector_5" opacity="0"></g>
          <path d="M15.6947 13.7H15.7037" id="Vector_6" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M15.6947 16.7H15.7037" id="Vector_7" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M11.9955 13.7H12.0045" id="Vector_8" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M11.9955 16.7H12.0045" id="Vector_9" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M8.29431 13.7H8.30329" id="Vector_10" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M8.29431 16.7H8.30329" id="Vector_11" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function VuesaxLinearCalendar1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="vuesax/linear/calendar">
      <VuesaxLinearCalendar />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <VuesaxLinearCalendar1 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[28px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[16px] text-justify tracking-[-0.32px] w-[80px]">
        <p className="leading-[1.5]">Calender</p>
      </div>
    </div>
  );
}

function MainMenu() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0" data-name="Main Menu">
      <Dashboard />
      <House />
      <Insight />
      <Order />
      <Order1 />
      <Frame1 />
    </div>
  );
}

function MainMenu1() {
  return (
    <div className="content-stretch flex flex-col gap-[42px] items-start relative shrink-0" data-name="Main Menu">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[16px] justify-center leading-[0] relative shrink-0 text-[12px] text-[rgba(148,167,203,0.4)] text-justify tracking-[-0.24px] w-[88px]">
        <p className="leading-[normal]">{`M A I N  M E N U`}</p>
      </div>
      <MainMenu />
    </div>
  );
}

function VuesaxLinearSetting() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/setting">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="setting">
          <path d={svgPaths.p23bb5ff0} id="Vector" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p3cccb600} id="Vector_2" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <g id="Vector_3" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function Setting() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="setting">
      <VuesaxLinearSetting />
    </div>
  );
}

function Settings() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Settings">
      <Setting />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[28px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[16px] text-justify tracking-[-0.32px] w-[72px]">
        <p className="leading-[1.5]">Settings</p>
      </div>
    </div>
  );
}

function VuesaxLinearInfoCircle() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/info-circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="info-circle">
          <path d={svgPaths.p2933eac0} id="Vector" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M12 8V13" id="Vector_2" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M11.9945 16H12.0035" id="Vector_3" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M23.5 0.5V23.5H0.5V0.5H23.5Z" id="Vector_4" opacity="0" stroke="var(--stroke-0, #90A3BF)" />
        </g>
      </svg>
    </div>
  );
}

function InfoCircle() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="info-circle">
      <VuesaxLinearInfoCircle />
    </div>
  );
}

function HelpCenter() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Help & Center">
      <InfoCircle />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[28px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[16px] text-justify tracking-[-0.32px] w-[116px]">
        <p className="leading-[1.5]">{`Help & Center`}</p>
      </div>
    </div>
  );
}

function VuesaxLinearBriefcase() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/briefcase">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="briefcase">
          <path d={svgPaths.p5c67700} id="Vector" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d={svgPaths.pd4ca500} id="Vector_2" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d={svgPaths.p32c69a00} id="Vector_3" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d={svgPaths.p1a788600} id="Vector_4" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d={svgPaths.p33c16f00} id="Vector_5" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d="M0 24L24 24L24 0L0 0L0 24Z" id="Vector_6" opacity="0" stroke="var(--stroke-0, #90A3BF)" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Briefcase() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="briefcase">
      <VuesaxLinearBriefcase />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <Briefcase />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[28px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[16px] text-justify tracking-[-0.32px] w-[92px]">
        <p className="leading-[1.5]">Dark Mode</p>
      </div>
    </div>
  );
}

function VuesaxLinearMoon() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/moon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.96 14.96">
        <g id="moon">
          <path d={svgPaths.p1565d100} id="Vector" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.24667" />
          <g id="Vector_2" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function Moon() {
  return (
    <div className="[grid-area:1_/_1] ml-[7px] mt-[7px] relative size-[14.96px]" data-name="moon">
      <VuesaxLinearMoon />
    </div>
  );
}

function Group1() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[37px] mt-[3px] place-items-start relative">
      <div className="[grid-area:1_/_1] bg-[rgba(53,99,233,0)] ml-0 mt-0 rounded-[49.867px] size-[28px]" />
      <Moon />
    </div>
  );
}

function VuesaxLinearSun() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/sun">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="sun">
          <path d={svgPaths.pfeb3e00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p1cc004f0} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.87" />
          <path d={svgPaths.p6b4b70} id="Vector_3" opacity="0" stroke="var(--stroke-0, white)" strokeWidth="1.24667" />
        </g>
      </svg>
    </div>
  );
}

function Sun() {
  return (
    <div className="[grid-area:1_/_1] ml-[6px] mt-[6px] relative size-[16px]" data-name="sun">
      <VuesaxLinearSun />
    </div>
  );
}

function Group() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[3px] mt-[3px] place-items-start relative">
      <div className="[grid-area:1_/_1] bg-[#3563e9] ml-0 mt-0 rounded-[49.867px] size-[28px]" />
      <Sun />
    </div>
  );
}

function Group2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] bg-[#f6f7f9] h-[34px] ml-0 mt-0 rounded-[49.867px] w-[68px]" />
      <Group1 />
      <Group />
    </div>
  );
}

function DarkMode() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Dark Mode">
      <Frame />
      <Group2 />
    </div>
  );
}

function Preferences() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0" data-name="Preferences">
      <Settings />
      <HelpCenter />
      <DarkMode />
    </div>
  );
}

function Preferences1() {
  return (
    <div className="content-stretch flex flex-col gap-[28px] items-start relative shrink-0" data-name="Preferences">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[16px] justify-center leading-[0] relative shrink-0 text-[12px] text-[rgba(148,167,203,0.4)] text-justify tracking-[-0.24px] w-[112px]">
        <p className="leading-[normal]">P R E F E R E N C E S</p>
      </div>
      <Preferences />
    </div>
  );
}

function SideMenu() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[60px] items-start left-[32px] top-[36px]" data-name="Side Menu">
      <MainMenu1 />
      <Preferences1 />
    </div>
  );
}

function VuesaxLinearLogout() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/logout">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="logout">
          <path d={svgPaths.pe372f00} id="Vector" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M15 12H3.62" id="Vector_2" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M5.85 8.65L2.5 12L5.85 15.35" id="Vector_3" stroke="var(--stroke-0, #90A3BF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <g id="Vector_4" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function Logout() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="logout">
      <VuesaxLinearLogout />
    </div>
  );
}

function Logout1() {
  return (
    <div className="absolute content-stretch flex gap-[12px] items-center left-[32px] top-[824px]" data-name="Logout">
      <Logout />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[28px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[16px] text-justify tracking-[-0.32px] w-[68px]">
        <p className="leading-[1.5]">Log Out</p>
      </div>
    </div>
  );
}

function NavBar() {
  return (
    <div className="absolute bg-white border-[#f3f5f7] border-[0px_1px_0px_0px] border-solid h-[900px] left-0 overflow-clip top-0 w-[286px]" data-name="Nav Bar">
      <div className="absolute bg-[#3563e9] h-[56px] left-[16px] rounded-[10px] top-[80px] w-[254px]" data-name="Active" />
      <SideMenu />
      <Logout1 />
    </div>
  );
}

function VuesaxBoldLocation() {
  return (
    <div className="absolute left-[317px] size-[24px] top-[64px]" data-name="vuesax/bold/location">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="vuesax/bold/location">
          <path d={svgPaths.pc5f4480} fill="var(--fill-0, #3563E9)" id="Vector" />
          <g id="Vector_2" opacity="0"></g>
          <g id="Vector_3" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function Maps() {
  return (
    <div className="absolute bg-[#f6f7f9] h-[272px] left-[24px] overflow-clip rounded-[10px] top-[72px] w-[486px]" data-name="Maps">
      <div className="absolute flex h-[175.5px] items-center justify-center left-[205.28px] top-[97.5px] w-[325.945px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[351.203deg] skew-x-[2.266deg]">
          <div className="h-[131.403px] relative w-[304.306px]">
            <div className="absolute inset-[-6.09%_-2.63%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 320.307 147.404">
                <path d={svgPaths.p3f41e760} id="Line 8" stroke="var(--stroke-0, #A6CEF2)" strokeLinecap="round" strokeWidth="16" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[118.589px] items-center justify-center left-[143.73px] top-[138.36px] w-[84.28px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[350.49deg] skew-x-[2.44deg]">
          <div className="h-[110.712px] relative w-[62.207px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 62.2073 110.712">
              <path d={svgPaths.p1837600} fill="var(--fill-0, #A6CEF2)" id="Rectangle 23748" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute h-[85px] left-[57px] top-[62px] w-[83px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 83 85">
          <path d={svgPaths.p3d6c3000} fill="var(--fill-0, #A6CEF2)" id="Rectangle 23749" />
        </svg>
      </div>
      <div className="absolute flex h-[315.138px] items-center justify-center left-[214.86px] top-[-41px] w-[62.465px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[78.789deg] skew-x-[357.705deg]">
          <div className="h-0 relative w-[321.27px]">
            <div className="absolute inset-[-16px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 321.27 16">
                <line id="Line 3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="16" x1="8" x2="313.27" y1="8" y2="8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[315.138px] items-center justify-center left-[105.82px] top-[-23px] w-[62.465px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[78.789deg] skew-x-[357.705deg]">
          <div className="h-0 relative w-[321.27px]">
            <div className="absolute inset-[-10px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 321.27 10">
                <line id="Line 11" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" x1="5" x2="316.27" y1="5" y2="5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[104.432px] items-center justify-center left-[97.48px] top-[175.78px] w-[405.024px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[165.69deg] skew-x-[3.549deg]">
          <div className="h-[1.278px] relative w-[417.589px]">
            <div className="absolute inset-[-625.83%_-1.92%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 433.589 17.2783">
                <path d="M8 8L425.589 9.27829" id="Line 7" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="16" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[277.128px] items-center justify-center left-[309.29px] top-[-41px] w-[179.86px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[57.016deg] skew-x-[354.23deg]">
          <div className="h-0 relative w-[330.378px]">
            <div className="absolute inset-[-16px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 330.378 16">
                <line id="Line 5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="16" x1="8" x2="322.378" y1="8" y2="8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[104.783px] items-center justify-center left-[-21.67px] top-[66.72px] w-[511.311px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[351.203deg] skew-x-[2.266deg]">
          <div className="h-[26.956px] relative w-[512.163px]">
            <div className="absolute inset-[-29.68%_-1.56%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 528.165 42.9573">
                <path d={svgPaths.p385cf900} id="Line 4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="16" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[304.954px] items-center justify-center left-[361px] top-[113px] w-[120.741px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[78.789deg] skew-x-[357.705deg]">
          <div className="h-[62.99px] relative w-[300.936px]">
            <div className="absolute inset-[-7.94%_-1.66%_-7.99%_-1.66%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 310.937 73.0243">
                <path d={svgPaths.p7ee51f0} id="Line 6" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[196.954px] items-center justify-center left-[119.31px] top-[209.4px] w-[72.803px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[78.789deg] skew-x-[357.705deg]">
          <div className="h-[35.273px] relative w-[195.214px]">
            <div className="absolute inset-[-14.18%_-2.56%_-14.25%_-2.56%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 205.215 45.2999">
                <path d={svgPaths.p1f7f26e8} id="Line 10" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[117.915px] items-center justify-center left-[149.66px] top-[134.83px] w-[85.893px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[64.57deg] scale-y-[-100%] skew-x-[4.793deg]">
          <div className="h-[38.813px] relative w-[115.43px]">
            <div className="absolute inset-[-10.31%_-3.47%_-11.15%_-3.47%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 123.431 47.1419">
                <path d={svgPaths.p1982e00} id="Line 12" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[43.423px] items-center justify-center left-[360.99px] top-[88px] w-[27.042px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[78.789deg] skew-x-[357.705deg]">
          <div className="h-[19.26px] relative w-[41.225px]">
            <div className="absolute inset-[-25.97%_-12.13%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 51.2277 29.262">
                <path d={svgPaths.p11742860} id="Line 9" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[48.5px] items-center justify-center left-[257.43px] top-[96.5px] w-[59.316px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[78.789deg] skew-x-[357.705deg]">
          <div className="h-[51.924px] relative w-[41.241px]">
            <div className="absolute inset-[-9.63%_-12.13%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 51.243 61.9267">
                <path d={svgPaths.p32b87700} id="Line 23" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[70.972px] items-center justify-center left-[244.09px] top-[27.04px] w-[94.426px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[258.789deg] scale-y-[-100%] skew-x-[2.295deg]">
          <div className="h-[83.951px] relative w-[59.09px]">
            <div className="absolute inset-[-5.96%_-8.46%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 69.0919 93.9529">
                <path d={svgPaths.p17d125c0} id="Line 24" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[41.15px] items-center justify-center left-[90.08px] top-[140px] w-[10.117px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[78.789deg] skew-x-[357.705deg]">
          <div className="h-[2.048px] relative w-[41.627px]">
            <div className="absolute inset-[-244.12%_-12.01%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 51.6277 12.0485">
                <path d={svgPaths.p207bea80} id="Line 13" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[41.15px] items-center justify-center left-[123.81px] top-[181px] w-[10.117px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[78.789deg] skew-x-[357.705deg]">
          <div className="h-[2.048px] relative w-[41.627px]">
            <div className="absolute inset-[-244.12%_-12.01%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 51.6277 12.0485">
                <path d={svgPaths.p207bea80} id="Line 13" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[11.943px] items-center justify-center left-[209.24px] top-[188px] w-[60.183px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[173.046deg] skew-x-[1.807deg]">
          <div className="h-[4.746px] relative w-[59.901px]">
            <div className="absolute inset-[-105.35%_-8.35%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 69.9014 14.7468">
                <path d={svgPaths.p218f5ab0} id="Line 16" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[5.971px] items-center justify-center left-[122.68px] top-[11px] w-[32.857px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[173.046deg] skew-x-[1.807deg]">
          <div className="h-[2.025px] relative w-[32.79px]">
            <div className="absolute inset-[-246.92%_-15.25%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.7902 12.0254">
                <path d={svgPaths.p1cea5360} id="Line 22" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[75.977px] items-center justify-center left-[50px] top-[69px] w-[3.841px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[91.369deg] skew-x-[1.807deg]">
          <div className="h-[2.025px] relative w-[75.983px]">
            <div className="absolute inset-[-246.91%_-6.58%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 85.9833 12.0251">
                <path d={svgPaths.pfa15820} id="Line 31" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[10.835px] items-center justify-center left-[195.38px] top-[140.5px] w-[30.356px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[161.006deg] skew-x-[4.499deg]">
          <div className="h-[0.495px] relative w-[31.896px]">
            <div className="absolute inset-[-1009.64%_-15.68%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.8955 10.4953">
                <path d={svgPaths.p35c4e300} id="Line 18" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[144.344px] items-center justify-center left-[133.43px] top-[-32.42px] w-[67.853px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[69.617deg] skew-x-[356.012deg]">
          <div className="h-[16.641px] relative w-[148.978px]">
            <div className="absolute inset-[-31.52%_-3.36%_-31.86%_-3.36%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 158.979 27.1892">
                <path d={svgPaths.p29effd00} id="Line 21" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[21.163px] items-center justify-center left-[223.22px] top-[116.5px] w-[31.281px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[155.067deg] skew-x-[5.474deg]">
          <div className="h-[10.564px] relative w-[28.595px]">
            <div className="absolute inset-[-47.34%_-17.49%_-47.35%_-17.49%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 38.5977 20.5665">
                <path d={svgPaths.pcdef480} id="Line 19" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[15.606px] items-center justify-center left-[230.6px] top-[139px] w-[27.154px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[204.779deg] skew-x-[354.548deg]">
          <div className="h-[4.866px] relative w-[27.208px]">
            <div className="absolute inset-[-102.78%_-18.38%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37.2092 14.8671">
                <path d={svgPaths.pb8b6500} id="Line 20" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[40.816px] items-center justify-center left-[314.34px] top-[12.54px] w-[37.833px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[204.779deg] skew-x-[354.548deg]">
          <div className="h-[36.996px] relative w-[21.138px]">
            <div className="absolute inset-[-13.52%_-23.66%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.1397 46.9977">
                <path d={svgPaths.p18811c0} id="Line 25" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[55.5px] items-center justify-center left-[263.55px] top-[-20.5px] w-[51.013px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[204.779deg] skew-x-[354.548deg]">
          <div className="h-[50.621px] relative w-[28.093px]">
            <div className="absolute inset-[-9.88%_-17.8%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 38.0951 60.6229">
                <path d={svgPaths.p27a8fe00} id="Line 26" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[36.196px] items-center justify-center left-[-46px] top-[44.9px] w-[231.633px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[173.046deg] skew-x-[1.807deg]">
          <div className="h-[8.194px] relative w-[232.092px]">
            <div className="absolute inset-[-61.02%_-2.15%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 242.092 18.1939">
                <path d={svgPaths.p36092d00} id="Line 17" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[107.5px] items-center justify-center left-[19.94px] top-[167px] w-[149.956px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[345.005deg] skew-x-[3.697deg]">
          <div className="h-[78.173px] relative w-[129.296px]">
            <div className="absolute inset-[-6.4%_-3.87%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 139.296 88.1738">
                <path d={svgPaths.p1415b900} id="Line 15" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[202.717px] items-center justify-center left-[251px] top-[86.42px] w-[112.899px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[78.79deg]">
          <div className="h-[77.169px] relative w-[191.366px]">
            <div className="absolute inset-[-5.18%_-2.09%_-5.12%_-1.8%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 198.819 85.122">
                <path d={svgPaths.p36372900} id="Line 30" stroke="var(--stroke-0, #3563E9)" strokeLinecap="round" strokeWidth="8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <VuesaxBoldLocation />
    </div>
  );
}

function CarName() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start leading-[0] left-[172px] top-[382px]" data-name="Car Name">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[32px] justify-center relative shrink-0 text-[#1a202c] text-[24px] tracking-[-0.72px] w-[152px]">
        <p className="leading-[1.5]">Nissan GT - R</p>
      </div>
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center relative shrink-0 text-[#3d5278] text-[14px] tracking-[-0.28px] w-[104px]">
        <p className="leading-[1.5]">Sport Car</p>
      </div>
    </div>
  );
}

function Bg() {
  return (
    <div className="absolute h-[120px] left-[-28px] top-[-6px] w-[188px]" data-name="bg">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 188 120">
        <g id="bg">
          <path d={svgPaths.p1cea9480} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23759" />
          <path d={svgPaths.p2ba58280} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23760" />
          <path d={svgPaths.p287d6df0} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23761" />
          <path d={svgPaths.p630300} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23762" />
          <path d={svgPaths.p22cb4280} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23763" />
          <path d={svgPaths.p9429200} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23764" />
          <path d={svgPaths.p70a9800} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23765" />
          <path d={svgPaths.p1a2f9d20} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23766" />
          <path d={svgPaths.p36d5af00} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23767" />
          <path d={svgPaths.p4a285f0} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23768" />
          <path d={svgPaths.p1754a480} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23769" />
          <path d={svgPaths.p2b58000} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23770" />
          <path d={svgPaths.p39d7b4c0} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23771" />
          <path d={svgPaths.p3b50e380} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23772" />
          <path d={svgPaths.p3a564070} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23773" />
          <path d={svgPaths.p1ccce680} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23774" />
          <path d={svgPaths.p2c3f3e00} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23775" />
          <path d={svgPaths.p181dc780} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23776" />
          <path d={svgPaths.pd1b20a0} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23777" />
          <path d={svgPaths.p2cec3e00} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23778" />
          <path d={svgPaths.p5e40df0} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23779" />
          <path d={svgPaths.p30844b00} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23780" />
          <path d={svgPaths.p22d7fb00} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23781" />
          <path d={svgPaths.p3f812300} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23782" />
          <path d={svgPaths.p1736fb00} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23783" />
          <path d={svgPaths.p38bd1e80} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23784" />
          <path d={svgPaths.pb934300} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23785" />
          <path d={svgPaths.p8aa98d0} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23786" />
          <path d={svgPaths.p11931100} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23787" />
          <path d={svgPaths.p2af2ef00} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23788" />
          <path d={svgPaths.p3dd90600} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23789" />
          <path d={svgPaths.p3eb38b80} fill="var(--fill-0, white)" fillOpacity="0.06" id="Rectangle 23790" />
        </g>
      </svg>
    </div>
  );
}

function Look() {
  return (
    <div className="absolute bg-[#3563e9] h-[72px] left-[24px] overflow-clip rounded-[8px] top-[376px] w-[132px]" data-name="Look">
      <Bg />
      <div className="absolute flex h-[36px] items-center justify-center left-[8px] top-[18px] w-[116px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[36px] relative w-[116px]" data-name="car">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[235.37%] left-0 max-w-none top-[-75%] w-full" src={imgCar} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Mark() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Mark">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="mark">
          <rect fill="var(--fill-0, #3563E9)" fillOpacity="0.3" height="16" rx="8" width="16" />
          <circle cx="8" cy="8" fill="var(--fill-0, #3563E9)" id="Ellipse 11" r="4" />
        </g>
      </svg>
    </div>
  );
}

function PickUp() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-[24px] top-[480px]" data-name="Pick - Up">
      <Mark />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[68px]">
        <p className="leading-[1.5]">Pick - Up</p>
      </div>
    </div>
  );
}

function VuesaxOutlineArrowDown() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/outline/arrow-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="arrow-down">
          <path d={svgPaths.p3ff72680} fill="var(--fill-0, #1A202C)" id="Vector" stroke="var(--stroke-0, #1A202C)" strokeWidth="0.5" />
          <g id="Vector_2" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function VuesaxOutlineArrowDown1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="vuesax/outline/arrow-down">
      <VuesaxOutlineArrowDown />
    </div>
  );
}

function Locations() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Locations">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] tracking-[-0.24px] w-[104px]">
        <p className="leading-[normal]">Kota Semarang</p>
      </div>
      <VuesaxOutlineArrowDown1 />
    </div>
  );
}

function Locations1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Locations">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[77px]">
        <p className="leading-[1.5]">Locations</p>
      </div>
      <Locations />
    </div>
  );
}

function VuesaxOutlineArrowDown2() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/outline/arrow-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="arrow-down">
          <path d={svgPaths.p3ff72680} fill="var(--fill-0, #1A202C)" id="Vector" stroke="var(--stroke-0, #1A202C)" strokeWidth="0.5" />
          <g id="Vector_2" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function VuesaxOutlineArrowDown3() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="vuesax/outline/arrow-down">
      <VuesaxOutlineArrowDown2 />
    </div>
  );
}

function Date() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Date">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] tracking-[-0.24px] w-[112px]">
        <p className="leading-[normal]">20 July 2022</p>
      </div>
      <VuesaxOutlineArrowDown3 />
    </div>
  );
}

function Date1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Date">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[48px]">
        <p className="leading-[1.5]">Date</p>
      </div>
      <Date />
    </div>
  );
}

function VuesaxOutlineArrowDown4() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/outline/arrow-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="arrow-down">
          <path d={svgPaths.p3ff72680} fill="var(--fill-0, #1A202C)" id="Vector" stroke="var(--stroke-0, #1A202C)" strokeWidth="0.5" />
          <g id="Vector_2" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function VuesaxOutlineArrowDown5() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="vuesax/outline/arrow-down">
      <VuesaxOutlineArrowDown4 />
    </div>
  );
}

function Time() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Time">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] tracking-[-0.24px] w-[108px]">
        <p className="leading-[normal]">07.00</p>
      </div>
      <VuesaxOutlineArrowDown5 />
    </div>
  );
}

function Time1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Time">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[48px]">
        <p className="leading-[1.5]">Time</p>
      </div>
      <Time />
    </div>
  );
}

function PickUp1() {
  return (
    <div className="absolute content-stretch flex gap-[24px] items-start left-[24px] top-[520px]" data-name="Pick - Up">
      <Locations1 />
      <div className="flex h-[48px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[48px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 1">
                <line id="Line 2" stroke="var(--stroke-0, #C3D4E9)" strokeLinecap="round" strokeOpacity="0.4" x1="0.5" x2="47.5" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Date1 />
      <div className="flex h-[48px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[48px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 1">
                <line id="Line 2" stroke="var(--stroke-0, #C3D4E9)" strokeLinecap="round" strokeOpacity="0.4" x1="0.5" x2="47.5" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Time1 />
    </div>
  );
}

function Mark1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Mark">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="mark">
          <rect fill="var(--fill-0, #5CAFFC)" fillOpacity="0.3" height="16" rx="8" width="16" />
          <circle cx="8" cy="8" fill="var(--fill-0, #54A6FF)" id="Ellipse 11" r="4" />
        </g>
      </svg>
    </div>
  );
}

function DropOff() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-[24px] top-[600px]" data-name="Drop - Off">
      <Mark1 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[80px]">
        <p className="leading-[1.5]">Drop - Off</p>
      </div>
    </div>
  );
}

function VuesaxOutlineArrowDown6() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/outline/arrow-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="arrow-down">
          <path d={svgPaths.p3ff72680} fill="var(--fill-0, #1A202C)" id="Vector" stroke="var(--stroke-0, #1A202C)" strokeWidth="0.5" />
          <g id="Vector_2" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function VuesaxOutlineArrowDown7() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="vuesax/outline/arrow-down">
      <VuesaxOutlineArrowDown6 />
    </div>
  );
}

function Locations2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Locations">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] tracking-[-0.24px] w-[104px]">
        <p className="leading-[normal]">Kota Semarang</p>
      </div>
      <VuesaxOutlineArrowDown7 />
    </div>
  );
}

function Locations3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Locations">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[77px]">
        <p className="leading-[1.5]">Locations</p>
      </div>
      <Locations2 />
    </div>
  );
}

function VuesaxOutlineArrowDown8() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/outline/arrow-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="arrow-down">
          <path d={svgPaths.p3ff72680} fill="var(--fill-0, #1A202C)" id="Vector" stroke="var(--stroke-0, #1A202C)" strokeWidth="0.5" />
          <g id="Vector_2" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function VuesaxOutlineArrowDown9() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="vuesax/outline/arrow-down">
      <VuesaxOutlineArrowDown8 />
    </div>
  );
}

function Date2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Date">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] tracking-[-0.24px] w-[112px]">
        <p className="leading-[normal]">21 July 2022</p>
      </div>
      <VuesaxOutlineArrowDown9 />
    </div>
  );
}

function Date3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Date">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[48px]">
        <p className="leading-[1.5]">Date</p>
      </div>
      <Date2 />
    </div>
  );
}

function VuesaxOutlineArrowDown10() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/outline/arrow-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="arrow-down">
          <path d={svgPaths.p3ff72680} fill="var(--fill-0, #1A202C)" id="Vector" stroke="var(--stroke-0, #1A202C)" strokeWidth="0.5" />
          <g id="Vector_2" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function VuesaxOutlineArrowDown11() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="vuesax/outline/arrow-down">
      <VuesaxOutlineArrowDown10 />
    </div>
  );
}

function Time2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Time">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] tracking-[-0.24px] w-[108px]">
        <p className="leading-[normal]">01.00</p>
      </div>
      <VuesaxOutlineArrowDown11 />
    </div>
  );
}

function Time3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Time">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[48px]">
        <p className="leading-[1.5]">Time</p>
      </div>
      <Time2 />
    </div>
  );
}

function DropOff1() {
  return (
    <div className="absolute content-stretch flex gap-[24px] items-start left-[24px] top-[640px]" data-name="Drop - Off">
      <Locations3 />
      <div className="flex h-[48px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[48px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 1">
                <line id="Line 2" stroke="var(--stroke-0, #C3D4E9)" strokeLinecap="round" strokeOpacity="0.4" x1="0.5" x2="47.5" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Date3 />
      <div className="flex h-[48px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[48px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 1">
                <line id="Line 2" stroke="var(--stroke-0, #C3D4E9)" strokeLinecap="round" strokeOpacity="0.4" x1="0.5" x2="47.5" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Time3 />
    </div>
  );
}

function TotalRentalPrice() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[284px]" data-name="Total Rental Price">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[24px] justify-center relative shrink-0 text-[#1a202c] text-[20px] tracking-[-0.6px] w-[200px]">
        <p className="leading-[1.5]">Total Rental Price</p>
      </div>
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center relative shrink-0 text-[#90a3bf] text-[14px] tracking-[-0.28px] w-[284px]">
        <p className="leading-[1.5]">Overall price and includes rental discount</p>
      </div>
    </div>
  );
}

function TotalRentalPrice1() {
  return (
    <div className="absolute content-stretch flex gap-[74px] items-start leading-[0] left-[24px] top-[764px]" data-name="Total Rental Price">
      <TotalRentalPrice />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[48px] justify-center relative shrink-0 text-[#1a202c] text-[32px] text-right w-[128px]">
        <p className="leading-[normal]">$80.00</p>
      </div>
    </div>
  );
}

function DetailsRental() {
  return (
    <div className="absolute bg-white h-[836px] left-[318px] overflow-clip rounded-[10px] top-[32px] w-[534px]" data-name="Details Rental">
      <div className="absolute flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] left-[24px] text-[#1a202c] text-[20px] top-[36px] tracking-[-0.6px] translate-y-[-50%] w-[192px]">
        <p className="leading-[1.5]">Details Rental</p>
      </div>
      <Maps />
      <CarName />
      <Look />
      <div className="absolute flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium inset-[45.69%_4.49%_50.48%_84.27%] justify-center leading-[0] text-[#3d5278] text-[14px] text-right tracking-[-0.28px]">
        <p className="leading-[1.5]">#9761</p>
      </div>
      <PickUp />
      <PickUp1 />
      <DropOff />
      <DropOff1 />
      <div className="absolute h-0 left-[24px] top-[728px] w-[486px]" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 486 1">
            <line id="Line" stroke="var(--stroke-0, #C3D4E9)" strokeLinecap="round" strokeOpacity="0.4" x1="0.5" x2="485.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <TotalRentalPrice1 />
    </div>
  );
}

function VuesaxLinearMore() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/more">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="more">
          <path d={svgPaths.p9d8a540} id="Vector" stroke="var(--stroke-0, #1A202C)" strokeWidth="1.5" />
          <path d={svgPaths.p17a7880} id="Vector_2" stroke="var(--stroke-0, #1A202C)" strokeWidth="1.5" />
          <path d={svgPaths.p1c7d7a00} id="Vector_3" stroke="var(--stroke-0, #1A202C)" strokeWidth="1.5" />
          <g id="Vector_4" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function More() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="more">
      <VuesaxLinearMore />
    </div>
  );
}

function Top5CarRental() {
  return (
    <div className="absolute content-stretch flex gap-[260px] items-start left-[24px] top-[24px]" data-name="Top 5 Car Rental">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[20px] tracking-[-0.6px] w-[192px]">
        <p className="leading-[1.5]">{`Top 5 Car Rental `}</p>
      </div>
      <More />
    </div>
  );
}

function RentalCar() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] items-start leading-[0] left-[84px] text-center top-[158px] w-[100px]" data-name="Rental Car">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[39px] justify-center relative shrink-0 text-[#1a202c] text-[24px] tracking-[-0.72px] w-[100px]">
        <p className="leading-[1.5]">72,030</p>
      </div>
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center relative shrink-0 text-[#90a3bf] text-[14px] tracking-[-0.28px] w-[100px]">
        <p className="leading-[1.5]">Rental Car</p>
      </div>
    </div>
  );
}

function Mark2() {
  return <div className="bg-[#0d3559] rounded-[70px] shrink-0 size-[12px]" data-name="Mark" />;
}

function SportCar() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Sport Car">
      <Mark2 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[16px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[14px] text-justify tracking-[-0.28px] w-[100px]">
        <p className="leading-[1.5]">Sport Car</p>
      </div>
    </div>
  );
}

function SportCar1() {
  return (
    <div className="absolute content-stretch flex gap-[36px] items-center left-[268px] top-[80px]" data-name="Sport Car">
      <SportCar />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[14px] text-right tracking-[-0.28px] w-[72px]">
        <p className="leading-[1.5]">17,439</p>
      </div>
    </div>
  );
}

function Mark3() {
  return <div className="bg-[#a6cef2] rounded-[70px] shrink-0 size-[12px]" data-name="Mark" />;
}

function Mpv() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="MPV">
      <Mark3 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[16px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[14px] text-justify tracking-[-0.28px] w-[100px]">
        <p className="leading-[1.5]">MPV</p>
      </div>
    </div>
  );
}

function Mpv1() {
  return (
    <div className="absolute content-stretch flex gap-[36px] items-center left-[268px] top-[276px]" data-name="MPV">
      <Mpv />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[14px] text-right tracking-[-0.28px] w-[72px]">
        <p className="leading-[1.5]">14,406</p>
      </div>
    </div>
  );
}

function Mark4() {
  return <div className="bg-[#2185de] rounded-[70px] shrink-0 size-[12px]" data-name="Mark" />;
}

function Coupe() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Coupe">
      <Mark4 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[16px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[14px] text-justify tracking-[-0.28px] w-[100px]">
        <p className="leading-[1.5]">Coupe</p>
      </div>
    </div>
  );
}

function Coupe1() {
  return (
    <div className="absolute content-stretch flex gap-[36px] items-center left-[268px] top-[178px]" data-name="Coupe">
      <Coupe />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[14px] text-right tracking-[-0.28px] w-[72px]">
        <p className="leading-[1.5]">18,197</p>
      </div>
    </div>
  );
}

function Mark5() {
  return <div className="bg-[#63a9e8] rounded-[70px] shrink-0 size-[12px]" data-name="Mark" />;
}

function Hatchback() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Hatchback">
      <Mark5 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[16px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[14px] text-justify tracking-[-0.28px] w-[100px]">
        <p className="leading-[1.5]">Hatchback</p>
      </div>
    </div>
  );
}

function Hatchback1() {
  return (
    <div className="absolute content-stretch flex gap-[36px] items-center left-[268px] top-[227px]" data-name="Hatchback">
      <Hatchback />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[14px] text-right tracking-[-0.28px] w-[72px]">
        <p className="leading-[1.5]">12,510</p>
      </div>
    </div>
  );
}

function Mark6() {
  return <div className="bg-[#175d9c] rounded-[70px] shrink-0 size-[12px]" data-name="Mark" />;
}

function Suv() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="SUV">
      <Mark6 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[16px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[14px] text-justify tracking-[-0.28px] w-[100px]">
        <p className="leading-[1.5]">SUV</p>
      </div>
    </div>
  );
}

function Suv1() {
  return (
    <div className="absolute content-stretch flex gap-[36px] items-center left-[268px] top-[129px]" data-name="SUV">
      <Suv />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[14px] text-right tracking-[-0.28px] w-[72px]">
        <p className="leading-[1.5]">9,478</p>
      </div>
    </div>
  );
}

function Chart() {
  return (
    <div className="relative size-[220px]" data-name="Chart">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 220 220">
        <g id="Chart">
          <path d={svgPaths.p331b2b00} fill="var(--fill-0, #63A9E8)" id="Ellipse 27" />
          <path d={svgPaths.p38011c80} fill="var(--fill-0, #2185DE)" id="Ellipse 28" />
          <path d={svgPaths.p19cdb780} fill="var(--fill-0, #175D9C)" id="Ellipse 34" />
          <path d={svgPaths.p19b0d000} fill="var(--fill-0, #0D3559)" id="Ellipse 35" />
          <path d={svgPaths.p3ba89fb1} fill="var(--fill-0, #A6CEF2)" id="Ellipse 33" />
        </g>
      </svg>
    </div>
  );
}

function Top5CarRental1() {
  return (
    <div className="absolute bg-white h-[324px] left-[884px] overflow-clip rounded-[10px] top-[32px] w-[524px]" data-name="Top 5 Car Rental">
      <Top5CarRental />
      <RentalCar />
      <SportCar1 />
      <Mpv1 />
      <Coupe1 />
      <Hatchback1 />
      <Suv1 />
      <div className="absolute flex items-center justify-center left-[24px] size-[220px] top-[80px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Chart />
        </div>
      </div>
    </div>
  );
}

function RecentTransaction() {
  return (
    <div className="absolute content-stretch flex gap-[216px] items-start leading-[0] left-[24px] top-[24px]" data-name="Recent Transaction">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[24px] justify-center relative shrink-0 text-[#1a202c] text-[20px] tracking-[-0.6px] w-[192px]">
        <p className="leading-[1.5]">Recent Transaction</p>
      </div>
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[24px] justify-center relative shrink-0 text-[#3563e9] text-[12px] text-right w-[68px]">
        <p className="leading-[2]">View All</p>
      </div>
    </div>
  );
}

function Car() {
  return (
    <div className="[grid-area:1_/_1] h-[70px] ml-0 mt-0 overflow-clip relative rounded-[8px] w-[132px]" data-name="car">
      <div className="absolute flex h-[36px] items-center justify-center left-[9px] top-[17px] w-[114px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[36px] relative w-[114px]" data-name="car">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[235.37%] left-0 max-w-none top-[-75%] w-full" src={imgCar} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Type() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Type">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] tracking-[-0.24px] w-[108px]">
        <p className="leading-[normal]">Sport Car</p>
      </div>
    </div>
  );
}

function CarName1() {
  return (
    <div className="[grid-area:1_/_1] content-stretch flex flex-col gap-[8px] items-start ml-[148px] mt-[11px] relative" data-name="Car Name">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[108px]">
        <p className="leading-[1.5]">Nissan GT - R</p>
      </div>
      <Type />
    </div>
  );
}

function Date4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Date">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] text-right tracking-[-0.24px] w-[108px]">
        <p className="leading-[normal]">20 July</p>
      </div>
    </div>
  );
}

function Price() {
  return (
    <div className="[grid-area:1_/_1] content-stretch flex flex-col gap-[8px] items-start ml-[368px] mt-[11px] relative" data-name="Price">
      <Date4 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-right tracking-[-0.32px] w-[108px]">
        <p className="leading-[1.5]">$80.00</p>
      </div>
    </div>
  );
}

function RecentTransaction1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Recent Transaction  1">
      <Car />
      <CarName1 />
      <Price />
    </div>
  );
}

function Car1() {
  return (
    <div className="[grid-area:1_/_1] h-[70px] ml-0 mt-0 overflow-clip relative rounded-[8px] w-[132px]" data-name="car">
      <div className="absolute h-[36px] left-[8px] top-[17px] w-[116px]" data-name="car">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[172.41%] left-[-7.04%] max-w-none top-[-48.28%] w-[109.39%]" src={imgCar1} />
        </div>
      </div>
    </div>
  );
}

function Type1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Type">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] tracking-[-0.24px] w-[108px]">
        <p className="leading-[normal]">Sport Car</p>
      </div>
    </div>
  );
}

function CarName2() {
  return (
    <div className="[grid-area:1_/_1] content-stretch flex flex-col gap-[8px] items-start ml-[148px] mt-[11px] relative" data-name="Car Name">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[108px]">
        <p className="leading-[1.5]">Koegnigsegg</p>
      </div>
      <Type1 />
    </div>
  );
}

function Date5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Date">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] text-right tracking-[-0.24px] w-[108px]">
        <p className="leading-[normal]">19 July</p>
      </div>
    </div>
  );
}

function Price1() {
  return (
    <div className="[grid-area:1_/_1] content-stretch flex flex-col gap-[8px] items-start ml-[368px] mt-[11px] relative" data-name="Price">
      <Date5 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-right tracking-[-0.32px] w-[108px]">
        <p className="leading-[1.5]">$99.00</p>
      </div>
    </div>
  );
}

function RecentTransaction2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Recent Transaction 2">
      <Car1 />
      <CarName2 />
      <Price1 />
    </div>
  );
}

function Car2() {
  return (
    <div className="[grid-area:1_/_1] h-[70px] ml-0 mt-0 overflow-clip relative rounded-[8px] w-[132px]" data-name="car">
      <div className="absolute flex h-[36px] items-center justify-center left-[8px] top-[17px] w-[116px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[36px] relative w-[116px]" data-name="car">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCar2} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Type2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Type">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] tracking-[-0.24px] w-[108px]">
        <p className="leading-[normal]">Sport Car</p>
      </div>
    </div>
  );
}

function CarName3() {
  return (
    <div className="[grid-area:1_/_1] content-stretch flex flex-col gap-[8px] items-start ml-[148px] mt-[11px] relative" data-name="Car Name">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[108px]">
        <p className="leading-[1.5]">Rolls - Royce</p>
      </div>
      <Type2 />
    </div>
  );
}

function Date6() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Date">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] text-right tracking-[-0.24px] w-[108px]">
        <p className="leading-[normal]">18 July</p>
      </div>
    </div>
  );
}

function Price2() {
  return (
    <div className="[grid-area:1_/_1] content-stretch flex flex-col gap-[8px] items-start ml-[368px] mt-[11px] relative" data-name="Price">
      <Date6 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-right tracking-[-0.32px] w-[108px]">
        <p className="leading-[1.5]">$96.00</p>
      </div>
    </div>
  );
}

function RecentTransaction3() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Recent Transaction 3">
      <Car2 />
      <CarName3 />
      <Price2 />
    </div>
  );
}

function Car3() {
  return (
    <div className="[grid-area:1_/_1] h-[70px] ml-0 mt-0 overflow-clip relative rounded-[8px] w-[132px]" data-name="car">
      <div className="absolute flex h-[44px] items-center justify-center left-[11px] top-[13px] w-[110px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[44px] relative w-[110px]" data-name="car">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[109.8%] left-[-3.38%] max-w-none top-[-4.9%] w-[107.55%]" src={imgCar3} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Type3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Type">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] tracking-[-0.24px] w-[108px]">
        <p className="leading-[normal]">SUV</p>
      </div>
    </div>
  );
}

function CarName4() {
  return (
    <div className="[grid-area:1_/_1] content-stretch flex flex-col gap-[8px] items-start ml-[148px] mt-[11px] relative" data-name="Car Name">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[108px]">
        <p className="leading-[1.5]">CR - V</p>
      </div>
      <Type3 />
    </div>
  );
}

function Date7() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Date">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#90a3bf] text-[12px] text-right tracking-[-0.24px] w-[108px]">
        <p className="leading-[normal]">17 July</p>
      </div>
    </div>
  );
}

function Price3() {
  return (
    <div className="[grid-area:1_/_1] content-stretch flex flex-col gap-[8px] items-start ml-[368px] mt-[11px] relative" data-name="Price">
      <Date7 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-right tracking-[-0.32px] w-[108px]">
        <p className="leading-[1.5]">$80.00</p>
      </div>
    </div>
  );
}

function RecentTransaction4() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Recent Transaction 4">
      <Car3 />
      <CarName4 />
      <Price3 />
    </div>
  );
}

function RecentTransaction5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[24px] top-[80px]" data-name="Recent Transaction">
      <RecentTransaction1 />
      <div className="h-0 relative shrink-0 w-[476px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 476 1">
            <line id="Line 1" stroke="var(--stroke-0, #C3D4E9)" strokeLinecap="round" strokeOpacity="0.4" x1="0.5" x2="475.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <RecentTransaction2 />
      <div className="h-0 relative shrink-0 w-[476px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 476 1">
            <line id="Line 1" stroke="var(--stroke-0, #C3D4E9)" strokeLinecap="round" strokeOpacity="0.4" x1="0.5" x2="475.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <RecentTransaction3 />
      <div className="h-0 relative shrink-0 w-[476px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 476 1">
            <line id="Line 1" stroke="var(--stroke-0, #C3D4E9)" strokeLinecap="round" strokeOpacity="0.4" x1="0.5" x2="475.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <RecentTransaction4 />
    </div>
  );
}

function RecentTransaction6() {
  return (
    <div className="absolute bg-white h-[480px] left-[884px] overflow-clip rounded-[10px] top-[388px] w-[524px]" data-name="Recent Transaction">
      <RecentTransaction />
      <RecentTransaction5 />
    </div>
  );
}

function Desktop() {
  return (
    <div className="absolute bg-[#f6f7f9] h-[900px] left-0 overflow-clip top-[124px] w-[1440px]" data-name="Desktop - 1">
      <NavBar />
      <DetailsRental />
      <Top5CarRental1 />
      <RecentTransaction6 />
    </div>
  );
}

function NavBarTop() {
  return <div className="absolute bg-white border border-[rgba(195,212,233,0.4)] border-solid h-[124px] left-0 top-0 w-[1440px]" data-name="Nav Bar Top" />;
}

function VuesaxBoldHeart() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/bold/heart">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="heart">
          <path d={svgPaths.p3f458d80} fill="var(--fill-0, #3D5278)" id="Vector" />
          <g id="Vector_2" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function VuesaxBoldHeart1() {
  return (
    <div className="[grid-area:1_/_1] ml-[10px] mt-[10px] relative size-[24px]" data-name="vuesax/bold/heart">
      <VuesaxBoldHeart />
    </div>
  );
}

function Like() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Like">
      <VuesaxBoldHeart1 />
      <div className="[grid-area:1_/_1] border border-[rgba(195,212,233,0.4)] border-solid ml-0 mt-0 opacity-80 rounded-[90px] size-[44px]" data-name="button" />
    </div>
  );
}

function VuesaxBoldNotification() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/bold/notification">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="notification">
          <path d={svgPaths.pcd71700} fill="var(--fill-0, #3D5278)" id="Vector" />
          <path d={svgPaths.p144aa1f0} fill="var(--fill-0, #3D5278)" id="Vector_2" />
          <g id="Vector_3" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function VuesaxBoldNotification1() {
  return (
    <div className="[grid-area:1_/_1] ml-[10px] mt-[10px] relative size-[24px]" data-name="vuesax/bold/notification">
      <VuesaxBoldNotification />
    </div>
  );
}

function Notification() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Notification">
      <VuesaxBoldNotification1 />
      <div className="[grid-area:1_/_1] border border-[rgba(195,212,233,0.4)] border-solid ml-0 mt-0 opacity-80 rounded-[90px] size-[44px]" data-name="button" />
      <div className="[grid-area:1_/_1] ml-[31px] mt-[2px] relative size-[11px]" data-name="Notif">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
          <circle cx="5.5" cy="5.5" fill="var(--fill-0, #FF4423)" id="Notif" r="5.5" />
        </svg>
      </div>
    </div>
  );
}

function VuesaxBoldSetting() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/bold/setting-2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="setting-2">
          <path d={svgPaths.p3f496a00} fill="var(--fill-0, #3D5278)" id="Vector" />
          <g id="Vector_2" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function VuesaxBoldSetting1() {
  return (
    <div className="[grid-area:1_/_1] ml-[10px] mt-[10px] relative size-[24px]" data-name="vuesax/bold/setting-2">
      <VuesaxBoldSetting />
    </div>
  );
}

function Settings1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Settings">
      <VuesaxBoldSetting1 />
      <div className="[grid-area:1_/_1] border border-[rgba(195,212,233,0.4)] border-solid ml-0 mt-0 opacity-80 rounded-[90px] size-[44px]" data-name="button" />
    </div>
  );
}

function Profil() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Profil">
      <div className="[grid-area:1_/_1] ml-0 mt-0 relative rounded-[90px] size-[44px]" data-name="Image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[90px] size-full" src={imgImage} />
      </div>
    </div>
  );
}

function ProfilNotification() {
  return (
    <div className="absolute content-stretch flex gap-[20px] items-start leading-[0] left-[1172px] top-[40px]" data-name="Profil & Notification">
      <Like />
      <Notification />
      <Settings1 />
      <Profil />
    </div>
  );
}

function VuesaxLinearSearchNormal() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/search-normal">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="search-normal">
          <path d={svgPaths.p6857980} id="Vector" stroke="var(--stroke-0, #3D5278)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M22 22L20 20" id="Vector_2" stroke="var(--stroke-0, #3D5278)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <g id="Vector_3" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function SearchNormal() {
  return (
    <div className="absolute left-[292px] size-[24px] top-[50px]" data-name="search-normal">
      <VuesaxLinearSearchNormal />
    </div>
  );
}

function VuesaxLinearFilter() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/filter">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="filter">
          <path d="M22 6.5H16" id="Vector" stroke="var(--stroke-0, #3D5278)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d="M6 6.5H2" id="Vector_2" stroke="var(--stroke-0, #3D5278)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d={svgPaths.p36b84900} id="Vector_3" stroke="var(--stroke-0, #3D5278)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d="M22 17.5H18" id="Vector_4" stroke="var(--stroke-0, #3D5278)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d="M8 17.5H2" id="Vector_5" stroke="var(--stroke-0, #3D5278)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <path d={svgPaths.p2a70c980} id="Vector_6" stroke="var(--stroke-0, #3D5278)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          <g id="Vector_7" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function VuesaxLinearFilter1() {
  return (
    <div className="absolute left-[720px] size-[24px] top-[50px]" data-name="vuesax/linear/filter">
      <VuesaxLinearFilter />
    </div>
  );
}

function Search() {
  return (
    <div className="absolute contents left-[272px] top-[40px]" data-name="Search">
      <div className="absolute bg-white border border-[rgba(195,212,233,0.4)] border-solid h-[44px] left-[272px] rounded-[70px] top-[40px] w-[492px]" data-name="Button" />
      <div className="absolute flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] left-[336px] text-[#3d5278] text-[14px] text-justify top-[62px] tracking-[-0.28px] translate-y-[-50%] w-[149px]">
        <p className="leading-[1.5]">Search something here</p>
      </div>
      <SearchNormal />
      <VuesaxLinearFilter1 />
    </div>
  );
}

export default function HfDashboardAdminCarRent() {
  return (
    <div className="relative size-full" data-name="HF - Dashboard Admin Car Rent">
      <Desktop />
      <NavBarTop />
      <div className="absolute flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[44px] justify-center leading-[0] left-[60px] text-[#3563e9] text-[32px] top-[62px] tracking-[-0.96px] translate-y-[-50%] w-[148px]">
        <p className="leading-[1.5]">MORENT</p>
      </div>
      <ProfilNotification />
      <Search />
    </div>
  );
}