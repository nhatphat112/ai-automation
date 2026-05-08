export const mockBooks = [
  {
    id: "book-1",
    title: "Distributed Systems Handbook",
    author: "System Team",
    price: 49,
    description: "A practical guide to resilient platform architecture."
  },
  {
    id: "book-2",
    title: "Product Delivery Playbook",
    author: "Delivery Team",
    price: 35,
    description: "Patterns for shipping roadmap work with healthy feedback loops."
  }
];

export const mockCart = {
  items: [
    {
      id: "cart-1",
      title: "Distributed Systems Handbook",
      quantity: 1,
      price: 49
    }
  ]
};

export const mockOrders = [
  {
    id: "order-1",
    status: "pending",
    paymentStatus: "unpaid",
    totalAmount: 49
  }
];
