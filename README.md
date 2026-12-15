# Isso! Agência de Desejo — site

Site institucional da Isso! Agência de Desejo (Isso Comunicação e Marketing LTDA), publicado em https://issoagenciadesejo.com.br via GitHub Pages.

## Arquivos
- `index.html` — página única (estilos e script embutidos), seguindo o manual da marca Isso!
- `favicon.svg`, `favicon-*.png`, `apple-touch-icon.png`, `site.webmanifest` — símbolo "!" da marca no navegador e no celular
- `assets/logo.svg`, `assets/logo-negativa.svg`, `assets/simbolo.svg` — logo principal vetorizada
- `assets/og.png` — imagem de compartilhamento (WhatsApp, redes)
- `CNAME` — domínio próprio para o GitHub Pages

## Landing page do CRM (`/crm/`)
- `crm/index.html` — página de venda do Isso! CRM, com animações (respeita “reduzir movimento” do sistema). Para trocar o botão “Falar com a gente” do Instagram para o WhatsApp, preencha `WHATSAPP` no script do fim do arquivo.

## Isso! CRM (`/isso-crm/`)
- `/isso-crm/` — painel (abre na última aba usada)
- `/isso-crm/funil/`, `/isso-crm/retornos/`, `/isso-crm/resultados/` — abas do painel
- `/isso-crm/cadastro/` — criar conta · `/isso-crm/entrar/` — login
- `/isso-crm/cadastro/dentistas/`, `/medicos/`, `/estetica/`, `/veterinarios/`, `/agencias/` — cadastro já no perfil certo
- Convites da equipe: `/isso-crm/cadastro/?convite=...`
- `/isso-crm/termos/` e `/isso-crm/privacidade/` — termos de uso e política de privacidade (LGPD)
- Configuração (Supabase, WhatsApp): `isso-crm/js/config.js`. Conectado ao Supabase de produção. Sem teste com prazo: só contas com status `suspensa` ficam bloqueadas.

## Controle de demandas (`/demandas/`)
- Uso interno da agência (não aparece no Google). Login com Google ou link por e-mail, pelo Supabase.
- Só entra quem está na tabela `demandas_acessos`. Para liberar alguém, veja o fim de `supabase/demandas.sql`.
- Os dados ficam na tabela `demandas_itens`. **Este repositório é público: não coloque nomes nem valores de clientes no código.**
- O botão “Entrar com o Google” aparece sozinho quando o provedor Google está ligado no Supabase.

## Publicação
GitHub Pages servindo a branch `main`, pasta raiz. Qualquer commit na `main` atualiza o site em 1–2 minutos.

## DNS no Registro.br
Registros A do domínio raiz apontando para o GitHub Pages:
- 185.199.108.153
- 185.199.109.153
- 185.199.110.153
- 185.199.111.153

CNAME `www` → `wolfprofissional.github.io`

## Monitor (alerta de queda)
- `.github/workflows/monitor.yml` testa a cada 30 min o site, a landing page, o login e o banco. Se falhar, abre uma issue “🔴 Isso! CRM fora do ar” (o GitHub manda e-mail) e fecha sozinha quando volta.
- Dá para rodar na hora em Actions → Monitor do Isso! CRM → Run workflow.

## Banco (Supabase)
- SQL em `supabase/`. `schema.sql` tem tudo; os arquivos `migracao-*.sql` são as mudanças, na ordem em que foram aplicadas.
- O investimento em anúncios (Resultados) fica na tabela `investimentos` (`migracao-investimentos.sql`).
