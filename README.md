# Math & Physics Notes

Quarto で数学・物理の勉強ログを localhost 表示するためのプロジェクトです。

## 使い方

1. Quarto CLI をインストールする
2. このフォルダを VS Code で開く
3. ターミナルで `quarto preview`
4. 表示された localhost URL をブラウザで開く

新しいノートは `notes/` の中に `.qmd` ファイルとして追加します。

## フォルダ構成

このサイトでは、読ませる記事と、記事から参照する理論ページを分けます。

```text
notes/
  <subject>/
    article.qmd

theory/
  <subject>/
    concept.qmd

subjects/
  <subject>.qmd

assets/
  subject-image.svg
```

- `notes/`: 演習解説・講義メモ・記事本体
- `theory/`: 定義、定理、背景知識などの参照ページ
- `subjects/`: 科目トップページ
- `assets/`: 科目バブルなどの画像
- `_site/`: Quarto が生成する表示用ファイル
- `.quarto/`: Quarto のキャッシュ

`_site/` と `.quarto/` は生成物なので、基本的には手で編集しません。

## 科目フォルダ

- 線型代数: `notes/linear-algebra/`
- 微分積分学: `notes/calculus/`
- 熱力学: `notes/thermodynamics/`
- 電磁気学: `notes/electromagnetism/`
- 常微分方程式: `notes/ordinary-differential-equations/`
- 量子力学: `notes/quantum-mechanics/`
- ドイツ語: `notes/german/`
- 韓国語: `notes/korean/`

## 理論フォルダ

- 線型代数: `theory/linear-algebra/`
- 微分積分学: `theory/calculus/`
- 熱力学: `theory/thermodynamics/`
- 電磁気学: `theory/electromagnetism/`
- 常微分方程式: `theory/ordinary-differential-equations/`
- 量子力学: `theory/quantum-mechanics/`
- ドイツ語: `theory/german/`
- 韓国語: `theory/korean/`
