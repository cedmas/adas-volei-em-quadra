# Publicar na VPS

Arquivos para hospedar a proposta em `https://adas.saraheleuterio.com.br` numa VPS
Ubuntu (22.04 ou 24.04) com nginx, sem depender da hospedagem do Lovable. O projeto
continua editável no Lovable: depois de cada mudança, basta rodar `atualizar.sh`.

| Arquivo           | Para que serve                                                        |
| ----------------- | --------------------------------------------------------------------- |
| `atualizar.sh`    | Puxa do GitHub, gera o build para Node, baixa fotos e reinicia o site |
| `baixar-fotos.sh` | Baixa as fotos do Lovable para `/var/www/adas-assets`                 |
| `adas.service`    | Mantém o servidor Node rodando (systemd), inclusive após reiniciar    |
| `nginx-adas.conf` | Recebe o domínio, serve as fotos e repassa o resto para o Node        |

## Por que assim

- **Build para Node com `NITRO_PRESET=node-server`.** O build padrão do Lovable gera
  código para Cloudflare Workers. A variável muda o destino só na VPS; dentro do
  Lovable ela é ignorada, então a publicação de lá continua igual. Por isso o
  `vite.config.ts` não foi alterado.
- **Fotos baixadas para a VPS.** As fotos são Lovable Assets: a página pede
  `/__l5e/assets-v1/<id>/<arquivo>`, endereço que só o Lovable responde. O nginx passa
  a responder esse mesmo caminho com cópias locais, sem mudar o código e sem guardar
  imagens no Git.
- **Usuário próprio `adas`.** É dono do código e roda o serviço, então não há conflito
  de permissão entre quem gera o build e quem o executa. Não tem poder de root: só
  pode reiniciar o próprio serviço.

## Instalação (uma vez)

Rode como um usuário com `sudo`.

```bash
# 1. Pacotes: nginx, certbot e Node 22
sudo apt-get update
sudo apt-get install -y nginx git curl unzip certbot python3-certbot-nginx
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# 2. Usuário "adas" e pastas
sudo useradd -m -s /bin/bash adas
sudo mkdir -p /var/www/adas /var/www/adas-assets
sudo chown adas:adas /var/www/adas /var/www/adas-assets

# 3. Bun e código (como o usuário adas)
sudo -iu adas bash -c 'curl -fsSL https://bun.sh/install | bash'
sudo -iu adas git clone https://github.com/cedmas/adas-volei-em-quadra.git /var/www/adas

# 4. Permitir que "adas" reinicie só o próprio serviço
echo 'adas ALL=(root) NOPASSWD: /usr/bin/systemctl restart adas' | sudo tee /etc/sudoers.d/adas
sudo chmod 440 /etc/sudoers.d/adas

# 5. Serviço
sudo cp /var/www/adas/deploy/adas.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable adas

# 6. Primeiro deploy (build + fotos + inicia o serviço)
sudo -iu adas /var/www/adas/deploy/atualizar.sh

# 7. nginx
sudo cp /var/www/adas/deploy/nginx-adas.conf /etc/nginx/sites-available/adas
sudo ln -s /etc/nginx/sites-available/adas /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

Se o repositório for privado, o `git clone` precisa de uma deploy key: gere com
`sudo -iu adas ssh-keygen -t ed25519`, cadastre a chave pública em GitHub → Settings
do repositório → Deploy keys (somente leitura) e clone pelo endereço
`git@github.com:cedmas/adas-volei-em-quadra.git`.

### DNS e HTTPS

1. No painel de DNS do `saraheleuterio.com.br`, crie um registro **A** com nome `adas`
   e valor igual ao **IP da VPS**. Se usar Cloudflare, deixe a nuvem cinza
   ("DNS only") até o certificado ser emitido.
2. Quando `ping adas.saraheleuterio.com.br` responder com o IP da VPS:

```bash
sudo certbot --nginx -d adas.saraheleuterio.com.br
```

O certbot coloca o HTTPS na configuração do nginx e renova o certificado sozinho.

## Atualizar depois de editar no Lovable

```bash
sudo -iu adas /var/www/adas/deploy/atualizar.sh
```

Fotos novas adicionadas no Lovable são baixadas automaticamente nesse passo (as que já
existem são mantidas). O site do Lovable precisa estar publicado na hora, porque é de
lá que as fotos são copiadas.

## Problemas comuns

| Sintoma                          | Causa provável e o que fazer                                  |
| -------------------------------- | ------------------------------------------------------------- |
| **502 Bad Gateway**              | O Node não está rodando: `sudo journalctl -u adas -n 50`      |
| **Fotos quebradas, erro 403**    | Permissão: `sudo chmod -R a+rX /var/www/adas-assets`          |
| **Fotos quebradas, erro 404**    | Fotos não baixadas: rode `deploy/baixar-fotos.sh` como `adas` |
| **`bun: command not found`**     | Bun não instalado para o usuário `adas` (passo 3)             |
| **certbot falha na verificação** | DNS ainda não propagou ou o proxy da Cloudflare está ligado   |
