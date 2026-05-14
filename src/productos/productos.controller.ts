import { Controller, Get, Post, Param, ParseIntPipe, Body } from '@nestjs/common';
import { ProductosService } from './productos.service';

@Controller('productos')
export class ProductosController {
    constructor(private productosServicio: ProductosService) { }
    @Get()
    obtTodo() {
        return this.productosServicio.obtTodo();
    }
    @Get(':id')
    obtProducto(@Param('id', ParseIntPipe) id: number) {
        return this.productosServicio.obtProducto(id);
    }
    //hacer el post como el get
    @Post()
    inserta(@Body () producto: any) {
        return this.productosServicio.inserta(producto);
    }
}
//SOLEDAD JHOVANA ALEJO PATTY