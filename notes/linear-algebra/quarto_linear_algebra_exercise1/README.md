# 数学基礎理論演習１（Quarto追加用）

このフォルダは、既存のQuartoサイトの「線形代数」配下へ追加するためのページ一式です。

## 追加されるページ

- `linear-algebra/index.qmd`
- `linear-algebra/math-foundations-exercise-1.qmd`
- `linear-algebra/theory/vector-spaces.qmd`
- `linear-algebra/theory/subspaces-and-spans.qmd`
- `linear-algebra/theory/polynomial-spaces.qmd`
- `linear-algebra/theory/sums-and-direct-sums.qmd`

## zR1N noteへ追加する方法

1. `linear-algebra` フォルダを、既存サイトの `_quarto.yml` と同じ階層へコピーする。
2. `_quarto-sidebar-fragment.yml` の内容を、既存の `_quarto.yml` のサイドバーに追加する。
3. ローカルで確認する。

```powershell
quarto preview
```

4. 問題なければGitHubへPushする。

```powershell
git add .
git commit -m "Add mathematics foundations exercise 1"
git push
```

GitHub Actionsの自動公開設定が済んでいれば、Push後に公開サイトも自動更新されます。
