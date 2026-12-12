import Image from "next/image";
import { photos } from "@/data/photos";

export function ChatBubble() {
  return (
    <details className="group fixed right-5 bottom-5 z-40">
      <summary aria-label="Chat with us" className="size-12 cursor-pointer list-none overflow-hidden rounded-full border-4 border-ink shadow-lg transition active:scale-95 [&::-webkit-details-marker]:hidden">
        <Image src={photos.portraits[3].src} alt="" width={48} height={48} className="size-full object-cover" />
      </summary>
      <p className="absolute right-0 bottom-14 w-60 rounded-2xl border border-line bg-white p-4 text-sm shadow-xl">
        Hi! Chat is not connected in this demo yet.
      </p>
    </details>
  );
}
