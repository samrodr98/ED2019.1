class ArrayList {
    // O construtor inicializa a estrutura de dados interna da lista.
    constructor() {
        this.data = []; // 'data' é um array que armazenará os elementos.
    }

    /**
     * Converte os elementos da lista em uma string, separados por um delimitador.
     * @param {string} separator - O caractere ou string a ser usado para separar os elementos. O padrão é ', '.
     * @returns {string} - Uma string com todos os elementos da lista.
     */
    show(separator = ', ') {
        return this.data.join(separator);
    }

    /**
     * Adiciona um novo elemento ao final da lista.
     * @param {*} element - O elemento a ser adicionado.
     */
    append(element) {
        this.data.push(element);
    }

    /**
     * Insere um elemento em uma posição específica da lista.
     * @param {number} position - O índice onde o elemento será inserido.
     * @param {*} element - O elemento a ser inserido.
     * @returns {boolean} - Retorna 'true' se a inserção foi bem-sucedida, 'false' caso contrário.
     */
    insert(position, element) {
        // Verifica se a posição é válida (de 0 até o tamanho atual da lista).
        if (position > -1 && position <= this.size()) {
            this.data.splice(position, 0, element); // splice(posição, 0 para não remover, elemento a adicionar)
            return true;
        }
        return false;
    }

    /**
     * Remove o elemento de uma posição específica.
     * @param {number} position - O índice do elemento a ser removido.
     * @returns {*} - Retorna o elemento que foi removido ou null se a posição for inválida.
     */
    removeAt(position) {
        // Verifica se a posição é válida (de 0 até o último índice).
        if (position > -1 && position < this.size()) {
            // splice(posição, 1 para remover) retorna um array com o item removido.
            // Usamos [0] para pegar o elemento em si.
            const removedElement = this.data.splice(position, 1);
            return removedElement[0];
        }
        return null; // Posição inválida, nada a remover.
    }

    /**
     * Remove a primeira ocorrência de um elemento específico da lista.
     * @param {*} element - O elemento a ser removido.
     * @returns {*} - Retorna o elemento removido ou null se não for encontrado.
     */
    remove(element) {
        const index = this.indexOf(element);
        if (index > -1) {
            return this.removeAt(index);
        }
        return null; // Elemento não encontrado na lista.
    }

    /**
     * Procura por um elemento e retorna seu índice (posição).
     * @param {*} element - O elemento a ser procurado.
     * @returns {number} - Retorna o índice da primeira ocorrência do elemento ou -1 se não for encontrado.
     */
    indexOf(element) {
        // Percorre o array 'data' do início ao fim.
        for (let index = 0; index < this.data.length; index++) {
            // Se o elemento na posição atual for idêntico ao procurado...
            if (element === this.data[index]) {
                return index; // ...retorna o índice.
            }
        }
        return -1; // Retorna -1 se o loop terminar sem encontrar o elemento.
    }

    /**
     * Verifica se a lista está vazia.
     * @returns {boolean} - Retorna 'true' se a lista não contiver elementos.
     */
    isEmpty() {
        return this.size() === 0;
    }

    /**
     * Retorna a quantidade de elementos na lista.
     * @returns {number} - O número total de elementos.
     */
    size() {
        return this.data.length;
    }

    /**
     * Obtém o elemento em uma posição específica.
     * @param {number} position - O índice do elemento desejado.
     * @returns {*} - O elemento na posição especificada ou null se a posição for inválida.
     */
    getElement(position) {
        // Verifica se a posição está dentro dos limites válidos do array.
        if (position >= 0 && position < this.size()) {
            return this.data[position]; // Retorna o elemento.
        }
        return null; // Retorna nulo se a posição for inválida.
    }

    /**
     * Verifica se um determinado valor existe na lista.
     * @param {*} value - O valor a ser pesquisado.
     * @returns {boolean} - Retorna 'true' se o valor for encontrado, 'false' caso contrário.
     */
    search(value) {
        // O método 'some' do array já faz essa verificação de forma eficiente.
        return this.data.some((element) => element === value);
    }
}


// --- Exemplo de Uso ---
const minhaLista = new ArrayList();

console.log("A lista está vazia? ", minhaLista.isEmpty()); // true

minhaLista.append('Maçã');
minhaLista.append('Banana');
minhaLista.append('Laranja');

console.log("Lista inicial: ", minhaLista.show()); // Maçã, Banana, Laranja
console.log("Tamanho da lista: ", minhaLista.size()); // 3

minhaLista.insert(1, 'Morango'); // Insere 'Morango' na posição 1
console.log("Após inserir 'Morango': ", minhaLista.show()); // Maçã, Morango, Banana, Laranja

const elementoRemovido = minhaLista.removeAt(2); // Remove 'Banana'
console.log("Elemento removido: ", elementoRemovido); // Banana
console.log("Após remover da posição 2: ", minhaLista.show()); // Maçã, Morango, Laranja

minhaLista.remove('Maçã');
console.log("Após remover 'Maçã': ", minhaLista.show()); // Morango, Laranja

console.log("Índice de 'Laranja': ", minhaLista.indexOf('Laranja')); // 1
console.log("Índice de 'Uva' (não existe): ", minhaLista.indexOf('Uva')); // -1

console.log("Elemento na posição 0: ", minhaLista.getElement(0)); // Morango

console.log("A lista contém 'Morango'? ", minhaLista.search('Morango')); // true
console.log("A lista contém 'Abacaxi'? ", minhaLista.search('Abacaxi')); // false
