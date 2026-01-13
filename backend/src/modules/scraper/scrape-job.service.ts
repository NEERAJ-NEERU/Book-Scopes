import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ScrapeJob } from "@/database/entities/scrape-job.entity";

@Injectable()
export class ScrapeJobService {
  private readonly logger = new Logger(ScrapeJobService.name);

  constructor(
    @InjectRepository(ScrapeJob)
    private scrapeJobRepository: Repository<ScrapeJob>
  ) {}

  async createJob(
    targetUrl: string,
    targetType: "navigation" | "category" | "product" | "detail"
  ): Promise<ScrapeJob> {
    const job = this.scrapeJobRepository.create({
      targetUrl,
      targetType,
      status: "pending",
    });
    return this.scrapeJobRepository.save(job);
  }

  async updateJobStatus(
    jobId: number,
    status: string,
    errorLog?: string
  ): Promise<ScrapeJob> {
    const updateData: any = {
      status,
      updatedAt: new Date(),
    };

    if (status === "completed" || status === "failed") {
      updateData.finishedAt = new Date();
    }

    if (errorLog) {
      updateData.errorLog = errorLog;
    }

    await this.scrapeJobRepository.update(jobId, updateData);
    return this.scrapeJobRepository.findOneBy({ id: jobId });
  }

  async incrementRetry(jobId: number): Promise<ScrapeJob> {
    const job = await this.scrapeJobRepository.findOneBy({ id: jobId });
    job.retryCount++;
    return this.scrapeJobRepository.save(job);
  }

  async findRecentJobs(
    targetType: string,
    limit: number = 10
  ): Promise<ScrapeJob[]> {
    return this.scrapeJobRepository.find({
      where: { targetType: targetType as any },
      order: { createdAt: "DESC" },
      take: limit,
    });
  }

  async findPendingJobs(): Promise<ScrapeJob[]> {
    return this.scrapeJobRepository.find({
      where: { status: "pending" },
      order: { createdAt: "ASC" },
    });
  }
}
