## 🚀 Formulário com Zod + React Hook Form
Meu primeiro projeto integrando validação de formulários com Zod

Este projeto marca meu primeiro contato com a integração entre React Hook Form e Zod, duas ferramentas que tornam o trabalho com formulários no React muito mais simples, organizado e seguro.
Aqui desenvolvi um formulário de cadastro com validação de e-mail, senha e confirmação de senha — tudo com feedback automático de erros.

🔍 Por que Zod + React Hook Form?
⭐ 1. Validação confiável e tipada

O Zod é uma biblioteca de validação baseada em schemas que garante que todos os dados recebidos pelo formulário estejam no formato esperado.
Além disso, gera automaticamente os tipos TypeScript a partir do schema, evitando erros e duplicações.

⭐ 2. Integração extremamente prática

Com o zodResolver, os erros de validação do Zod são conectados diretamente ao React Hook Form, permitindo:

feedback instantâneo dos erros

menos código imperativo

muito mais organização

⭐ 3. Performance do React Hook Form

O React Hook Form é conhecido por:

manipular formulários sem causar re-renderizações desnecessárias

ser leve

ter uma API simples e poderosa

Combinado ao Zod, vira uma solução completa para formulários tipados e validados.

🧩 O que aprendi neste projeto
✔️ Criar schemas de validação com Zod (Schema é a basicamente a definição da estrutura que passo para o formulário.)

Incluindo validações nativas como z.string(), z.email(), min(), etc.

✔️ Aplicar validações personalizadas com .refine()

Usei o refine() para garantir que password e confirmPassword fossem iguais — algo que não dá pra validar apenas em um campo isolado.

.refine(data => data.password === data.confirmPassword, {
  message: "As senhas não coincidem!",
  path: ["confirmPassword"],
});

✔️ Integrar o schema ao React Hook Form com o zodResolver

Com isso o formulário só envia dados se estiver 100% válido.

✔️ Exibir mensagens de erro detalhadas no próprio formulário

Utilizando a propriedade errors retornada pelo React Hook Form.

✔️ Trabalhar com estados de envio (isSubmitting) - (Isso evita que eu tenho que criar useState só pra controlar: loading, desabilitar botão, impedir mutiplos envios entre outros, o react-hook-form faz isso automaticamente, sensacional)

Muito útil para desativar o botão durante o envio.

🛠 Tecnologias utilizadas

React

TypeScript

React Hook Form

Zod

@hookform/resolvers/zod

Fetch API (FAKE)

📁 Estrutura principal do código
✔️ Schema de validação com Zod

Validação de email, senha e confirmação.

✔️ Tipagem automática com z.infer

Evita criar tipos manualmente.

✔️ Uso de useForm()

Aplicando modos de validação, resolver e erros.

✔️ Envio via POST

Os dados validados são enviados para uma API local (localhost:3000/users). (FAKE)

🖥 Preview do Comportamento

Ao digitar email inválido → mostra erro

Ao digitar telefone com menos de 10 digitos ou mais de 11 digitos -> mostra erro

Senha com menos de 6 caracteres → erro

Confirmar senha diferente → erro

Ao enviar → botão desabilita até fim da requisição

Se tudo estiver válido → os dados são enviados

📚 Conclusão

Esse projeto foi essencial para entender como trabalhar com:

validações robustas

tipagem automática

formulários performáticos

boas práticas com React

A integração entre Zod + React Hook Form deixou claro o quanto essa dupla simplifica o fluxo de desenvolvimento e evita bugs relacionados a dados inválidos.

Ainda é meu primeiro projeto usando essas tecnologias juntas, mas com certeza será a base para muitos outros formulários no futuro.