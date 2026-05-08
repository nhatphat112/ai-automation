import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { Queue } from "bullmq";
import { BugTaskStatus, ErrorEventStatus } from "@book-ai/shared";
import {
  ERROR_ANALYZER_QUEUE_PROVIDER
} from "../../common/queues/queue.providers.js";
import { ErrorEventsService } from "../error-events/error-events.service.js";
import { BugTasksService } from "../bug-tasks/bug-tasks.service.js";

@Injectable()
export class AiAnalyzerService {
  constructor(
    private readonly errorEventsService: ErrorEventsService,
    private readonly bugTasksService: BugTasksService,
    @Inject(ERROR_ANALYZER_QUEUE_PROVIDER)
    private readonly errorAnalyzerQueue: Queue
  ) {}

  /**
   * Placeholder analyzer that derives severity from the saved error and
   * creates a corresponding bug task without calling an external model.
   */
  async analyzeError(errorEventId: string) {
    const errorEvent = await this.errorEventsService.findOne(errorEventId);

    if (!errorEvent) {
      throw new NotFoundException("Error event not found");
    }

    await this.errorAnalyzerQueue.add("analyze-error", { errorEventId });

    const bugTask = await this.bugTasksService.create({
      errorEventId,
      title: `[${errorEvent.severity}] ${errorEvent.errorName}`,
      description: errorEvent.errorMessage,
      severity: errorEvent.severity,
      status: BugTaskStatus.READY_TO_FIX
    });

    await this.errorEventsService.updateStatus(errorEventId, {
      status: ErrorEventStatus.LINKED_TO_TASK
    });

    return {
      errorEvent,
      bugTask
    };
  }
}
