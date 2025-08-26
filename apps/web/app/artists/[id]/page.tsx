import { client } from "@/lib/client";
import type { ApiResponse } from "@/lib/client";
import { ArtistBio } from "@/components/artists/ArtistBio";
import { SocialLinks } from "@/components/artists/SocialLinks";
export const revalidate = false;

interface PageProps {
  params: { id: string };
}

export default async function ArtistPage({ params }: PageProps) {
  type Artist = ApiResponse<"/api/artists/{id}">;
  const { id } = params;

  const { data, error } = await client.GET<Artist, unknown>("/api/artists/{id}", {
    params: {
      path: { id: Number(id) },
      query: {
        throttle: Number(process.env.NEXT_PUBLIC_THROTTLE ?? 0),
      },
    },
  });
  if (error || !data) {
    return <div className="p-6">Failed to load</div>;
  }
  const artistWithNoConcerts = { ...(data && typeof data === "object" ? data : {}), concerts: [] };

  return (
    <main className="container mx-auto px-4 py-6 space-y-4">
      <ArtistBio artist={artistWithNoConcerts} />
      <SocialLinks artist={artistWithNoConcerts} />
    </main>
  );
}
