import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity("view_history")
@Index(["sessionId", "createdAt"])
@Index(["userId"])
export class ViewHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255, nullable: true })
  userId: string;

  @Column({ type: "varchar", length: 255 })
  sessionId: string;

  @Column({ type: "text" })
  pathJson: string; // JSON array of visited paths

  @CreateDateColumn()
  createdAt: Date;
}
