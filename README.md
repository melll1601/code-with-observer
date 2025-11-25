## Design Patterns - Observer 👀

O propósito do padrão Observer é permitir que um objeto notifique automaticamente outros objetos quando seu estado mudar, sem que eles fiquem fortemente acoplados. Ele estabelece uma relação em que um objeto observado mantém uma lista de observadores e, sempre que ocorre alguma alteração, envia notificações para todos eles. Isso facilita a atualização automática de várias partes do sistema e torna o código mais flexível, já que é possível adicionar ou remover observadores sem modificar o objeto principal.
## Sobre o Código 💻

O código foi escrito em JavaScript e representa uma rede de bibliotecas.
Nessa rede existem três tipos de "livrarias" que recebem uma notificação quando a biblioteca principal recebe livros de um catálogo específico. São elas: TechnologyLibrary, BiographyLibrary, SciFiLibrary, além da MainLibrary.

Ao rodar o código, é possível observar que as bibliotecas inscritas recebem as notificações, que são adicionadas a um array, enquanto a biblioteca que não está inscrita permanece vazia.

## Vídeo de Apoio 📺

https://youtu.be/8xkXSCjaB1s?si=LXUP8ORl_eislCQ8




