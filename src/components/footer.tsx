import { Camera, MessageCircle, Share2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1d4f8d] text-white">
      <div className="mx-auto grid max-w-[800px] grid-cols-3 gap-8 px-10 py-7">
        <div>
          <h3 className="mb-5 text-[15px] font-bold">Filters</h3>
          <div className="flex gap-4 text-xs text-white/75"><span>All</span><span>Electronics</span></div>
          <p className="mt-7 text-[11px] text-white/70">© 2024 American</p>
        </div>
        <div>
          <h3 className="mb-5 text-[15px] font-bold">About Us</h3>
          <p className="text-xs text-white/75">About Us</p>
          <p className="mt-4 text-xs text-white/75">Contact</p>
        </div>
        <div>
          <h3 className="mb-5 text-[15px] font-bold">Follow Us</h3>
          <div className="flex gap-4"><span className="grid h-7 w-7 place-items-center rounded-full border border-white/20"><Share2 className="h-4 w-4" /></span><span className="grid h-7 w-7 place-items-center rounded-full border border-white/20"><MessageCircle className="h-4 w-4" /></span><span className="grid h-7 w-7 place-items-center rounded-full border border-white/20"><Camera className="h-4 w-4" /></span></div>
        </div>
      </div>
    </footer>
  );
}
