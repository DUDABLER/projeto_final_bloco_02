import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { IsNotEmpty } from 'class-validator';
import { Produtos } from '../../produtos/entities/produtos.entity';

@Entity({ name: 'tb_categorias' })
export class Categoria {
    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({ length: 255, nullable: false })
    tipo: string;

    @OneToMany(() => Produtos, (produto) => produto.categoria)
    produtos: Produtos[];
}