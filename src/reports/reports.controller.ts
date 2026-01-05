import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ReportsService } from './reports.service';
import { CreateReportDto } from './dtos/create-report.dto';
import { AuthGuard } from 'src/guards/auth-guard';
import { currentUser } from 'src/users/decorators/current-user';
import { User } from 'src/users/users.entity';
import { Serialize } from 'src/interceptors/serialize.interceptors';
import { ReportDto } from './dtos/report-dto';
import { ApproveDto } from './dtos/approve-dto';
import { AdminGuard } from 'src/guards/admin-guard';
import { EstimateReportDto } from './dtos/get-estimate-dto';

@Controller('reports')
export class ReportsController {
  constructor(private reportService: ReportsService) {}

  @Post()
  @UseGuards(AuthGuard)
  @Serialize(ReportDto)
  createReport(@Body() body: CreateReportDto, @currentUser() user: User) {
    return this.reportService.create(body, user);
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  approveReport(@Param('id') id: number, @Body() body: ApproveDto) {
    return this.reportService.reportApproval(Number(id), body.approved);
  }

  @Get()
  getEstimate(@Query() query: EstimateReportDto) {
    return this.reportService.createEstimate(query);
  }
}
