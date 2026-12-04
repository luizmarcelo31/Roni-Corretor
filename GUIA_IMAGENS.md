# Guia de Imagens e Vídeo — Site Roni Oliveira

Este guia lista todas as pastas, nomes exatos de arquivos, dimensões recomendadas e instruções para aplicar as fotos e o vídeo no projeto.

> **Como funciona no site:** todas as tags `<img>` já estão configuradas no [`index.html`](index.html). Enquanto o arquivo não existir na pasta, o site exibe automaticamente o bloco `[FOTO: ...]`. Assim que você salvar a imagem com o **nome exato** na pasta correta, ela aparece automaticamente no site (e também dentro do modal "Ver mais" da vitrine).

---

## 1. Estrutura de Pastas

```text
roni-oliveira-site/
└── public/
    ├── videos/
    │   └── video-1.mp4
    └── images/
        ├── roni-avatar.jpg          (já existe — avatar redondo do header)
        ├── imoveis/
        ├── bairros/
        ├── sobre/
        └── depoimentos/
```

---

## 2. Tabela Completa de Arquivos e Dimensões

### A. Vídeo do Hero (`public/videos/`)

| Arquivo | Onde aparece | Proporção | Dimensão recomendada | Peso ideal |
|---|---|---|---|---|
| `video-1.mp4` | Vídeo principal do Hero (inicia sempre no mudo) | `9:16` (vertical) | `1080 × 1920 px` (ou `720 × 1280 px`) | Até `15 MB` |

---

### B. Header (`public/images/`)

| Arquivo | Onde aparece | Proporção | Dimensão recomendada | Observação |
|---|---|---|---|---|
| `roni-avatar.jpg` | Avatar no topo (header) | `1:1` (quadrado) | `256 × 256 px` | Já aplicado no projeto. |

---

### C. Imóveis da Vitrine (`public/images/imoveis/`)

Os cards da vitrine têm altura fixa de `200px` no grid e exibem a mesma foto em tamanho maior no modal **"Ver mais"** (`object-fit: cover`). Use fotos **horizontais (paisagem)**.

| Arquivo exato | Imóvel correspondente | Proporção | Dimensão recomendada | Peso ideal |
|---|---|---|---|---|
| `casa-rua-barao.jpg` | Casa na Rua Barão (frontal da vitrine — **vertical**) | `3:4` (vertical) | `900 × 1200 px` | Até `250 KB` |
| `casa-rua-barao-interna.jpg` | Casa na Rua Barão (modal **"Ver mais"** — **horizontal**, opcional) | `16:10` / `3:2` | `1200 × 800 px` | Até `250 KB` |
| `casa-nova-caruaru.jpg` | Casa em Nova Caruaru com terreno ao lado (R$ 279 mil) | `16:10` / `3:2` | `1200 × 800 px` | Até `250 KB` |
| `terreno-rendeiras.jpg` | Terreno nas Rendeiras, 10×20 (R$ 200 mil) | `16:10` / `3:2` | `1200 × 800 px` | Até `250 KB` |
| `casa-jardins-dos-ipes.jpg` | Casa no Condomínio Jardins dos Ipês (R$ 290 mil) | `16:10` / `3:2` | `1200 × 800 px` | Até `250 KB` |
| `loteamento-aru.jpg` | Lotes no Arú (Restam 3) | `16:10` / `3:2` | `1200 × 800 px` | Até `250 KB` |
| `casa-alto-padrao-caruaru.jpg` | Casa grande com R$ 300 mil de desconto (R$ 1,3M) | `16:10` / `3:2` | `1200 × 800 px` | Até `250 KB` |

---

### D. Bairros de Caruaru (`public/images/bairros/`)

Os cartões de bairro têm altura de `170px` em 4 colunas no desktop. Use fotos **horizontais** da fachada/rua/referência do bairro.

| Arquivo exato | Bairro no card | Proporção | Dimensão recomendada | Peso ideal |
|---|---|---|---|---|
| `nova-caruaru.jpg` | Nova Caruaru | `16:10` | `1000 × 625 px` | Até `200 KB` |
| `rendeiras.jpg` | Rendeiras | `16:10` | `1000 × 625 px` | Até `200 KB` |
| `jardins-dos-ipes.jpg` | Jardins dos Ipês | `16:10` | `1000 × 625 px` | Até `200 KB` |
| `salgado-rua-barao.jpg` | Salgado (Rua Barão) | `16:10` | `1000 × 625 px` | Até `200 KB` |

---

### E. Seção Sobre (`public/images/sobre/`)

O container tem proporção **vertical `4:5`** (`aspect-ratio: 4/5`). Use foto em pé (corpo inteiro ou meio corpo), preferencialmente gravando dentro de um imóvel.

| Arquivo exato | Onde aparece | Proporção | Dimensão recomendada | Peso ideal |
|---|---|---|---|---|
| `roni-corpo-inteiro.jpg` | Seção "Quem é o Roni" | `4:5` (vertical) | `960 × 1200 px` | Até `250 KB` |

---

### F. Depoimentos / Prints (`public/images/depoimentos/`)

Os 3 blocos de prints têm altura mínima de `300px` em 3 colunas no desktop.

| Arquivo exato | Onde aparece | Proporção | Dimensão recomendada | Peso ideal |
|---|---|---|---|---|
| `print-1.jpg` | Print 1 de comentário real do Instagram | `4:5` ou `3:4` (vertical) | `800 × 1000 px` | Até `200 KB` |
| `print-2.jpg` | Print 2 de comentário real do Instagram | `4:5` ou `3:4` (vertical) | `800 × 1000 px` | Até `200 KB` |
| `print-3.jpg` | Print 3 de comentário real do Instagram | `4:5` ou `3:4` (vertical) | `800 × 1000 px` | Até `200 KB` |

---

## 3. Como Aplicar as Imagens (Passo a Passo)

1. **Renomeie** cada foto exatamente conforme a coluna **"Arquivo exato"** acima (tudo em minúsculas, sem espaços e com extensão `.jpg`).
2. **Otimize o tamanho** antes de subir (recomendado usar [TinyJPG](https://tinyjpg.com/) ou exportar em JPG qualidade `80%–85%`) para o site abrir rápido no 4G.
3. **Copie** cada arquivo para a respectiva subpasta dentro de `public/images/`.
4. **Atualize o navegador** (`Ctrl + Shift + R`): as fotos substituem automaticamente os placeholders `[FOTO: ...]`.
5. **Se quiser usar `.png` ou `.webp`:** basta alterar a extensão no atributo `src="..."` dentro do [`index.html`](index.html) ou converter a imagem para `.jpg`.
