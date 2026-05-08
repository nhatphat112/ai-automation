import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { APP_FILTER } from "@nestjs/core";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { AppConfig } from "./config/app.config.js";
import { GlobalExceptionFilter } from "./common/filters/global-exception.filter.js";
import { RequestIdMiddleware } from "./common/middleware/request-id.middleware.js";
import { ErrorClientModule } from "./modules/error-client/error-client.module.js";
import { HealthModule } from "./modules/health/health.module.js";
import { UsersModule } from "./modules/users/users.module.js";
import { AuthModule } from "./modules/auth/auth.module.js";
import { CategoriesModule } from "./modules/categories/categories.module.js";
import { BooksModule } from "./modules/books/books.module.js";
import { CartModule } from "./modules/cart/cart.module.js";
import { OrdersModule } from "./modules/orders/orders.module.js";
import { PaymentsModule } from "./modules/payments/payments.module.js";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [AppConfig]
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.getOrThrow<string>("mongodb.uri")
      })
    }),
    ErrorClientModule,
    HealthModule,
    UsersModule,
    AuthModule,
    CategoriesModule,
    BooksModule,
    CartModule,
    OrdersModule,
    PaymentsModule
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter
    }
  ]
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestIdMiddleware).forRoutes("*");
  }
}
