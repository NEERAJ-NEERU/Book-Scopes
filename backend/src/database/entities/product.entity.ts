import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToOne,
  OneToMany,
  Index,
  JoinColumn,
} from "typeorm";
import { Category } from "./category.entity";
import { ProductDetail } from "./product-detail.entity";
import { Review } from "./review.entity";

@Entity("products")
@Index(["sourceId"], { unique: true })
@Index(["sourceUrl"])
@Index(["categoryId"])
@Index(["lastScrapedAt"])
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255 })
  sourceId: string;

  @Column({ type: "varchar", length: 255 })
  title: string;

  @Column({ type: "varchar", length: 50, nullable: true })
  price: string;

  @Column({ type: "varchar", length: 10, default: "GBP" })
  currency: string;

  @Column({ type: "text", nullable: true })
  imageUrl: string;

  @Column({ type: "text" })
  sourceUrl: string;

  @Column({ type: "int", nullable: true })
  categoryId: number;

  @Column({ type: "timestamptz", nullable: true })
  lastScrapedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Category, (category) => category.products, {
    nullable: true,
  })
  @JoinColumn({ name: "categoryId" })
  category: Category;

  @OneToOne(() => ProductDetail, (detail) => detail.product, {
    cascade: true,
  })
  detail: ProductDetail;

  @OneToMany(() => Review, (review) => review.product, { cascade: true })
  reviews: Review[];
}
