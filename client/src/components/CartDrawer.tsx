import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ShoppingCart, Plus, Minus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getSessionId } from "@/lib/sessionId";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { CartItem, MenuItem } from "@shared/schema";

export function CartDrawer() {
  const sessionId = getSessionId();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    instructions: "",
  });

  const { data: cartItems = [], isLoading } = useQuery<Array<CartItem & { menuItem: MenuItem }>>({
    queryKey: ["/api/cart", sessionId],
  });

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ id, quantity }: { id: number; quantity: number }) => {
      return await apiRequest("PATCH", `/api/cart/${id}`, { quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", sessionId] });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest("DELETE", `/api/cart/${id}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", sessionId] });
      toast({ title: "Item removed from cart" });
    },
  });

  const placeOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      return await apiRequest("POST", "/api/orders", orderData);
    },
    onSuccess: async () => {
      await apiRequest("DELETE", `/api/cart/clear/${sessionId}`, {});
      queryClient.invalidateQueries({ queryKey: ["/api/cart", sessionId] });
      setIsOpen(false);
      setIsCheckingOut(false);
      setCustomerInfo({ name: "", phone: "", email: "", address: "", instructions: "" });
      toast({
        title: "Order Placed Successfully!",
        description: "We'll contact you shortly to confirm your order.",
      });
    },
  });

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.menuItem.price) * item.quantity,
    0
  );

  const handlePlaceOrder = () => {
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const orderData = {
      customerName: customerInfo.name,
      customerPhone: customerInfo.phone,
      customerEmail: customerInfo.email || undefined,
      deliveryAddress: customerInfo.address,
      specialInstructions: customerInfo.instructions || undefined,
      totalAmount: totalAmount.toString(),
      status: "pending",
      items: cartItems.map(item => ({
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        priceAtOrder: item.menuItem.price,
      })),
    };

    placeOrderMutation.mutate(orderData);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          size="lg"
          className="fixed bottom-6 right-6 z-40 shadow-2xl rounded-full px-6"
          data-testid="button-cart-open"
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          Cart {cartCount > 0 && `(${cartCount})`}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto" data-testid="sheet-cart">
        <SheetHeader>
          <SheetTitle className="font-serif text-3xl">
            {isCheckingOut ? "Checkout" : "Your Cart"}
          </SheetTitle>
          <SheetDescription>
            {isCheckingOut
              ? "Complete your order details"
              : `${cartCount} item${cartCount !== 1 ? "s" : ""} in your cart`}
          </SheetDescription>
        </SheetHeader>

        {!isCheckingOut ? (
          <div className="mt-8 space-y-4">
            {isLoading ? (
              <p className="text-center text-muted-foreground">Loading cart...</p>
            ) : cartItems.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Your cart is empty</p>
              </div>
            ) : (
              <>
                {cartItems.map((item) => (
                  <Card key={item.id} data-testid={`cart-item-${item.id}`}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                          <h4 className="font-semibold" data-testid={`cart-item-name-${item.id}`}>
                            {item.menuItem.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            ₹{item.menuItem.price} each
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItemMutation.mutate(item.id)}
                          data-testid={`button-remove-${item.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                              updateQuantityMutation.mutate({
                                id: item.id,
                                quantity: Math.max(1, item.quantity - 1),
                              })
                            }
                            disabled={item.quantity <= 1}
                            data-testid={`button-decrease-${item.id}`}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-12 text-center font-semibold" data-testid={`cart-item-quantity-${item.id}`}>
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                              updateQuantityMutation.mutate({
                                id: item.id,
                                quantity: item.quantity + 1,
                              })
                            }
                            data-testid={`button-increase-${item.id}`}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                        <p className="font-semibold text-lg text-accent" data-testid={`cart-item-total-${item.id}`}>
                          ₹{(parseFloat(item.menuItem.price) * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <Card className="bg-accent/5">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">Total Amount:</span>
                      <span className="text-2xl font-bold text-accent" data-testid="text-cart-total">
                        ₹{totalAmount.toFixed(2)}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => setIsCheckingOut(true)}
                  data-testid="button-proceed-checkout"
                >
                  Proceed to Checkout
                </Button>
              </>
            )}
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="checkout-name">Full Name *</Label>
              <Input
                id="checkout-name"
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                placeholder="Enter your name"
                data-testid="input-checkout-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="checkout-phone">Phone Number *</Label>
              <Input
                id="checkout-phone"
                type="tel"
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                placeholder="+91 XXXXX XXXXX"
                data-testid="input-checkout-phone"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="checkout-email">Email (Optional)</Label>
              <Input
                id="checkout-email"
                type="email"
                value={customerInfo.email}
                onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                placeholder="your@email.com"
                data-testid="input-checkout-email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="checkout-address">Delivery Address *</Label>
              <Textarea
                id="checkout-address"
                value={customerInfo.address}
                onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                placeholder="Enter your complete delivery address"
                rows={3}
                data-testid="textarea-checkout-address"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="checkout-instructions">Special Instructions (Optional)</Label>
              <Textarea
                id="checkout-instructions"
                value={customerInfo.instructions}
                onChange={(e) => setCustomerInfo({ ...customerInfo, instructions: e.target.value })}
                placeholder="Any special requests or instructions"
                rows={2}
                data-testid="textarea-checkout-instructions"
              />
            </div>

            <Card className="bg-accent/5">
              <CardContent className="p-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Order Total:</span>
                  <span className="text-xl font-bold text-accent">₹{totalAmount.toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setIsCheckingOut(false)}
                data-testid="button-back-to-cart"
              >
                Back
              </Button>
              <Button
                className="flex-1"
                onClick={handlePlaceOrder}
                disabled={placeOrderMutation.isPending}
                data-testid="button-place-order"
              >
                {placeOrderMutation.isPending ? "Placing Order..." : "Place Order"}
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
