import { Controller, Get, Post, Body, Param, Put } from "@nestjs/common";
import { NavigationService } from "./navigation.service";
import { CreateNavigationDto, UpdateNavigationDto } from "./dto/navigation.dto";
import { Navigation } from "@/database/entities/navigation.entity";

@Controller("navigations")
export class NavigationController {
  constructor(private readonly navigationService: NavigationService) {}

  @Get()
  async findAll(): Promise<Navigation[]> {
    return this.navigationService.findAll();
  }

  @Get(":slug")
  async findBySlug(@Param("slug") slug: string): Promise<Navigation> {
    return this.navigationService.findBySlug(slug);
  }

  @Post()
  async create(@Body() createDto: CreateNavigationDto): Promise<Navigation> {
    return this.navigationService.create(createDto);
  }

  @Put(":id")
  async update(
    @Param("id") id: string,
    @Body() updateDto: UpdateNavigationDto
  ): Promise<Navigation> {
    return this.navigationService.update(parseInt(id), updateDto);
  }
}
