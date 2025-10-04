CREATE DATABASE db_petshop;
USE db_petshop;

CREATE TABLE tb_dono(
dono_id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
nome_completo VARCHAR(255) NOT NULL,
email VARCHAR(255) NOT NULL,
cpf VARCHAR(20) NOT NULL,
endereco VARCHAR(255) NOT NULL,
telefone VARCHAR(20) NOT NULL
);

CREATE TABLE tb_pet(
pet_id INT PRIMARY KEY AUTO_INCREMENT,
fk_dono_id INT,
pet_nome VARCHAR(255) NOT NULL,
especie VARCHAR(255) NOT NULL,
raca VARCHAR(255) NOT NULL,
data_nascimento DATE NOT NULL,
observacoes TEXT,
FOREIGN KEY (fk_dono_id) REFERENCES tb_dono(dono_id)
);

select * from tb_dono;
select * from tb_pet

