export const AppConfig = () => ({
  app: {
    port: Number(process.env.PORT ?? 4002)
  },
  mongodb: {
    uri: process.env.MONGODB_URI ?? "mongodb://localhost:27017/book_ai_bookstore"
  },
  monitoring: {
    apiUrl: process.env.AI_MONITORING_API_URL ?? "http://localhost:4001/api"
  }
});
