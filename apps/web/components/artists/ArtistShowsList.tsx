import { client } from "@/lib/client";
import type { ApiResponse } from "@/lib/client";
import { ConcertList } from "@/components/artists/ConcertList";
export async function ArtistShowsList({ id }: { id: number }) {
  type Artist = ApiResponse<"/api/artists/{id}">;

  const { data, error } = await client.GET("/api/artists/{id}", {
    params: {
      path: { id },
      query: {
        throttle: Number(process.env.NEXT_PUBLIC_THROTTLE ?? 0),
      },
    },
  });

  if (error || !data) {
    return <div className="p-4 text-sm">Failed to load shows</div>;
  }
   const artist = data as Artist;

  return <ConcertList artist={artist} />;
}
