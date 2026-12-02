DROP DATABASE IF EXISTS `comunidade_ativa`;
CREATE DATABASE `comunidade_ativa`;
USE `comunidade_ativa`;

CREATE TABLE `estados` (
  `sigla` char(2) NOT NULL,
  `nome` varchar(50) NOT NULL,
  
  PRIMARY KEY (`sigla`),
  UNIQUE KEY `uq_nome` (`nome`)
);

CREATE TABLE `cidades` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(100) NOT NULL,
  `uf` char(2) NOT NULL,
  
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_cidade` (`uf`,`nome`),
  CONSTRAINT `fk_cidades_estado` FOREIGN KEY (`uf`) REFERENCES `estados` (`sigla`)
);

CREATE TABLE `enderecos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `bairro` varchar(45) NOT NULL,
  `numero` varchar(20) NOT NULL,
  `rua` varchar(90) NOT NULL,
  `nome` varchar(90),
  `cep` varchar(8) NOT NULL,
  `id_cidade` int NOT NULL,
  
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_enderecos_cidade` FOREIGN KEY (`id_cidade`) REFERENCES `cidades` (`id`)
);

CREATE TABLE `usuarios` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(50) NOT NULL,
  `sobrenome` varchar(100) NOT NULL,
  `cpf` varchar(11) NOT NULL, 
  `email` varchar(45) NOT NULL,
  `senha` varchar(255) NOT NULL,
  `telefone` varchar(20) NOT NULL,
  `data_nascimento` date NOT NULL,
  `saldo` int NOT NULL DEFAULT '10',
  `id_endereco` int NOT NULL,

  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_email` (`email`),
  UNIQUE KEY `uq_cpf` (`cpf`),
  CONSTRAINT `fk_usuarios_endereco` FOREIGN KEY (`id_endereco`) REFERENCES `enderecos` (`id`)
);

CREATE TABLE `categorias` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(90) NOT NULL,
  
  PRIMARY KEY (`id`)
);

CREATE TABLE `anuncios` (
  `id` int NOT NULL AUTO_INCREMENT,
  `creditos` int,
  `titulo` varchar(90) NOT NULL,
  `descricao` longtext NOT NULL,
  `data` datetime NOT NULL,
  `tipo` enum('OFERTA','DEMANDA') NOT NULL,
  `id_proprietario` int NOT NULL,
  `id_endereco` int,
  
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_anuncios_endereco` FOREIGN KEY (`id_endereco`) REFERENCES `enderecos` (`id`),
  CONSTRAINT `fk_anuncios_usuario` FOREIGN KEY (`id_proprietario`) REFERENCES `usuarios` (`id`)
);

CREATE TABLE `categorias_anuncios` (
  `id`         int NOT NULL AUTO_INCREMENT,
  `id_anuncio` int NOT NULL,
  `id_categoria` int NOT NULL,

  PRIMARY KEY (`id`),

  UNIQUE KEY `uq_anuncio_categoria` (`id_anuncio`, `id_categoria`),
  CONSTRAINT `fk_categorias_anuncios_anuncio` FOREIGN KEY (`id_anuncio`) REFERENCES `anuncios` (`id`),
  CONSTRAINT `fk_categorias_anuncios_categoria` FOREIGN KEY (`id_categoria`) REFERENCES `categorias` (`id`)
);

CREATE TABLE `agendamentos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `data` datetime NOT NULL,
  `status` enum('PENDENTE','CONFIRMADO','CONCLUIDO','CANCELADO') NOT NULL DEFAULT 'PENDENTE',
  `confirmacao_contratante` tinyint NOT NULL DEFAULT '0',
  `confirmacao_prestador` tinyint NOT NULL DEFAULT '0',
  `creditos` int NOT NULL,
  `id_endereco` int NOT NULL,
  `id_anuncio` int NOT NULL,
  `id_solicitante` int NOT NULL,
  
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_agendamentos_anuncio` FOREIGN KEY (`id_anuncio`) REFERENCES `anuncios` (`id`),
  CONSTRAINT `fk_agendamentos_endereco` FOREIGN KEY (`id_endereco`) REFERENCES `enderecos` (`id`),
  CONSTRAINT `fk_agendamentos_usuario` FOREIGN KEY (`id_solicitante`) REFERENCES `usuarios` (`id`),

  CONSTRAINT `chk_bool_confirmacao_contratante`CHECK (confirmacao_contratante IN (0, 1)),
  CONSTRAINT `chk_bool_confirmacao_prestador`CHECK (confirmacao_prestador IN (0, 1))
);

CREATE TABLE `transacoes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `creditos` int NOT NULL,
  `data` datetime NOT NULL,
  `tipo` enum('PAGAMENTO','TRANSFERENCIA','ESTORNO','BONUS') NOT NULL,
  `id_remetente` int NOT NULL,
  `id_destinatario` int NOT NULL,
  `id_agendamento` int DEFAULT NULL,
  
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_transacoes_usuario_remetente` FOREIGN KEY (`id_remetente`) REFERENCES `usuarios` (`id`),
  CONSTRAINT `fk_transacoes_usuario_destinatario` FOREIGN KEY (`id_destinatario`) REFERENCES `usuarios` (`id`),
  CONSTRAINT `fk_transacoes_agendamento` FOREIGN KEY (`id_agendamento`) REFERENCES `agendamentos` (`id`)
);

CREATE TABLE `avaliacoes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nota` int NOT NULL,
  `descricao` longtext,
  `id_avaliador` int NOT NULL,
  `id_avaliado` int NOT NULL,
  `id_agendamento` int NOT NULL,
  
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_agendamento_avaliador` (`id_agendamento`,`id_avaliador`),
  CONSTRAINT `fk_avaliacoes_agendamento` FOREIGN KEY (`id_agendamento`) REFERENCES `agendamentos` (`id`),
  CONSTRAINT `fk_avaliacoes_usuario_avaliador` FOREIGN KEY (`id_avaliador`) REFERENCES `usuarios` (`id`),
  CONSTRAINT `fk_avaliacoes_usuario_avaliado` FOREIGN KEY (`id_avaliado`) REFERENCES `usuarios` (`id`),

  CONSTRAINT `chk_avaliacoes_nota` CHECK (nota BETWEEN 1 AND 5),
  CONSTRAINT `chk_avaliacoes_usuario` CHECK (`id_avaliador` <> `id_avaliado`)
);

CREATE TABLE `motivos_denuncias` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(90) NOT NULL,
  
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_motivo` (`nome`)
);

CREATE TABLE `denuncias` (
  `id` int NOT NULL AUTO_INCREMENT,
  `descricao` longtext,
  `status` enum('PENDENTE','ANALISE','RESOLVIDA','IMPROCEDENTE') NOT NULL DEFAULT 'PENDENTE',
  `data` datetime NOT NULL,
  `id_agendamento` int DEFAULT NULL,
  `id_anuncio` int DEFAULT NULL,
  `id_delator` int NOT NULL,
  `id_denunciado` int NOT NULL,
  `id_motivo` int NOT NULL,
  
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_denuncias_agendamento` FOREIGN KEY (`id_agendamento`) REFERENCES `agendamentos` (`id`),
  CONSTRAINT `fk_denuncias_anuncio` FOREIGN KEY (`id_anuncio`) REFERENCES `anuncios` (`id`),
  CONSTRAINT `fk_denuncias_motivo_denuncia` FOREIGN KEY (`id_motivo`) REFERENCES `motivos_denuncias` (`id`),
  CONSTRAINT `fk_denuncias_usuario_delator` FOREIGN KEY (`id_delator`) REFERENCES `usuarios` (`id`),
  CONSTRAINT `fk_denuncias_usuario_denunciado` FOREIGN KEY (`id_denunciado`) REFERENCES `usuarios` (`id`),
  CONSTRAINT `chk_denuncias_usuario` CHECK (`id_delator` <> `id_denunciado`)
);

CREATE TABLE `administradores` (
  `id_usuario` int NOT NULL,
  
  PRIMARY KEY (`id_usuario`),
  CONSTRAINT `fk_administradores_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id`)
);

