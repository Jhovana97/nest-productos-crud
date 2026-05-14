import { Injectable, Inject } from '@nestjs/common';
import { type Pool } from 'mysql2/promise';

@Injectable()
export class ProductosService {
    constructor(@Inject('BASEDEDATOS') private pool: Pool) { }

    async obtTodo() {
        const [resultado] = await this.pool.query('SELECT * FROM productos');
        return resultado;
    }

    async obtProducto(id: number) {
        const [resultado] = await this.pool.query('SELECT * FROM productos WHERE id = ?', [id]);
        return resultado[0];
    }
//hacer el post como el get
    async inserta(producto: any) {
        const { nombre, precio } = producto;
        const [resultado] = await this.pool.query(
            'INSERT INTO productos(nombre, precio) VALUES (?, ?)',
            [nombre, precio]
        );
        return {
            mensaje: 'Producto insertado correctamente',
            resultado
        };
    }
}
//SOLEDAD JHOVANA ALEJO PATTY
