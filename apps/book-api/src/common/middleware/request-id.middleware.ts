import { Injectable, NestMiddleware } from "@nestjs/common";
import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

interface RequestWithRequestId extends Request {
  requestId?: string;
}

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(request: RequestWithRequestId, response: Response, next: NextFunction) {
    const requestId = request.headers["x-request-id"]?.toString() ?? randomUUID();

    request.requestId = requestId;
    response.setHeader("x-request-id", requestId);

    next();
  }
}
