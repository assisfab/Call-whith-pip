# Chamada com a Bia

Aplicativo Android (APK) da videochamada particular do Fabrício com a Bia:
videochamada WebRTC (PeerJS), círculos de câmera arrastáveis, Picture-in-Picture
automático, compartilhar tela e sem limite de tempo.

O app é um wrapper [Capacitor](https://capacitorjs.com/) da página web em
`www/index.html` — a mesma página do artefato "Chamada com a Bia".

- **Pacote:** `br.com.fabricio.chamadacombia`
- **Nome:** Chamada com a Bia

## Como gerar o APK

Toda vez que algo é enviado para a branch `main`, o GitHub Actions compila
o APK automaticamente (workflow `.github/workflows/build-apk.yml`): instala
as dependências, gera a plataforma Android com o Capacitor, aplica as
permissões de câmera/microfone (`scripts/patch-manifest.js`) e roda o Gradle.
Baixe o artefato `chamada-com-a-bia-debug-apk` na aba **Actions** do repositório
e instale o `app-debug.apk` no Android (permita instalar de fontes desconhecidas
e conceda câmera e microfone quando o app pedir).

Para compilar localmente (precisa de JDK 21 + Android SDK):

```bash
npm ci
npx cap add android
node scripts/patch-manifest.js
./android/gradlew -p android assembleDebug
# APK em android/app/build/outputs/apk/debug/app-debug.apk
```

## Limitações honestas

- A chamada usa o PeerJS Cloud (`0.peerjs.com`) como sinalização e servidores
  TURN públicos para atravessar redes diferentes.
- **Compartilhar tela a partir do Android não funciona no WebView**: o
  `getDisplayMedia` não é suportado pelo WebView do Android. A tela é
  compartilhada a partir do PC (navegador Chrome/Edge) e a Bia assiste no iPhone.
- O Picture-in-Picture automático (Document PiP) é um recurso de navegador
  desktop; no app Android os círculos de câmera continuam arrastáveis dentro
  da chamada, mas não flutuam sobre outros aplicativos.
- É um APK **debug**, assinado com a chave de debug — serve para uso pessoal,
  não para publicar na Play Store.
