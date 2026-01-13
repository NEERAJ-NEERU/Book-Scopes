import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Product } from "./product.entity";
import { ProductDetail } from "./product-detail.entity";

@Entity("reviews")
export class Review {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  productId: number;

  @Column({ type: "int", nullable: true })
  productDetailId: number;

  @Column({ type: "varchar", length: 255, nullable: true })
  author: string;

  @Column({ type: "decimal", precision: 3, scale: 2, default: 0 })
  rating: number;

  @Column({ type: "text", nullable: true })
  text: string;

  @Column({ type: "int", default: 0 })
  helpful: number;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Product, (product) => product.reviews)
  @JoinColumn({ name: "productId" })
  product: Product;

  @ManyToOne(() => ProductDetail, (detail) => detail.reviews, {
    nullable: true,
  })
  @JoinColumn({ name: "productDetailId" })
  productDetail: ProductDetail;
}
