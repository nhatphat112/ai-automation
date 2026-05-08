import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { CreateErrorEventDto } from "./dto/create-error-event.dto.js";
import { UpdateErrorEventStatusDto } from "./dto/update-error-event-status.dto.js";
import { ErrorEventsService } from "./error-events.service.js";

/**
 * Error events controller for ingesting and managing structured runtime errors.
 */
@Controller("error-events")
export class ErrorEventsController {
  constructor(private readonly errorEventsService: ErrorEventsService) {}

  /**
   * Receives structured error events from application backends.
   */
  @Post()
  create(@Body() createErrorEventDto: CreateErrorEventDto) {
    return this.errorEventsService.create(createErrorEventDto);
  }

  /**
   * Returns all tracked error events ordered by recency.
   */
  @Get()
  findAll() {
    return this.errorEventsService.findAll();
  }

  /**
   * Returns one error event for detail views and analyzer workflows.
   */
  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.errorEventsService.findOne(id);
  }

  /**
   * Updates triage status without mutating the original error payload.
   */
  @Patch(":id/status")
  updateStatus(
    @Param("id") id: string,
    @Body() updateErrorEventStatusDto: UpdateErrorEventStatusDto
  ) {
    return this.errorEventsService.updateStatus(id, updateErrorEventStatusDto);
  }
}
