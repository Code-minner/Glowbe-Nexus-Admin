import Image from "next/image";

export default function AuthPanel() {
  return (
    <aside className="relative hidden min-h-[560px] overflow-hidden bg-[#0B1F3A] lg:block lg:min-h-full">
      <Image
        src="/assets/auth-panel.png"
        alt=""
        fill
        priority
        sizes="(min-width: 1024px) 540px, 100vw"
        className="object-cover object-center"
      />
    </aside>
  );
}
