import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { CreateBugTaskDto } from "./dto/create-bug-task.dto.js";
import { UpdateBugTaskStatusDto } from "./dto/update-bug-task-status.dto.js";
import { BugTasksService } from "./bug-tasks.service.js";

/**
 * Bug tasks controller for triage and repair workflow management.
 */
@Controller("bug-tasks")
export class BugTasksController {
  constructor(private readonly bugTasksService: BugTasksService) {}

  @Post()
  create(@Body() createBugTaskDto: CreateBugTaskDto) {
    return this.bugTasksService.create(createBugTaskDto);
  }

  @Get()
  findAll() {
    return this.bugTasksService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.bugTasksService.findOne(id);
  }

  @Patch(":id/status")
  updateStatus(
    @Param("id") id: string,
    @Body() updateBugTaskStatusDto: UpdateBugTaskStatusDto
  ) {
    return this.bugTasksService.updateStatus(id, updateBugTaskStatusDto);
  }

  @Patch(":id/verify")
  verify(
    @Param("id") id: string,
    @Body() updateBugTaskStatusDto: UpdateBugTaskStatusDto
  ) {
    return this.bugTasksService.verify(id, updateBugTaskStatusDto);
  }
}
