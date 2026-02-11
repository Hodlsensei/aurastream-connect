import { useState } from "react";
import { Video, Users, Coins, Eye, Search } from "lucide-react";

const mockStreams = [
  { id: 1, name: "Luna Star", viewers: 1234, category: "Chat", isLive: true, tokens: 50 },
  { id: 2, name: "Jade Moon", viewers: 856, category: "Dance", isLive: true, tokens: 75 },
  { id: 3, name: "Ruby Rose", viewers: 2341, category: "Music", isLive: true, tokens: 100 },
  { id: 4, name: "Diamond Kay", viewers: 567, category: "Chat", isLive: true, tokens: 60 },
  { id: 5, name: "Crystal Eve", viewers: 1890, category: "Art", isLive: true, tokens: 80 },
  { id: 6, name: "Sapphire", viewers: 445, category: "Talk", isLive: false, tokens: 40 },
];

const Streams = () => {
  const [search, setSearch] = useState("");

  const filtered = mockStreams.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-display">
          Live <span className="text-primary">Streams</span>
        </h1>
        <p className="mt-1 text-muted-foreground">Watch creators live and interact in real-time</p>
      </div>

      {/* Search */}
      <div className="mb-6 flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 max-w-md">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search streams..."
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/50"
        />
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((stream) => (
          <div
            key={stream.id}
            className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:glow-border hover:scale-[1.01]"
          >
            {/* Video placeholder */}
            <div className="relative aspect-video bg-secondary">
              <div className="absolute inset-0 flex items-center justify-center">
                <Video className="h-12 w-12 text-muted-foreground/30" />
              </div>
              {stream.isLive && (
                <span className="absolute left-3 top-3 flex items-center gap-1 rounded-md bg-live px-2 py-0.5 text-xs font-bold text-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-foreground live-pulse" />
                  LIVE
                </span>
              )}
              <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-md bg-background/80 px-2 py-0.5 text-xs">
                <Eye className="h-3 w-3" /> {stream.viewers.toLocaleString()}
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{stream.name}</h3>
                <span className="text-xs text-muted-foreground">{stream.category}</span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-primary">
                  <Coins className="h-3 w-3" /> {stream.tokens} tokens/min
                </div>
                <button className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/20">
                  Watch
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Streams;
