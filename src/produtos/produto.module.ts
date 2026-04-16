import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CategoriaModule } from "../categoria/categoria.module";
import { Produtos } from "./entities/produtos.entity";
import { ProdutoService } from "./service/produto.service";
import { ProdutoController } from "./controller/produto.controller";


@Module({
    imports: [TypeOrmModule.forFeature([Produtos]), CategoriaModule],
    controllers: [ProdutoController],
    providers: [ProdutoService],
    exports: [ProdutoService],
})
export class ProdutoModule {}