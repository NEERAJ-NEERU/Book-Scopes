import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  Index,
  JoinColumn,
} from "typeorm";
import { Navigation } from "./navigation.entity";
import { Product } from "./product.entity";

@Entity("categories")
@Index(["navigationId", "slug"], { unique: true })
@Index(["parentId"])
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  navigationId: number;

  @Column({ type: "int", nullable: true })
  parentId: number;

  @Column({ type: "varchar", length: 255 })
  title: string;

  @Column({ type: "varchar", length: 255 })
  slug: string;

  @Column({ type: "int", default: 0 })
  productCount: number;

  @Column({ type: "text", nullable: true })
  description: string;

  @Column({ type: "timestamptz", nullable: true })
  lastScrapedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Navigation, (navigation) => navigation.categories)
  @JoinColumn({ name: "navigationId" })
  navigation: Navigation;

  @OneToMany(() => Category, (category) => category.parent)
  children: Category[];

  @ManyToOne(() => Category, (category) => category.children, {
    nullable: true,
  })
  @JoinColumn({ name: "parentId" })
  parent: Category;

  @OneToMany(() => Product, (product) => product.category)
  products: Product[];
}
