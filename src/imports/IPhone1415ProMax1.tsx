import imgEllipse1 from "figma:asset/918d3fcc78b7514dbdf3e803e9545ba8b41b4df0.png";
import imgWhatsapp1 from "figma:asset/a8f1ffe5b36a9a8e825f1844c5bd3931b2de961e.png";
import imgX1 from "figma:asset/8f2e14f9a21d836cf7a38164c7ffec3ce62f2f2f.png";
import imgLink1 from "figma:asset/427cb9be08387386337f69ca9b36512de5163353.png";

export default function IPhone1415ProMax() {
  return (
    <div className="relative size-full" data-name="iPhone 14 & 15 Pro Max - 1" style={{ backgroundImage: "linear-gradient(124.129deg, rgb(5, 130, 36) 41.352%, rgb(8, 33, 14) 50.721%, rgb(2, 24, 8) 59.909%)" }}>
      <div className="absolute bg-[#d9d9d9] h-[53px] left-[80px] top-[611px] w-[235px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[88px] not-italic text-[15px] text-black text-nowrap top-[626px]">DARKO SARKODIE EMMANUEL</p>
      <div className="absolute bg-[#071e0c] h-[211px] left-[41px] top-[44px] w-[360px]" />
      <div className="absolute h-[336px] left-[74px] top-[275px] w-[356px]">
        <img alt="" className="block max-w-none size-full" height="336" src={imgEllipse1} width="356" />
      </div>
      <div className="absolute left-[342px] size-[59px] top-[849px]" data-name="whatsapp 1">
        <img alt="" className="absolute inset-0 max-w-none mix-blend-color-dodge object-50%-50% object-contain pointer-events-none size-full" src={imgWhatsapp1} />
      </div>
      <div className="absolute h-[59px] left-[136px] top-[850px] w-[79px]" data-name="x 1">
        <img alt="" className="absolute inset-0 max-w-none mix-blend-color-dodge object-50%-50% object-cover pointer-events-none size-full" src={imgX1} />
      </div>
      <div className="absolute left-[37px] rounded-[600px] size-[60px] top-[849px]" data-name="link 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[600px] size-full" src={imgLink1} />
      </div>
    </div>
  );
}