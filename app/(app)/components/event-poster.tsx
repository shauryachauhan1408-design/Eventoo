import Image from "next/image";

export function EventPoster({ posterKey }: { posterKey?: string }) {
  if (posterKey) {
    return (
      <Image
        alt="Event Poster"
        width={480}
        height={480}
        src={`${process.env.AWS_ENDPOINT_URL_S3}/${process.env.S3_BUCKET}/posters/${posterKey}`}
        className="absolute inset-0 h-full w-full object-cover"
        unoptimized
      />
    );
  }

  return null;
}
