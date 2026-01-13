import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
  JoinColumn,
} from "typeorm";
import { Product } from "./product.entity";
import { Review } from "./review.entity";

@Entity("product_details")
export class ProductDetail {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  productId: number;

  @Column({ type: "text", nullable: true })
  description: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  author: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  publisher: string;

  @Column({ type: "varchar", length: 50, nullable: true })
  publicationDate: string;

  @Column({ type: "varchar", length: 50, nullable: true })
  isbn: string;

  @Column({ type: "varchar", length: 50, nullable: true })
  isbn13: string;

  @Column({ type: "int", default: 0 })
  pages: number;

  @Column({ type: "varchar", length: 50, nullable: true })
  language: string;

  @Column({ type: "decimal", precision: 3, scale: 2, default: 0 })
  ratingsAvg: number;

  @Column({ type: "int", default: 0 })
  reviewsCount: number;

  @Column({ type: "jsonb", nullable: true })
  specs: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToOne(() => Product, (product) => product.detail)
  @JoinColumn({ name: "productId" })
  product: Product;

  @OneToMany(() => Review, (review) => review.productDetail)
  reviews: Review[];
}
