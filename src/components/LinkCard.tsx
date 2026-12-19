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
      className="block w-full rounded-xl border border-gray-300 bg-white px-4 text-gray-900 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      {title}
    </a>
  );
}
