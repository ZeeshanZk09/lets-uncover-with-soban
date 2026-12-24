import {
  eq,
  and,
  desc,
  sql,
  count,
  like,
  or,
} from "drizzle-orm";
import { db } from "@/db/index";
import {
  orders,
  orderItems,
  payments,
  coupons,
  appUsers,
  courses,
  type NewOrder,
  type Order,
  type NewPayment,
  type Payment,
  type NewCoupon,
  type Coupon,
} from "@/db/schema/app";

/**
 * Orders and payments repository — commerce domain data access.
 *
 * ARCHITECTURE.md §12 Payment and Commerce:
 * - Never trust payment success reported by the browser
 * - Verify provider callbacks or webhooks
 * - Maintain payment history
 * - Keep order and payment statuses separate
 */

export type OrderWithItems = Order & {
  student?: { id: number; email: string; fullName: string } | null;
  items: Array<OrderItemWithCourse>;
  payments: Payment[];
};

export type OrderItemWithCourse = {
  id: number;
  orderId: number;
  courseId: number;
  price: number;
  quantity: number;
  course?: { id: number; title: string; slug: string } | null;
};

export const orderRepository = {
  async findById(id: number): Promise<OrderWithItems | null> {
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.id, id))
      .limit(1);
    if (!order) return null;

    const [student] = await db
      .select({
        id: appUsers.id,
        email: appUsers.email,
        fullName: appUsers.fullName,
      })
      .from(appUsers)
      .where(eq(appUsers.id, order.studentId))
      .limit(1);

    const items = await db
      .select()
      .from(orderItems)
      .where(eq(orderItems.orderId, id));

    const enrichedItems = await Promise.all(
      items.map(async (item) => {
        const [course] = await db
          .select({ id: courses.id, title: courses.title, slug: courses.slug })
          .from(courses)
          .where(eq(courses.id, item.courseId))
          .limit(1);
        return { ...item, course: course ?? null };
      })
    );

    const orderPayments = await paymentRepository.listByOrder(id);

    return {
      ...order,
      student: student ?? null,
      items: enrichedItems,
      payments: orderPayments,
    };
  },

  async findByOrderNumber(orderNumber: string): Promise<OrderWithItems | null> {
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.orderNumber, orderNumber))
      .limit(1);
    if (!order) return null;
    return this.findById(order.id);
  },

  async findByStudent(studentId: number): Promise<OrderWithItems[]> {
    const rows = await db
      .select()
      .from(orders)
      .where(eq(orders.studentId, studentId))
      .orderBy(desc(orders.createdAt));
    return Promise.all(rows.map((r) => this.findById(r.id))).then((rs) =>
      rs.filter((r): r is OrderWithItems => r !== null)
    );
  },

  async create(data: NewOrder): Promise<Order> {
    const [{ id }] = await db.insert(orders).values(data).$returningId();
    return this.findById(id) as Promise<Order>;
  },

  async update(
    id: number,
    data: Partial<Order>
  ): Promise<Order | null> {
    await db
      .update(orders)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(orders.id, id));
    return this.findById(id);
  },

  async list({
    page = 1,
    pageSize = 10,
    studentId,
    status,
    paymentStatus,
  }: {
    page?: number;
    pageSize?: number;
    studentId?: number;
    status?: string;
    paymentStatus?: string;
  } = {}): Promise<{ orders: OrderWithItems[]; total: number }> {
    const offset = (page - 1) * pageSize;
    const conditions = [];

    if (studentId) conditions.push(eq(orders.studentId, studentId));
    if (status) conditions.push(eq(orders.status, status));
    if (paymentStatus) conditions.push(eq(orders.paymentStatus, paymentStatus));

    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [{ total }]] = await Promise.all([
      db
        .select()
        .from(orders)
        .where(where)
        .orderBy(desc(orders.createdAt))
        .limit(pageSize)
        .offset(offset),
      db.select({ total: count() }).from(orders).where(where),
    ]);

    const enriched = await Promise.all(rows.map((r) => this.findById(r.id)));
    return {
      orders: enriched.filter((r): r is OrderWithItems => r !== null),
      total: Number(total),
    };
  },

  async search(search: string): Promise<OrderWithItems[]> {
    const rows = await db
      .select()
      .from(orders)
      .where(
        or(
          like(orders.orderNumber, `%${search}%`),
          like(orders.manualPaymentReference, `%${search}%`)
        )
      )
      .orderBy(desc(orders.createdAt))
      .limit(50);
    return Promise.all(rows.map((r) => this.findById(r.id))).then((rs) =>
      rs.filter((r): r is OrderWithItems => r !== null)
    );
  },
};

export const paymentRepository = {
  async listByOrder(orderId: number): Promise<Payment[]> {
    return db
      .select()
      .from(payments)
      .where(eq(payments.orderId, orderId))
      .orderBy(desc(payments.submittedAt));
  },

  async create(data: NewPayment): Promise<Payment> {
    const [{ id }] = await db.insert(payments).values(data).$returningId();
    const payment = await this.findPaymentById(id);
    if (!payment) throw new Error("Failed to create payment");
    return payment;
  },

  async findPaymentById(id: number): Promise<Payment | null> {
    const [payment] = await db
      .select()
      .from(payments)
      .where(eq(payments.id, id))
      .limit(1);
    return payment ?? null;
  },

  async update(
    id: number,
    data: Partial<Payment>
  ): Promise<Payment | null> {
    await db.update(payments).set(data).where(eq(payments.id, id));
    return this.findPaymentById(id);
  },
};

export const couponRepository = {
  async findByCode(code: string): Promise<Coupon | null> {
    const [coupon] = await db
      .select()
      .from(coupons)
      .where(eq(coupons.code, code.toUpperCase()))
      .limit(1);
    return coupon ?? null;
  },

  async create(data: NewCoupon): Promise<Coupon> {
    const [{ id }] = await db.insert(coupons).values(data).$returningId();
    const coupon = await this.findCouponById(id);
    if (!coupon) throw new Error("Failed to create coupon");
    return coupon;
  },

  async findCouponById(id: number): Promise<Coupon | null> {
    const [coupon] = await db
      .select()
      .from(coupons)
      .where(eq(coupons.id, id))
      .limit(1);
    return coupon ?? null;
  },

  async incrementUsedCount(id: number) {
    await db
      .update(coupons)
      .set({ usedCount: sql`${coupons.usedCount} + 1` })
      .where(eq(coupons.id, id));
  },
};
