import "reflect-metadata";
import mongoose from "mongoose";
import { UserRole, BookStatus } from "@book-ai/shared";
import { hashPassword } from "./common/utils/hash-password.js";
import { UserSchema } from "./modules/users/schemas/user.schema.js";
import { CategorySchema } from "./modules/categories/schemas/category.schema.js";
import { BookSchema } from "./modules/books/schemas/book.schema.js";

const UserModel = mongoose.model("User", UserSchema);
const CategoryModel = mongoose.model("Category", CategorySchema);
const BookModel = mongoose.model("Book", BookSchema);

async function seed(): Promise<void> {
  await mongoose.connect(
    process.env.MONGODB_URI ?? "mongodb://localhost:27017/book_ai_bookstore"
  );

  const adminUser = await UserModel.findOneAndUpdate(
    { email: "admin@book-ai.local" },
    {
      email: "admin@book-ai.local",
      passwordHash: hashPassword("Admin123!"),
      name: "Admin User",
      role: UserRole.ADMIN
    },
    { upsert: true, new: true }
  );

  await UserModel.findOneAndUpdate(
    { email: "reader@book-ai.local" },
    {
      email: "reader@book-ai.local",
      passwordHash: hashPassword("Reader123!"),
      name: "Reader User",
      role: UserRole.USER
    },
    { upsert: true, new: true }
  );

  const engineeringCategory = await CategoryModel.findOneAndUpdate(
    { slug: "engineering" },
    { name: "Engineering", slug: "engineering" },
    { upsert: true, new: true }
  );

  const productCategory = await CategoryModel.findOneAndUpdate(
    { slug: "product" },
    { name: "Product", slug: "product" },
    { upsert: true, new: true }
  );

  await BookModel.findOneAndUpdate(
    { slug: "distributed-systems-handbook" },
    {
      title: "Distributed Systems Handbook",
      slug: "distributed-systems-handbook",
      description: "A practical guide to resilient platform architecture.",
      author: "System Team",
      price: 49,
      stock: 25,
      status: BookStatus.ACTIVE,
      categoryId: String(engineeringCategory._id)
    },
    { upsert: true, new: true }
  );

  await BookModel.findOneAndUpdate(
    { slug: "product-delivery-playbook" },
    {
      title: "Product Delivery Playbook",
      slug: "product-delivery-playbook",
      description: "Patterns for shipping roadmap work with healthy feedback loops.",
      author: "Delivery Team",
      price: 35,
      stock: 40,
      status: BookStatus.ACTIVE,
      categoryId: String(productCategory._id)
    },
    { upsert: true, new: true }
  );

  console.log(`Seed completed for admin user ${adminUser.email}`);
  await mongoose.disconnect();
}

void seed();
