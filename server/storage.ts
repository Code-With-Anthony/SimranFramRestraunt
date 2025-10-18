import { db } from "./db";
import { eq, and, desc, gte, lte, sql } from "drizzle-orm";
import {
  menuItems,
  cartItems,
  orders,
  orderItems,
  reservations,
  reviews,
  specialOffers,
  type MenuItem,
  type InsertMenuItem,
  type CartItem,
  type InsertCartItem,
  type Order,
  type InsertOrder,
  type OrderItem,
  type Reservation,
  type InsertReservation,
  type Review,
  type InsertReview,
  type SpecialOffer,
  type InsertSpecialOffer,
} from "@shared/schema";

export interface IStorage {
  // Menu Items
  getAllMenuItems(): Promise<MenuItem[]>;
  getMenuItemsByCategory(category: string): Promise<MenuItem[]>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
  updateMenuItem(id: number, item: Partial<InsertMenuItem>): Promise<MenuItem>;
  
  // Cart
  getCartItems(sessionId: string): Promise<Array<CartItem & { menuItem: MenuItem }>>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: number, quantity: number): Promise<CartItem>;
  removeFromCart(id: number): Promise<void>;
  clearCart(sessionId: string): Promise<void>;
  
  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrderById(id: number): Promise<Order | undefined>;
  getOrderWithItems(id: number): Promise<Order & { orderItems: Array<OrderItem & { menuItem: MenuItem }> } | undefined>;
  updateOrderStatus(id: number, status: string): Promise<Order>;
  
  // Reservations
  createReservation(reservation: InsertReservation): Promise<Reservation>;
  getReservationById(id: number): Promise<Reservation | undefined>;
  getReservationsByDate(date: Date): Promise<Reservation[]>;
  updateReservationStatus(id: number, status: string): Promise<Reservation>;
  getAvailableSlots(date: Date): Promise<string[]>;
  
  // Reviews
  createReview(review: InsertReview): Promise<Review>;
  getApprovedReviews(): Promise<Review[]>;
  approveReview(id: number): Promise<Review>;
  
  // Special Offers
  getActiveOffers(): Promise<SpecialOffer[]>;
  createOffer(offer: InsertSpecialOffer): Promise<SpecialOffer>;
  updateOffer(id: number, offer: Partial<InsertSpecialOffer>): Promise<SpecialOffer>;
}

export class DatabaseStorage implements IStorage {
  // Menu Items
  async getAllMenuItems(): Promise<MenuItem[]> {
    return await db.select().from(menuItems).where(eq(menuItems.isAvailable, true));
  }

  async getMenuItemsByCategory(category: string): Promise<MenuItem[]> {
    return await db.select().from(menuItems)
      .where(and(eq(menuItems.category, category), eq(menuItems.isAvailable, true)));
  }

  async createMenuItem(item: InsertMenuItem): Promise<MenuItem> {
    const [menuItem] = await db.insert(menuItems).values(item).returning();
    return menuItem;
  }

  async updateMenuItem(id: number, item: Partial<InsertMenuItem>): Promise<MenuItem> {
    const [menuItem] = await db.update(menuItems)
      .set(item)
      .where(eq(menuItems.id, id))
      .returning();
    return menuItem;
  }

  // Cart
  async getCartItems(sessionId: string): Promise<Array<CartItem & { menuItem: MenuItem }>> {
    const items = await db
      .select()
      .from(cartItems)
      .leftJoin(menuItems, eq(cartItems.menuItemId, menuItems.id))
      .where(eq(cartItems.sessionId, sessionId));
    
    return items.map(item => ({
      ...item.cart_items,
      menuItem: item.menu_items!,
    }));
  }

  async addToCart(item: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existing = await db.select().from(cartItems)
      .where(and(
        eq(cartItems.sessionId, item.sessionId),
        eq(cartItems.menuItemId, item.menuItemId)
      ));

    if (existing.length > 0) {
      // Update quantity
      const existingItem = existing[0];
      const newQuantity = (existingItem.quantity || 1) + item.quantity;
      const [updated] = await db.update(cartItems)
        .set({ quantity: newQuantity })
        .where(eq(cartItems.id, existingItem.id))
        .returning();
      return updated;
    }

    const [cartItem] = await db.insert(cartItems).values(item).returning();
    return cartItem;
  }

  async updateCartItemQuantity(id: number, quantity: number): Promise<CartItem> {
    const [cartItem] = await db.update(cartItems)
      .set({ quantity })
      .where(eq(cartItems.id, id))
      .returning();
    return cartItem;
  }

  async removeFromCart(id: number): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.id, id));
  }

  async clearCart(sessionId: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.sessionId, sessionId));
  }

  // Orders
  async createOrder(orderData: InsertOrder): Promise<Order> {
    const { items, ...orderInfo } = orderData;
    
    const [order] = await db.insert(orders).values(orderInfo).returning();
    
    // Insert order items
    await db.insert(orderItems).values(
      items.map(item => ({
        orderId: order.id,
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        priceAtOrder: item.priceAtOrder,
      }))
    );
    
    return order;
  }

  async getOrderById(id: number): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order;
  }

  async getOrderWithItems(id: number): Promise<Order & { orderItems: Array<OrderItem & { menuItem: MenuItem }> } | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    if (!order) return undefined;

    const items = await db
      .select()
      .from(orderItems)
      .leftJoin(menuItems, eq(orderItems.menuItemId, menuItems.id))
      .where(eq(orderItems.orderId, id));

    return {
      ...order,
      orderItems: items.map(item => ({
        ...item.order_items,
        menuItem: item.menu_items!,
      })),
    };
  }

  async updateOrderStatus(id: number, status: string): Promise<Order> {
    const [order] = await db.update(orders)
      .set({ status, updatedAt: new Date() })
      .where(eq(orders.id, id))
      .returning();
    return order;
  }

  // Reservations
  async createReservation(reservation: InsertReservation): Promise<Reservation> {
    const [res] = await db.insert(reservations).values(reservation).returning();
    return res;
  }

  async getReservationById(id: number): Promise<Reservation | undefined> {
    const [reservation] = await db.select().from(reservations).where(eq(reservations.id, id));
    return reservation;
  }

  async getReservationsByDate(date: Date): Promise<Reservation[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    return await db.select().from(reservations)
      .where(and(
        gte(reservations.reservationDate, startOfDay),
        lte(reservations.reservationDate, endOfDay),
        eq(reservations.status, "confirmed")
      ));
  }

  async updateReservationStatus(id: number, status: string): Promise<Reservation> {
    const [reservation] = await db.update(reservations)
      .set({ status, updatedAt: new Date() })
      .where(eq(reservations.id, id))
      .returning();
    return reservation;
  }

  async getAvailableSlots(date: Date): Promise<string[]> {
    const bookings = await this.getReservationsByDate(date);
    
    // Restaurant hours: 11 AM - 11 PM, slots every 30 minutes
    const allSlots: string[] = [];
    for (let hour = 11; hour <= 22; hour++) {
      for (let minute of [0, 30]) {
        if (hour === 22 && minute === 30) continue; // Last slot is 10:00 PM
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        allSlots.push(time);
      }
    }

    // Filter out booked slots (assume 2-hour reservation window)
    const bookedSlots = new Set(
      bookings.map(b => {
        const hour = b.reservationDate.getHours();
        const minute = b.reservationDate.getMinutes();
        return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      })
    );

    return allSlots.filter(slot => !bookedSlots.has(slot));
  }

  // Reviews
  async createReview(review: InsertReview): Promise<Review> {
    const [rev] = await db.insert(reviews).values(review).returning();
    return rev;
  }

  async getApprovedReviews(): Promise<Review[]> {
    return await db.select().from(reviews)
      .where(eq(reviews.isApproved, true))
      .orderBy(desc(reviews.createdAt));
  }

  async approveReview(id: number): Promise<Review> {
    const [review] = await db.update(reviews)
      .set({ isApproved: true })
      .where(eq(reviews.id, id))
      .returning();
    return review;
  }

  // Special Offers
  async getActiveOffers(): Promise<SpecialOffer[]> {
    const now = new Date();
    return await db.select().from(specialOffers)
      .where(and(
        eq(specialOffers.isActive, true),
        lte(specialOffers.validFrom, now),
        gte(specialOffers.validUntil, now)
      ));
  }

  async createOffer(offer: InsertSpecialOffer): Promise<SpecialOffer> {
    const [specialOffer] = await db.insert(specialOffers).values(offer).returning();
    return specialOffer;
  }

  async updateOffer(id: number, offer: Partial<InsertSpecialOffer>): Promise<SpecialOffer> {
    const [specialOffer] = await db.update(specialOffers)
      .set(offer)
      .where(eq(specialOffers.id, id))
      .returning();
    return specialOffer;
  }
}

export const storage = new DatabaseStorage();
