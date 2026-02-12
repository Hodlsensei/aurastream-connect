import { useState, useEffect } from "react";
import { Video, Users, Eye, Search, Filter, Sparkles, TrendingUp } from "lucide-react";
import { streamsService, Stream, AgoraCredentials } from "@/services/streams.service";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { StreamViewer } from "@/components/StreamViewer";

const categories = [
  { id: "all", label: "All", icon: Sparkles },
  { id: "women", label: "Women", icon: Users },
  { id: "men", label: "Men", icon: Users },
  { id: "couples", label: "Couples", icon: Users },
  { id: "trans", label: "Trans", icon: Users },
];

const StreamCard = ({ stream, onWatch }: { stream: Stream; onWatch: (id: string) => void }) => (
  <div 
    onClick={() => onWatch(stream.id)}
    className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all hover:glow-border hover:scale-[1.02] cursor-pointer"
  >
    {/* Video Thumbnail */}
    <div className="relative aspect-[4/3] bg-gradient-to-br from-secondary to-background overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <Video className="h-16 w-16 text-muted-foreground/20" />
      </div>
      
      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Live Badge */}
      {stream.isLive && (
        <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-live/90 to-live/70 backdrop-blur-sm px-2.5 py-1 shadow-lg">
          <span className="h-2 w-2 rounded-full bg-white live-pulse" />
          <span className="text-xs font-bold text-white">LIVE</span>
        </div>
      )}
      
      {/* Viewer Count */}
      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-background/80 backdrop-blur-sm px-2.5 py-1">
        <Eye className="h-3.5 w-3.5 text-primary" />
        <span className="text-xs font-semibold text-foreground">{stream.viewers.toLocaleString()}</span>
      </div>
      
      {/* Category Tag */}
      <div className="absolute bottom-3 right-3 rounded-lg bg-primary/10 backdrop-blur-sm px-2.5 py-1">
        <span className="text-xs font-medium text-primary">{stream.category}</span>
      </div>
    </div>

    {/* Stream Info */}
    <div className="p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-foreground truncate group-hover:text-primary transition-colors">
            {stream.name}
          </h3>
        </div>
        <div className="flex items-center gap-1 text-xs font-semibold text-primary whitespace-nowrap">
          {stream.tokens} <span className="text-muted-foreground text-[10px]">tkn/min</span>
        </div>
      </div>
    </div>
  </div>
);

const StreamSkeleton = () => (
  <div className="overflow-hidden rounded-xl border border-border bg-card">
    <div className="aspect-[4/3] bg-secondary animate-pulse" />
    <div className="p-3 space-y-2">
      <div className="h-4 bg-secondary rounded animate-pulse" />
      <div className="h-3 bg-secondary rounded w-2/3 animate-pulse" />
    </div>
  </div>
);

const Index = () => {
  const [streams, setStreams] = useState<Stream[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewingStream, setViewingStream] = useState<{ stream: Stream; credentials: AgoraCredentials } | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchStreams();
  }, []);

  const fetchStreams = async () => {
    try {
      setIsLoading(true);
      const data = await streamsService.getLiveStreams();
      setStreams(data);
    } catch (err: any) {
      console.error('Failed to load streams:', err);
      // Show mock data for demonstration
      setStreams([
        { id: '1', name: 'SweetAngel23', category: 'Women', viewers: 2451, tokens: 12, isLive: true },
        { id: '2', name: 'HotCouple88', category: 'Couples', viewers: 1823, tokens: 15, isLive: true },
        { id: '3', name: 'MuscleGod', category: 'Men', viewers: 892, tokens: 10, isLive: true },
        { id: '4', name: 'BeautyQueen', category: 'Women', viewers: 3205, tokens: 18, isLive: true },
        { id: '5', name: 'ExoticDoll', category: 'Trans', viewers: 1456, tokens: 14, isLive: true },
        { id: '6', name: 'WildPair', category: 'Couples', viewers: 2109, tokens: 20, isLive: true },
        { id: '7', name: 'CharmingLady', category: 'Women', viewers: 1678, tokens: 11, isLive: true },
        { id: '8', name: 'FitnessKing', category: 'Men', viewers: 734, tokens: 9, isLive: true },
        { id: '9', name: 'GlamourStar', category: 'Women', viewers: 2890, tokens: 16, isLive: true },
        { id: '10', name: 'LovebirdsXO', category: 'Couples', viewers: 1567, tokens: 17, isLive: true },
        { id: '11', name: 'DivineDream', category: 'Trans', viewers: 1234, tokens: 13, isLive: true },
        { id: '12', name: 'SeductiveSoul', category: 'Women', viewers: 2345, tokens: 15, isLive: true },
      ] as Stream[]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleWatchStream = async (streamId: string) => {
    if (!user) {
      toast.error('Please login to watch streams');
      navigate('/auth');
      return;
    }

    try {
      const agoraCredentials = await streamsService.joinStream(streamId);
      const stream = streams.find(s => s.id === streamId);
      
      if (stream) {
        setViewingStream({ stream, credentials: agoraCredentials });
      }
      
      console.log('Agora credentials:', agoraCredentials);
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to join stream';
      toast.error(message);
    }
  };

  const filtered = streams.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "all" || s.category.toLowerCase() === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="border-b border-border bg-gradient-to-b from-background to-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="text-center mb-6">
            <h1 className="text-4xl sm:text-5xl font-bold font-display mb-3">
              Watch <span className="text-primary gold-glow">Live</span> Now
            </h1>
            <p className="text-muted-foreground text-lg">
              Thousands of live streams, real-time interaction
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for models..."
                className="w-full rounded-xl border border-border bg-card/50 backdrop-blur-sm pl-12 pr-4 py-3.5 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground/50"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                    selectedCategory === cat.id
                      ? "bg-primary text-white shadow-primary"
                      : "bg-card border border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Streams Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span>
              <span className="font-semibold text-primary">{filtered.length}</span> models online
            </span>
          </div>
          <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground hover:bg-secondary transition-colors">
            <Filter className="h-4 w-4" />
            More Filters
          </button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {[...Array(15)].map((_, i) => (
              <StreamSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <Video className="h-16 w-16 text-muted-foreground/30 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No streams found</h3>
            <p className="text-muted-foreground">
              {search ? 'Try a different search term' : 'No models are currently streaming in this category'}
            </p>
          </div>
        )}

        {/* Streams Grid */}
        {!isLoading && filtered.length > 0 && (
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filtered.map((stream) => (
              <StreamCard key={stream.id} stream={stream} onWatch={handleWatchStream} />
            ))}
          </div>
        )}
      </div>

      {/* Stream Viewer Modal */}
      {viewingStream && (
        <StreamViewer
          stream={viewingStream.stream}
          agoraCredentials={viewingStream.credentials}
          onClose={() => setViewingStream(null)}
        />
      )}
    </div>
  );
};

export default Index;