import { Module } from '@nestjs/common';
import { ProductosController } from './productos.controller';
import { ProductosService } from './productos.service';
import * as mysql from 'mysql2/promise';

@Module({
  controllers: [ProductosController],
  providers: [ProductosService,
    {
      provide: 'BASEDEDATOS', // token
      useFactory: async () => { // funcion
        return mysql.createPool({
          host: 'localhost',
          database: 'basededatos',
          user: 'root',
          password: '' 
        })
      }
    }
  ]
})
export class ProductosModule {}
