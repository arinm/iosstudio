---
title: Atalho de papel de parede não funciona no iPhone? Resolva
description: A automação pergunta toda vez, roda sem mudar nada ou dá erro? Ache o sintoma e a solução para o papel de parede no iOS 26 e no iOS 27.
label: Atalho do papel de parede não funciona
h1: Atalho do papel de parede não funciona? Veja como resolver
slug: guias/atalho-papel-de-parede-nao-funciona
updated: 2026-12-24
---

Comece executando o atalho à mão: abra-o no app **Atalhos** e toque no botão **▶**. Se o papel de parede mudar, as ações estão certas e o problema está na automação. Se não mudar, o problema está nas ações. Depois procure o seu sintoma abaixo.

## Ele pede confirmação toda manhã

São dois ajustes separados, e os dois precisam estar certos.

- **Mostrar Pré-visualização ainda está ativado.** Abra as opções da ação **Definir Foto da Imagem de Fundo** e desative **Mostrar Pré-visualização**. É de longe o motivo mais comum.
- **A automação está configurada para perguntar antes.** No iOS 26, abra a automação e escolha **Executar Imediatamente** em vez de **Executar Após Confirmação**.

## "Não é possível definir fotos na imagem de fundo selecionada"

O Atalhos só consegue substituir um papel de parede feito com uma foto comum. Se o atual for Fotos Aleatórias, Live Photo, Tempo, Astronomia ou cor sólida, ele para por aí.

1. Abra o app **Fotos** e escolha qualquer foto normal.
2. Toque em **Compartilhar**, depois em **Imagem de Fundo** e em **Adicionar**.
3. Execute o atalho de novo.

Só precisa fazer isso uma vez. Daí em diante, o atalho substitui essa foto.

## Ele roda, mas o papel de parede não muda

- **As duas ações estão na ordem errada.** **Gerar Imagem de Fundo de Hoje** precisa vir primeiro, com **Definir Foto da Imagem de Fundo** logo abaixo.
- **Nenhuma imagem está conectada.** A segunda ação deve mencionar o resultado da primeira. Se o campo da imagem estiver vazio, apague a ação e adicione de novo abaixo da primeira.
- **Ela aponta para a tela errada.** Toque no destino em **Definir Foto da Imagem de Fundo** e confira se **Tela Bloqueada** está selecionada.
- **Você está olhando para outra Tela de Bloqueio.** Se você tem várias e um Foco alterna entre elas, o atalho muda só a que está em uso naquele momento.

## Funciona à mão, mas não de manhã

- **A automação está desativada.** No iOS 27, toque na **setinha** do gatilho e confira se **Automação** está ativada. No iOS 26, abra a aba **Automação** e olhe o próprio item.
- **Ela repete nos dias errados.** Confira se **Repetir** está marcando todos os dias, e não só um dia da semana.
- **O celular estava desligado ou tinha acabado de reiniciar.** Depois de reiniciar, o iPhone mantém seus dados bloqueados até você digitar o código uma vez. Se ele se atualizou durante a noite, a primeira manhã pode falhar.
- **É um gatilho de localização.** Eles exigem que **Ajustes → Privacidade e Segurança → Serviços de Localização → Serviços do Sistema → Alertas e Automações do App Atalhos** esteja ativado.

## Não encontro a ação

- A ação que define a imagem se chama **Definir Foto da Imagem de Fundo**. A que se chama **Alternar Entre Imagens de Fundo** só troca entre as Telas de Bloqueio que você já tem.
- **Gerar Imagem de Fundo de Hoje** aparece depois que você instala o [Lock Screen Studio](app-store) e o abre uma vez.

## O papel de parede muda, mas o conteúdo está errado

- **Faltam eventos:** abra **Ajustes → Privacidade e Segurança → Calendários** e dê ao app **Acesso Total**. Se os eventos também faltam no app Calendário, a conta não está sincronizando: veja [Google Agenda e Outlook na Tela de Bloqueio](google-outlook).
- **Faltam lembretes:** a mesma coisa, em **Ajustes → Privacidade e Segurança → Lembretes**.
- **Ele usa o modelo errado:** abra o app e veja qual modelo está marcado para a automação.
- **Mostra o dia de ontem:** o atalho não rodou hoje. Veja a seção anterior.

## Ainda não resolveu?

Apague a automação e configure de novo seguindo [o guia passo a passo](automation). Leva uns dois minutos e muitas vezes é mais rápido do que procurar a única chave que está errada.

## Perguntas

::faq

### O papel de parede pode se atualizar várias vezes por dia?

Sim. Crie uma segunda automação com outro horário ou com outro gatilho, como um Foco ou o seu despertador.

### Gasta muita bateria?

Não. Ela desenha uma imagem e para. Nada fica rodando em segundo plano no resto do dia.

### Por que o app não troca o papel de parede sozinho?

A Apple não deixa nenhum app definir o seu papel de parede. O Atalhos é o único jeito de fazer isso sem tocar em nada, e por isso ele faz parte da configuração.

::end
