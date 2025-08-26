import { Suspense } from "react";
import { client } from "@/lib/client";
import type { ApiResponse } from "@/lib/client";
import { ArtistShowsList } from "@/components/artists/ArtistShowsList";
import { ArtistBio } from "@/components/artists/ArtistBio";
import { SocialLinks } from "@/components/artists/SocialLinks";
import { ArtistConcertsSkeleton } from "@/components/artists/ArtistConcertsSkeleton";

/* 
  ArtistShowsPage (Server Component)
  - Fetches artist details on the server
  - Streams shows list via <Suspense>
*/

interface PageProps {
  params: { id: string };
}

export default async function ArtistShowsPage({ params }: PageProps) {
  const { id } = params;

  type Artist = ApiResponse<"/api/artists/{id}">;

  const { data, error } = await client.GET<Artist, unknown>("/api/artists/{id}", {
    params: {
      path: { id: Number(id) },
      query: {
        throttle: Number(process.env.NEXT_PUBLIC_THROTTLE ?? 0),
      },
    },
  });

  if (error || !data) {
    return (
      <div className="p-4 text-sm text-red-600">
        Failed to load artist details
      </div>
    );
  }

  const artist = data;

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Static parts rendered immediately */}
      <ArtistBio artist={artist} />
      <SocialLinks artist={artist} />

      {/* Streaming part: shows list */}
      <Suspense fallback={<ArtistConcertsSkeleton />}>
        <ArtistShowsList id={Number(id)} />
      </Suspense>
    </div>
  );
}
