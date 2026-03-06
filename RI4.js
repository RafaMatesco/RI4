import { Cliente, Telefone, Endereco, Empresa } from "./classes.js";

// ─── Empresa ───────────────────────────────────────────────────────────
const endEmpresa = new Endereco("SP", "São Paulo", "Av. Paulista", 1000);

const empresa = new Empresa("Tech Solutions Ltda", "TechSol", "12.345.678/0001-99", endEmpresa);

empresa.telefones.add(new Telefone("11", "3000-1234"));
empresa.telefones.add(new Telefone("11", "98765-0000"));

// ─── Clientes ──────────────────────────────────────────────────────────
const cliente1 = new Cliente("Ana Souza", "111.111.111-11", new Endereco("SP", "Campinas", "Rua das Flores", 10));
const cliente2 = new Cliente("Bruno Lima", "222.222.222-22", new Endereco("RJ", "Rio de Janeiro", "Av. Atlântica", 200));
const cliente3 = new Cliente("Carla Melo", "333.333.333-33", new Endereco("MG", "Belo Horizonte", "Rua Mineira", 7));
const cliente4 = new Cliente("Diego Rocha", "444.444.444-44", new Endereco("PR", "Curitiba", "Rua do Pinhão", 3));
const cliente5 = new Cliente("Eva Martins", "555.555.555-55", new Endereco("RS", "Porto Alegre", "Av. Farroupilha", 500));

cliente1.telefones.add(new Telefone("19", "91111-1111"));
cliente1.telefones.add(new Telefone("19", "3222-2222"));

cliente2.telefones.add(new Telefone("21", "92222-2222"));
cliente2.telefones.add(new Telefone("21", "3333-3333"));

cliente3.telefones.add(new Telefone("31", "93333-3333"));
cliente3.telefones.add(new Telefone("31", "3444-4444"));

cliente4.telefones.add(new Telefone("41", "94444-4444"));
cliente4.telefones.add(new Telefone("41", "3555-5555"));

cliente5.telefones.add(new Telefone("51", "95555-5555"));
cliente5.telefones.add(new Telefone("51", "3666-6666"));

empresa.clientes.add(cliente1);
empresa.clientes.add(cliente2);
empresa.clientes.add(cliente3);
empresa.clientes.add(cliente4);
empresa.clientes.add(cliente5);

console.log(empresa.detalhe());
