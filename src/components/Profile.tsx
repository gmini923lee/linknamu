type ProfileProps = {
  name: string;
  bio: string;
  imageUrl?: string;
};

export default function Profile({ name, bio, imageUrl }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center">
      {/* 흰 테두리와 따뜻한 그림자로 살짝 떠 있는 느낌을 줍니다. */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_18px_40px_-12px_rgba(140,80,45,0.35),0_4px_12px_-4px_rgba(140,80,45,0.15)]">
        <div className="h-28 w-28 overflow-hidden rounded-full bg-[#f6e2d3] sm:h-32 sm:w-32">
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageUrl} alt={`${name} 프로필 사진`} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-3xl font-semibold text-[#a07862]">
              {name.charAt(0)}
            </div>
          )}
        </div>
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-[#2f231d]">{name}</h1>
      <p className="mt-2 max-w-xs text-balance text-[15px] leading-relaxed text-[#7a655a]">{bio}</p>
    </section>
  );
}
