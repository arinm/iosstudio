---
title: Papel de parede que muda sozinho no iPhone, todo dia
description: Crie uma automação no app Atalhos que gera um papel de parede novo toda manhã e aplica sem perguntar. Passo a passo no iOS 26 e 27.
label: Papel de parede que muda sozinho
h1: Como mudar o papel de parede do iPhone automaticamente toda manhã
slug: guias/papel-de-parede-que-muda-sozinho
updated: 2026-12-24
---

Seu iPhone pode colocar sozinho um papel de parede novo na Tela de Bloqueio toda manhã, já com os eventos e as tarefas de hoje. Você configura uma vez no app **Atalhos**, gratuito e da própria Apple, em uns dois minutos.

::clip

## Do que você precisa

- O app **Atalhos**, que vem em todo iPhone. Se você apagou, ele é grátis na App Store.
- O [Lock Screen Studio](app-store), que adiciona a ação que desenha o papel de parede: **Gerar Imagem de Fundo de Hoje**. Funciona com os modelos grátis.
- Uma **foto comum** como papel de parede atual da Tela de Bloqueio. O Atalhos não consegue substituir Fotos Aleatórias, Live Photo, Tempo, Astronomia ou cor sólida. Defina qualquer foto normal uma vez, e dali em diante a automação cuida de tudo.

## No iOS 27

1. Abra o app **Atalhos**.
2. Toque em **+** (Novo Atalho). Se aparecer primeiro uma caixa "Descrever um Atalho", toque em **Editar** no canto superior direito para ir ao editor manual.
3. Na lista de ações na parte de baixo, toque em **Automação**. A lista passa a mostrar os gatilhos, agrupados em **Rotina Diária**, **Localização** e assim por diante.
4. Escolha **Hora do Dia**, em **Rotina Diária**. Toque em **Tempo**, em azul, e defina um horário como **7h**. Depois toque na **setinha** ao lado para conferir se **Repetir** está em **Todos os Dias**.
5. Adicione a ação **Gerar Imagem de Fundo de Hoje**. Busque por ela e escolha a linha com o ícone do Lock Screen Studio.
6. Logo abaixo, adicione **Definir Foto da Imagem de Fundo**, apontando para a **Tela Bloqueada**. Ela usa a imagem do passo anterior.
7. **Não pule este passo:** abra as opções dessa ação e desative **Mostrar Pré-visualização**. Se ficar ativado, o iOS pede que você confirme o papel de parede novo todas as manhãs.
8. Toque na **setinha** do gatilho. Deixe **Automação** ativada e confira se **Notificar** está desativado, para ela não avisar toda manhã.
9. Toque em **Voltar**. Não existe botão de salvar: as mudanças valem assim que você faz.

> **Cansou da caixa "Descrever um Atalho"?** Vá em **Ajustes → Apps → Atalhos → Abrir atalhos para → Editor** para o editor virar o padrão.

## No iOS 26

1. Abra o app **Atalhos**.
2. Toque na aba **Automação** embaixo e depois em **Nova Automação** (ou no **+** no canto superior direito, se você já tiver alguma).
3. Escolha **Hora do Dia**, defina um horário como **7h** e, em **Repetir**, confira se **Diariamente** está selecionado.
4. Escolha **Executar Imediatamente**. O padrão, **Executar Após Confirmação**, pediria sua aprovação toda manhã.
5. Adicione a ação **Gerar Imagem de Fundo de Hoje** e, logo abaixo, **Definir Foto da Imagem de Fundo**, apontando para a **Tela Bloqueada**.
6. Abra as opções de **Definir Foto da Imagem de Fundo** e desative **Mostrar Pré-visualização**. Depois salve.

## Veja se funciona

Não precisa esperar até amanhã. Abra o atalho, toque no botão **▶** para executar agora e bloqueie o iPhone: o papel de parede novo já deve estar lá.

Se não estiver, os quatro motivos mais comuns são a chave **Mostrar Pré-visualização** ainda ativada, um papel de parede atual que não é uma foto comum, as duas ações na ordem errada e uma automação configurada para perguntar antes. O guia [atalho do papel de parede não funciona](troubleshooting) passa por todos eles.

## Outros horários e gatilhos que valem o teste

As mesmas duas ações funcionam com qualquer gatilho do Atalhos:

- **Alarme → For Parado:** você desliga o despertador e pega o celular já com a Tela de Bloqueio nova.
- **Quando um Foco é ativado:** um papel de parede de trabalho assim que o Foco Trabalho começa.
- **Chegada a um local:** suas reuniões na tela quando você chega ao trabalho. Automações por localização exigem que **Ajustes → Privacidade e Segurança → Serviços de Localização → Serviços do Sistema → Alertas e Automações do App Atalhos** esteja ativado.
- **Pôr do sol:** escolha **Hora do Dia** e depois **Pôr do Sol**, para um papel de parede mais escuro à noite.
- **Um segundo horário:** adicione um ao meio-dia se suas tardes costumam mudar.

## Quer só que as fotos mudem?

Se você não precisa de eventos nem de tarefas, o iOS faz isso sozinho. Toque na Tela de Bloqueio e mantenha pressionado, toque em **+**, escolha **Fotos Aleatórias** e selecione as fotos e a frequência da troca: ao tocar, ao bloquear, a cada hora ou diariamente.

As duas coisas não se misturam na mesma Tela de Bloqueio, porque o Atalhos não consegue substituir Fotos Aleatórias. Mantenha duas Telas de Bloqueio separadas e alterne entre elas quando quiser.

## Perguntas

::faq

### Funciona com o iPhone bloqueado?

Sim. Com Executar Imediatamente no iOS 26, ou Automação ativada e Mostrar Pré-visualização desativado no iOS 27, o papel de parede muda enquanto o celular está na mesinha de cabeceira.

### Gasta muita bateria?

Não. A automação roda por alguns segundos, uma vez por dia. Nada fica aberto no intervalo.

### Algum app consegue trocar meu papel de parede sem o Atalhos?

Não. O iOS não deixa nenhum app definir o papel de parede por conta própria. O Atalhos é um app da Apple e o único que tem essa permissão, por isso a automação fica nele.

### A troca diária precisa de assinatura?

Não. A automação é grátis com os modelos grátis. O Pro traz mais modelos, fundos e cores.

### E se eu reiniciar o iPhone durante a noite?

Desbloqueie o aparelho uma vez antes do horário da automação. Depois de reiniciar, o iPhone mantém seu calendário e suas fotos trancados até o primeiro desbloqueio.

::end
