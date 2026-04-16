import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { Produtos } from "../entities/produtos.entity";
import { DeleteResult } from "typeorm/browser";

@Injectable()
export class ProdutoService {
    constructor(
        @InjectRepository(Produtos)
        private produtoRepository: Repository<Produtos>
    ) {}

    async findAll(): Promise<Produtos[]> {
        return this.produtoRepository.find({
            relations: {
                categoria: true
            }
        });
    }

    async findById(id: number): Promise<Produtos> {
        const produto = await this.produtoRepository.findOne({ 
            where: {
                id 
            }, 
            relations: {
                categoria: true
            }
        });

        if (!produto) {
            throw new HttpException('Produto não encontrado!', HttpStatus.NOT_FOUND);
        }
        return produto;
    }

    async findAllByNome(nome: string): Promise<Produtos[]> {
        return this.produtoRepository.find({
            where: {
                nome: ILike(`%${nome}%`)
            }, 
            relations: {
                categoria: true
            }
        });
    }
    
    async create(produto: Produtos): Promise<Produtos> {
        return this.produtoRepository.save(produto);
    }

    async update( produto: Produtos): Promise<Produtos> {
    
        await this.findById(produto.id)

        return await this.produtoRepository.save(produto);
        
    }

    async delete(id: number): Promise<DeleteResult> {

        await this.findById(id)

        return await this.produtoRepository.delete(id);
    }

    

}