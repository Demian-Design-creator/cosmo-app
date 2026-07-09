# COSMO セットアップ手順（GitHub公開・同期・ホーム画面追加）

所要時間：約10分。必要なもの：GitHubアカウント（無料）のみ。

---

## STEP 1 — GitHubリポジトリを作って公開する（Mac・1回だけ）

1. https://github.com/new を開き、リポジトリを作成
   - Repository name: `cosmo-app`（任意）
   - **Public** を選択（GitHub Pagesの無料公開に必要。個人文書は`.gitignore`で除外済み・実データは含まれません）
   - 「Add a README」等はすべて**チェックしない**（ローカルに既にあるため）
2. ターミナルで（`YOUR_NAME`を自分のユーザー名に）:
   ```bash
   cd /Users/bilal/Desktop/COSMO/COSMO_app
   git remote add origin https://github.com/YOUR_NAME/cosmo-app.git
   git push -u origin main
   ```
   ※パスワードを聞かれたら、GitHubのパスワードではなく**Personal Access Token**を入力（STEP 3で作るものと同じでOK。その場合はトークンに`repo`権限も付ける）
3. GitHubのリポジトリページ → **Settings → Pages** → Branch: `main` / `(root)` → **Save**
4. 1〜2分後、`https://YOUR_NAME.github.io/cosmo-app/` でアプリが開けます

**以後のバージョンアップ**：`index.html`を編集 → `git add -A && git commit -m "変更内容" && git push` → 数分でPagesに反映。過去の状態には`git log`/`git checkout`でいつでも戻れます。

---

## STEP 2 — iPhone / Mac のホーム画面にアプリとして追加

### iPhone（Safari）
1. Safariで `https://YOUR_NAME.github.io/cosmo-app/` を開く
2. **共有ボタン（□↑）→「ホーム画面に追加」**
3. COSMOのアイコン（黒地に軌道ドット＋赤）がホーム画面に追加され、フルスクリーンの独立アプリとして起動します

### Mac（Safari or Chrome）
- Safari: URLを開いて **ファイル → Dockに追加**
- Chrome: URLを開いて アドレスバー右の **インストールアイコン**（またはメニュー→「COSMOをインストール」）

どちらもオフラインでも起動できます（Service Workerがアプリ本体をキャッシュ）。

---

## STEP 3 — CLOUD SYNC（iPhone⇄Macのデータ同期）を有効化

1. https://github.com/settings/tokens/new を開く（Tokens (classic)）
   - Note: `cosmo-sync`
   - Expiration: `No expiration`（または1年ごとに更新）
   - スコープ: **`gist` にだけチェック**
   - 「Generate token」→ 表示されたトークン（`ghp_…`）をコピー
2. **Macのアプリ**で STATUS → OVERVIEW → **CLOUD SYNC — GIST** パネル:
   - トークンを貼り付け → **設定保存**
   - **新規Gist作成（非公開）** → Gist IDが自動入力され、初回PUSHまで完了
   - 「保存のたび自動PUSH」にチェック（推奨）
3. **iPhoneのアプリ**で同じパネルに **同じトークンと同じGist ID** を入力 → 設定保存 → **PULL（復元）**
   - 以後、どちらの端末でも起動時に「クラウドに新しいデータがあります」と出たらPULLするだけ

### 同期の仕組みと安全性
- データは**非公開Gist**（`cosmo_state.json`）に保存。トークンを持つ本人だけが読み書き可能
- トークンは各端末のlocalStorageにのみ保存され、**同期データ・EXPORTファイルには含まれません**
- 競合対策：PULLは必ず確認ダイアログを挟み、正規化（壊れたデータの矯正）を通ります

---

## トラブルシューティング

| 症状 | 対処 |
|---|---|
| PUSHで「トークンが無効」 | トークンに`gist`スコープがあるか・期限切れでないか確認 |
| PULLで「Gistが見つかりません」 | Gist IDのコピーミス。Macの CLOUD SYNC パネルのIDを再確認 |
| Pagesが404 | Settings → Pages の Branch 設定を確認。反映に数分かかることあり |
| 古い画面のまま | PWAキャッシュ。ページを2回リロード（SWがネット優先なので通常は1回で更新） |
| データを端末間で二重編集した | 新しい方をPUSHした端末を正とし、他端末でPULL。事前にEXPORTでバックアップ推奨 |
