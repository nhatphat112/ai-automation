import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CreateBugTaskDto } from "./dto/create-bug-task.dto.js";
import { UpdateBugTaskStatusDto } from "./dto/update-bug-task-status.dto.js";
import {
  BugTaskDocument,
  BugTaskEntity
} from "./schemas/bug-task.schema.js";
import {
  BugTaskLogDocument,
  BugTaskLogEntity
} from "./schemas/bug-task-log.schema.js";

@Injectable()
export class BugTasksService {
  constructor(
    @InjectModel(BugTaskEntity.name)
    private readonly bugTaskModel: Model<BugTaskDocument>,
    @InjectModel(BugTaskLogEntity.name)
    private readonly bugTaskLogModel: Model<BugTaskLogDocument>
  ) {}

  async create(createBugTaskDto: CreateBugTaskDto) {
    const bugTask = await this.bugTaskModel.create(createBugTaskDto);

    await this.bugTaskLogModel.create({
      bugTaskId: bugTask.id,
      action: "created",
      message: "Bug task created from monitoring workflow"
    });

    return bugTask;
  }

  async findAll() {
    return this.bugTaskModel.find().sort({ createdAt: -1 }).lean();
  }

  async findOne(id: string) {
    const bugTask = await this.bugTaskModel.findById(id).lean();

    if (!bugTask) {
      throw new NotFoundException("Bug task not found");
    }

    return bugTask;
  }

  /**
   * Records every status transition so future automation can reason about
   * why a task moved through the repair pipeline.
   */
  async updateStatus(id: string, dto: UpdateBugTaskStatusDto) {
    const bugTask = await this.bugTaskModel
      .findByIdAndUpdate(id, dto, { new: true })
      .lean();

    if (!bugTask) {
      throw new NotFoundException("Bug task not found");
    }

    await this.bugTaskLogModel.create({
      bugTaskId: id,
      action: "status_changed",
      message: `Bug task moved to ${dto.status}`,
      metadata: dto.verifyNote ? { verifyNote: dto.verifyNote } : undefined
    });

    return bugTask;
  }

  async verify(id: string, dto: UpdateBugTaskStatusDto) {
    return this.updateStatus(id, dto);
  }
}
