import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { inferSeverity } from "../../common/utils/severity.helper.js";
import { CreateErrorEventDto } from "./dto/create-error-event.dto.js";
import { UpdateErrorEventStatusDto } from "./dto/update-error-event-status.dto.js";
import {
  ErrorEventDocument,
  ErrorEventEntity
} from "./schemas/error-event.schema.js";

@Injectable()
export class ErrorEventsService {
  constructor(
    @InjectModel(ErrorEventEntity.name)
    private readonly errorEventModel: Model<ErrorEventDocument>
  ) {}

  /**
   * Stores structured runtime errors with enough business context for
   * triage, future AI analysis, and bug task creation.
   */
  async create(createErrorEventDto: CreateErrorEventDto) {
    const severity =
      createErrorEventDto.severity ??
      inferSeverity(
        createErrorEventDto.statusCode,
        createErrorEventDto.errorMessage
      );

    return this.errorEventModel.create({
      ...createErrorEventDto,
      severity
    });
  }

  async findAll() {
    return this.errorEventModel.find().sort({ createdAt: -1 }).lean();
  }

  async findOne(id: string) {
    const errorEvent = await this.errorEventModel.findById(id).lean();

    if (!errorEvent) {
      throw new NotFoundException("Error event not found");
    }

    return errorEvent;
  }

  async updateStatus(id: string, dto: UpdateErrorEventStatusDto) {
    const errorEvent = await this.errorEventModel
      .findByIdAndUpdate(id, dto, { new: true })
      .lean();

    if (!errorEvent) {
      throw new NotFoundException("Error event not found");
    }

    return errorEvent;
  }
}
