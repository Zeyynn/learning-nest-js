import { Controller, Get, Req, Post, Body, Param } from '@nestjs/common';
import type { Request } from 'express';

@Controller('cats')
export class CatsController {
    @Post()
    create(): string {
        return 'This action adds a new cat';
    }

    @Get()
    findAll(@Req() request: Request): string {
        return 'This action returns all cats';
    }

    // @Post()
    // create(@Body({ schema: createCatSchema }) createCatDto: CreateCatDto): string {
    //     return this.catsService.create(createCatDto);
    // }

    // @Get(':id')
    // findOne(@Param('id', { schema: z.coerce.number().int().positive() }) id: number) {
    //     return this.catsService.findOne(id);
    // }
}
