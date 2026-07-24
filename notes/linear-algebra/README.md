# 数学基礎理論演習１（Quarto追加用）

このフォルダは、Quartoサイトの「線形代数」記事を置く場所です。

## 追加されるページ

- `notes/linear-algebra/index.qmd`
- `notes/linear-algebra/math-foundations-exercise-1.qmd`
- `theory/linear-algebra/vector-spaces.qmd`
- `theory/linear-algebra/subspaces-and-spans.qmd`
- `theory/linear-algebra/polynomial-spaces.qmd`
- `theory/linear-algebra/sums-and-direct-sums.qmd`

## zR1N noteへ追加する方法

1. 記事は `notes/linear-algebra/` に追加する。
2. 補助理論は `theory/linear-algebra/` に追加する。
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
