import type { Order, OrderItem, Payment } from "@/types";
import { getCourseById } from "./courses";
import { getStudentById } from "./students";

export const ORDERS: Order[] = [
  {
    id: "ord-1",
    orderNumber: "LU-1001",
    studentId: "std-1",
    items: [
      { id: "oi-1", orderId: "ord-1", courseId: "crs-1", price: 2499 },
    ],
    subtotal: 2499,
    discount: 0,
    total: 2499,
    currency: "PKR",
    status: "paid",
    paymentStatus: "success",
    createdAt: "2024-02-05T10:30:00",
  },
  {
    id: "ord-2",
    orderNumber: "LU-1002",
    studentId: "std-1",
    items: [
      { id: "oi-2", orderId: "ord-2", courseId: "crs-6", price: 2799 },
      { id: "oi-3", orderId: "ord-2", courseId: "crs-12", price: 2699 },
    ],
    subtotal: 5498,
    discount: 499,
    total: 4999,
    currency: "PKR",
    status: "paid",
    paymentStatus: "success",
    createdAt: "2024-03-01T14:15:00",
    manualPaymentReference: "REF-8821",
  },
  {
    id: "ord-3",
    orderNumber: "LU-1003",
    studentId: "std-2",
    items: [
      { id: "oi-4", orderId: "ord-3", courseId: "crs-2", price: 4999 },
    ],
    subtotal: 4999,
    discount: 1500,
    total: 3499,
    currency: "PKR",
    status: "paid",
    paymentStatus: "success",
    createdAt: "2024-02-18T09:45:00",
  },
  {
    id: "ord-4",
    orderNumber: "LU-1004",
    studentId: "std-2",
    items: [
      { id: "oi-5", orderId: "ord-4", courseId: "crs-3", price: 2999 },
    ],
    subtotal: 2999,
    discount: 0,
    total: 2999,
    currency: "PKR",
    status: "paid",
    paymentStatus: "success",
    createdAt: "2024-03-10T11:20:00",
  },
  {
    id: "ord-5",
    orderNumber: "LU-1005",
    studentId: "std-3",
    items: [
      { id: "oi-6", orderId: "ord-5", courseId: "crs-1", price: 2499 },
    ],
    subtotal: 2499,
    discount: 0,
    total: 2499,
    currency: "PKR",
    status: "paid",
    paymentStatus: "success",
    createdAt: "2024-04-01T16:00:00",
  },
  {
    id: "ord-6",
    orderNumber: "LU-1006",
    studentId: "std-3",
    items: [
      { id: "oi-7", orderId: "ord-6", courseId: "crs-7", price: 3999 },
    ],
    subtotal: 3999,
    discount: 0,
    total: 3999,
    currency: "PKR",
    status: "pending",
    paymentStatus: "pending",
    createdAt: "2024-11-10T13:10:00",
    manualPaymentReference: "REF-9102",
  },
  {
    id: "ord-7",
    orderNumber: "LU-1007",
    studentId: "std-4",
    items: [
      { id: "oi-8", orderId: "ord-7", courseId: "crs-4", price: 1999 },
      { id: "oi-9", orderId: "ord-7", courseId: "crs-8", price: 4499 },
    ],
    subtotal: 6498,
    discount: 500,
    total: 5998,
    currency: "PKR",
    status: "paid",
    paymentStatus: "success",
    createdAt: "2024-04-05T10:05:00",
  },
  {
    id: "ord-8",
    orderNumber: "LU-1008",
    studentId: "std-4",
    items: [
      { id: "oi-10", orderId: "ord-8", courseId: "crs-10", price: 3799 },
    ],
    subtotal: 3799,
    discount: 0,
    total: 3799,
    currency: "PKR",
    status: "failed",
    paymentStatus: "failed",
    createdAt: "2024-08-01T12:30:00",
  },
  {
    id: "ord-9",
    orderNumber: "LU-1009",
    studentId: "std-5",
    items: [
      { id: "oi-11", orderId: "ord-9", courseId: "crs-5", price: 3499 },
    ],
    subtotal: 3499,
    discount: 1000,
    total: 2499,
    currency: "PKR",
    status: "paid",
    paymentStatus: "success",
    createdAt: "2023-12-01T08:15:00",
  },
  {
    id: "ord-10",
    orderNumber: "LU-1010",
    studentId: "std-6",
    items: [
      { id: "oi-12", orderId: "ord-10", courseId: "crs-11", price: 2999 },
    ],
    subtotal: 2999,
    discount: 1000,
    total: 1999,
    currency: "PKR",
    status: "pending",
    paymentStatus: "pending",
    createdAt: "2024-11-14T09:00:00",
    manualPaymentReference: "REF-9211",
  },
  {
    id: "ord-11",
    orderNumber: "LU-1011",
    studentId: "std-7",
    items: [
      { id: "oi-13", orderId: "ord-11", courseId: "crs-9", price: 2499 },
    ],
    subtotal: 2499,
    discount: 0,
    total: 2499,
    currency: "PKR",
    status: "paid",
    paymentStatus: "success",
    createdAt: "2024-06-10T14:40:00",
  },
  {
    id: "ord-12",
    orderNumber: "LU-1012",
    studentId: "std-8",
    items: [
      { id: "oi-14", orderId: "ord-12", courseId: "crs-1", price: 2499 },
      { id: "oi-15", orderId: "ord-12", courseId: "crs-12", price: 2699 },
    ],
    subtotal: 5198,
    discount: 0,
    total: 5198,
    currency: "PKR",
    status: "pending",
    paymentStatus: "pending",
    createdAt: "2024-11-15T11:00:00",
  },
];

export const PAYMENTS: Payment[] = [
  {
    id: "pay-1",
    orderId: "ord-1",
    method: "bank-transfer",
    amount: 2499,
    status: "success",
    reference: "REF-8001",
    submittedAt: "2024-02-05T10:45:00",
    reviewedAt: "2024-02-05T11:00:00",
  },
  {
    id: "pay-2",
    orderId: "ord-2",
    method: "easypaisa",
    amount: 4999,
    status: "success",
    reference: "REF-8821",
    submittedAt: "2024-03-01T14:30:00",
    reviewedAt: "2024-03-02T09:15:00",
  },
  {
    id: "pay-3",
    orderId: "ord-3",
    method: "jazzcash",
    amount: 3499,
    status: "success",
    reference: "REF-8401",
    submittedAt: "2024-02-18T09:55:00",
    reviewedAt: "2024-02-18T10:10:00",
  },
  {
    id: "pay-4",
    orderId: "ord-4",
    method: "bank-transfer",
    amount: 2999,
    status: "success",
    reference: "REF-8502",
    submittedAt: "2024-03-10T11:30:00",
    reviewedAt: "2024-03-11T10:00:00",
  },
  {
    id: "pay-5",
    orderId: "ord-5",
    method: "easypaisa",
    amount: 2499,
    status: "success",
    reference: "REF-8601",
    submittedAt: "2024-04-01T16:15:00",
    reviewedAt: "2024-04-02T09:30:00",
  },
  {
    id: "pay-6",
    orderId: "ord-6",
    method: "manual",
    amount: 3999,
    status: "pending",
    reference: "REF-9102",
    submittedAt: "2024-11-10T13:20:00",
  },
  {
    id: "pay-7",
    orderId: "ord-7",
    method: "jazzcash",
    amount: 5998,
    status: "success",
    reference: "REF-8701",
    submittedAt: "2024-04-05T10:20:00",
    reviewedAt: "2024-04-06T10:45:00",
  },
  {
    id: "pay-8",
    orderId: "ord-8",
    method: "bank-transfer",
    amount: 3799,
    status: "failed",
    reference: "REF-8901",
    submittedAt: "2024-08-01T12:40:00",
    reviewedAt: "2024-08-02T11:00:00",
    reviewerNotes: "Reference number did not match any received payment.",
  },
  {
    id: "pay-9",
    orderId: "ord-9",
    method: "easypaisa",
    amount: 2499,
    status: "success",
    reference: "REF-8101",
    submittedAt: "2023-12-01T08:30:00",
    reviewedAt: "2023-12-01T09:00:00",
  },
  {
    id: "pay-10",
    orderId: "ord-10",
    method: "manual",
    amount: 1999,
    status: "pending",
    reference: "REF-9211",
    submittedAt: "2024-11-14T09:10:00",
  },
  {
    id: "pay-11",
    orderId: "ord-11",
    method: "easypaisa",
    amount: 2499,
    status: "success",
    reference: "REF-8301",
    submittedAt: "2024-06-10T14:50:00",
    reviewedAt: "2024-06-11T09:20:00",
  },
  {
    id: "pay-12",
    orderId: "ord-12",
    method: "manual",
    amount: 5198,
    status: "pending",
    reference: "REF-9301",
    submittedAt: "2024-11-15T11:10:00",
  },
];

export function getOrderById(id: string) {
  return ORDERS.find((o) => o.id === id) ?? null;
}

export function getOrderByOrderNumber(orderNumber: string) {
  return ORDERS.find((o) => o.orderNumber === orderNumber) ?? null;
}

export function getOrderWithItems(orderId: string) {
  const order = getOrderById(orderId);
  if (!order) return null;
  return {
    ...order,
    items: order.items.map((item) => {
      const course = getCourseById(item.courseId);
      return { ...item, course };
    }),
    student: getStudentById(order.studentId),
  };
}

export function getOrdersByStudent(studentId: string) {
  return ORDERS.filter((o) => o.studentId === studentId);
}

export const getOrdersForStudent = getOrdersByStudent;

export function getPaymentById(id: string) {
  return PAYMENTS.find((p) => p.id === id) ?? null;
}

export function getPendingPayments() {
  return PAYMENTS.filter((p) => p.status === "pending");
}

export function getPaymentsByMethod(method: string) {
  return PAYMENTS.filter((p) => p.method === method);
}

export function getPaymentByOrderId(orderId: string) {
  return PAYMENTS.find((p) => p.orderId === orderId) ?? null;
}
