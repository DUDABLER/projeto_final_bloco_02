import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";


@Entity({ name: 'tb_produtos' })
export class Produtos {
    
    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    nome: string;

    @IsNotEmpty()
    @Column ({ type: 'decimal', precision: 10, scale: 2, nullable: false })
    preco: number;

    @IsNotEmpty()
    @Column({ type: 'int', nullable: false })
    quantidade: number

    @ManyToOne(() => Categoria, (categoria) => categoria.produtos, {
        onDelete: 'CASCADE'
    })
    categoria: Categoria

}