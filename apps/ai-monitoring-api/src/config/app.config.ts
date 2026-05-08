export const AppConfig = () => ({
  app: {
    port: Number(process.env.PORT ?? 4001)
  },
  mongodb: {
    uri: process.env.MONGODB_URI ?? "mongodb://localhost:27017/book_ai_monitoring"
  },
  redis: {
    url: process.env.REDIS_URL ?? "redis://localhost:6379"
  }
});
