export class Telefone {
  constructor(ddd, numero) {
    this.ddd = ddd;
    this.numero = numero;
  }

  getDddUpper() {
    return this.ddd.toUpperCase();
  }
  getDddLower() {
    return this.ddd.toLowerCase();
  }
  getNumeroUpper() {
    return this.numero.toUpperCase();
  }
  getNumeroLower() {
    return this.numero.toLowerCase();
  }
}

export class Endereco {
  constructor(estado, cidade, rua, numero) {
    this.estado = estado;
    this.cidade = cidade;
    this.rua = rua;
    this.numero = numero;
  }

  getEstadoUpper() {
    return this.estado.toUpperCase();
  }
  getEstadoLower() {
    return this.estado.toLowerCase();
  }
  getCidadeUpper() {
    return this.cidade.toUpperCase();
  }
  getCidadeLower() {
    return this.cidade.toLowerCase();
  }
  getRuaUpper() {
    return this.rua.toUpperCase();
  }
  getRuaLower() {
    return this.rua.toLowerCase();
  }
}

export class Cliente {
  #cpf;
  constructor(nome, cpf, endereco) {
    this.nome = nome;
    this.endereco = endereco;
    this.telefones = new Set();
    this.#cpf = cpf;
  }

  get cpf() {
    return this.#cpf;
  }

  getNomeUpper() {
    return this.nome.toUpperCase();
  }
  getNomeLower() {
    return this.nome.toLowerCase();
  }
  getEnderecoUpper() {
    return this.endereco.toUpperCase();
  }
  getEnderecoLower() {
    return this.endereco.toLowerCase();
  }

  detalhe() {
    let string = `Nome: ${this.nome}\n` + `Estado: ${this.endereco.estado} cidade: ${this.endereco.cidade} rua: ${this.endereco.rua} numero: ${this.endereco.numero}\n`;

    this.telefones.forEach((t) => {
      string += `ddd: ${t.ddd} numero: ${t.numero}\n`;
    });

    return string;
  }
}

export class Empresa {
  #cnpj;
  constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
    this.razaoSocial = razaoSocial;
    this.nomeFantasia = nomeFantasia;
    this.#cnpj = cnpj;
    this.endereco = endereco;
    this.clientes = new Set();
    this.telefones = new Set();
  }

  get cnpj() {
    return this.#cnpj;
  }

  getRazaoSocialUpper() {
    return this.razaoSocial.toUpperCase();
  }
  getRazaoSocialLower() {
    return this.razaoSocial.toLowerCase();
  }
  getNomeFantasiaUpper() {
    return this.nomeFantasia.toUpperCase();
  }
  getNomeFantasiaLower() {
    return this.nomeFantasia.toLowerCase();
  }

  detalhe() {
    let string = `Razão Social: ${this.razaoSocial}\nNome fantasia: ${this.nomeFantasia}\n----------------\n`;

    this.clientes.forEach((cliente) => {
      string += cliente.detalhe() + "\n";
    });

    return string;
  }
}
