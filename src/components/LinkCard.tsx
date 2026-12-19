type LinkCardProps = {
  title: string;
  url: string;
};

export default function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-2xl border border-white/70 bg-white/45 px-6 py-4 text-center text-[15px] font-medium text-[#3a2c25] shadow-[0_6px_24px_-10px_rgba(140,80,45,0.25)] backdrop-blur-md transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_10px_28px_-10px_rgba(140,80,45,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a585] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdeee0] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {title}
    </a>
  );
}
