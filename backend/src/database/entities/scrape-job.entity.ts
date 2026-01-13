import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from "typeorm";

@Entity("scrape_jobs")
@Index(["targetType", "createdAt"])
@Index(["status"])
export class ScrapeJob {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 500 })
  targetUrl: string;

  @Column({
    type: "varchar",
    length: 50,
    default: "navigation",
  })
  targetType: "navigation" | "category" | "product" | "detail";

  @Column({
    type: "varchar",
    length: 50,
    default: "pending",
  })
  status:
    | "pending"
    | "in_progress"
    | "completed"
    | "failed"
    | "cached";

  @Column({ type: "int", default: 0 })
  retryCount: number;

  @Column({ type: "text", nullable: true })
  errorLog: string;

  @CreateDateColumn()
  startedAt: Date;

  @Column({ type: "timestamptz", nullable: true })
  finishedAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
