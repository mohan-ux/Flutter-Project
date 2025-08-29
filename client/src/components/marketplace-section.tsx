import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/App";
import { Link } from "wouter";

export default function MarketplaceSection() {
  const { user } = useAuth();
  const { toast } = useToast();

  const { data: items = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/marketplace"]
  });

  const addToCartMutation = useMutation({
    mutationFn: async (itemId: string) => {
      const item = items.find((i: any) => i.id === itemId);
      if (!item) throw new Error("Item not found");

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id,
          itemId: itemId,
          quantity: 1,
          totalPrice: item.price
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to add to cart");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Added to Cart",
        description: "Item has been added to your cart successfully."
      });
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add item to cart",
        variant: "destructive"
      });
    }
  });

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Marketplace</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="border border-border rounded-lg p-4 animate-pulse">
                <div className="w-full h-32 bg-muted rounded-md mb-3"></div>
                <div className="h-4 bg-muted rounded w-3/4 mb-1"></div>
                <div className="h-3 bg-muted rounded w-1/2 mb-2"></div>
                <div className="flex justify-between items-center">
                  <div className="h-4 bg-muted rounded w-1/4"></div>
                  <div className="h-8 bg-muted rounded w-1/3"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Marketplace</h3>
          <Link href="/marketplace">
            <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80" data-testid="button-browse-all">
              Browse All
            </Button>
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No marketplace items available.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {items.slice(0, 3).map((item: any) => (
              <div 
                key={item.id} 
                className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow"
                data-testid={`card-marketplace-${item.id}`}
              >
                {item.imageUrl ? (
                  <img 
                    src={item.imageUrl} 
                    alt={item.name} 
                    className="w-full h-32 object-cover rounded-md mb-3"
                    data-testid={`img-marketplace-${item.id}`}
                  />
                ) : (
                  <div className="w-full h-32 bg-muted rounded-md mb-3 flex items-center justify-center">
                    <span className="text-muted-foreground text-sm">No image</span>
                  </div>
                )}
                <h4 className="font-medium text-foreground mb-1" data-testid={`text-marketplace-name-${item.id}`}>
                  {item.name}
                </h4>
                <p className="text-sm text-muted-foreground mb-2" data-testid={`text-marketplace-supplier-${item.id}`}>
                  {item.supplier}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-foreground" data-testid={`text-marketplace-price-${item.id}`}>
                    ${item.price}
                  </span>
                  <Button
                    size="sm"
                    onClick={() => addToCartMutation.mutate(item.id)}
                    disabled={addToCartMutation.isPending || !item.inStock}
                    data-testid={`button-add-cart-${item.id}`}
                  >
                    {addToCartMutation.isPending ? "Adding..." : 
                     !item.inStock ? "Out of Stock" : "Add to Cart"}
                  </Button>
                </div>
                {item.inStock <= 5 && item.inStock > 0 && (
                  <p className="text-xs text-orange-600 mt-2">
                    Only {item.inStock} left!
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
