import { ShoppingBag, Coins, Star } from "lucide-react";

const products = [
  { id: 1, name: "Exclusive Photo Set", creator: "Luna Star", price: 200, rating: 4.8, type: "Digital" },
  { id: 2, name: "Custom Video Message", creator: "Jade Moon", price: 500, rating: 4.9, type: "Digital" },
  { id: 3, name: "Signed Poster", creator: "Ruby Rose", price: 150, rating: 4.7, type: "Physical" },
  { id: 4, name: "Premium Content Bundle", creator: "Diamond Kay", price: 800, rating: 5.0, type: "Digital" },
  { id: 5, name: "Worn Accessory", creator: "Crystal Eve", price: 1000, rating: 4.6, type: "Physical" },
  { id: 6, name: "Voice Note Pack", creator: "Sapphire", price: 300, rating: 4.8, type: "Digital" },
];

const Shop = () => (
  <div className="min-h-screen px-6 py-8">
    <div className="mb-8">
      <h1 className="text-3xl font-bold font-display">
        Creator <span className="text-primary">Shop</span>
      </h1>
      <p className="mt-1 text-muted-foreground">Exclusive products from your favorite creators</p>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <div key={p.id} className="rounded-xl border border-border bg-card overflow-hidden hover:glow-border transition-all hover:scale-[1.01]">
          <div className="aspect-square bg-secondary flex items-center justify-center">
            <ShoppingBag className="h-12 w-12 text-muted-foreground/20" />
          </div>
          <div className="p-4">
            <span className="text-xs text-primary font-medium">{p.type}</span>
            <h3 className="mt-1 font-semibold">{p.name}</h3>
            <p className="text-xs text-muted-foreground">by {p.creator}</p>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-1 text-sm font-bold">
                <Coins className="h-3.5 w-3.5 text-primary" /> {p.price}
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="h-3 w-3 text-primary" /> {p.rating}
              </div>
            </div>
            <button className="mt-3 w-full rounded-lg bg-primary/10 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20">
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Shop;
