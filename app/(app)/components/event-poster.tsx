import Image from "next/image";

export function EventPoster({ posterKey }: { posterKey?: string }) {
  if (posterKey) {
    return (
      <Image
        alt="Event Poster"
        width={480}
        height={480}
        src={`${process.env.NEXT_PUBLIC_POSTER_BASE_URL}/${posterKey}`}
        className="absolute inset-0 h-full w-full object-cover"
        unoptimized
      />
    );
  }

  return null;
}
