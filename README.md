# COSMO — 人生OSダッシュボード

音楽キャリア×認知最適化のRPG風ライフ管理アプリ。
**ビルド不要・`index.html` 1ファイル完結**（Vanilla JS + localStorage）。

> Implements: MCOS Life RPG OS Master v4

## 構成

| ファイル | 役割 |
|---|---|
| `index.html` | アプリ本体（HTML/CSS/JSすべて） |
| `DotGothic16.ttf` | 同梱フォント（SIL OFL・オフライン動作用） |
| `manifest.webmanifest` / `icons/` | PWA（ホーム画面アイコン） |
| `sw.js` | Service Worker（オフラインキャッシュ・https時のみ有効） |
| `SETUP.md` | GitHub Pages公開・Gist同期・ホーム画面追加の手順 |

## 主な機能

- **DAILY QUEST** — 7スキル平等の日課スタック（FULL/MVD/RECOVERYモード・週間リズム・睡眠赤色警報）
- **STATUS** — 15ステータス／Piano・Guitar・Bass・Illust・Compose(Logic Pro 12)・EAR・WARRIORの各Tierラダー／月次キャラクターシート
- **BOSS EVENTS** — 締切イベント（PREP/LIVE/RECOVERY/DONE）
- **ANALYSIS** — 分析曲リスト（構造化メモ・月2曲目安）
- **TASK SYSTEM** — EXP/レベル付きタスク管理（Boss準備タスク連携）
- **CLOUD SYNC** — 非公開GitHub Gistへstateを同期（iPhone⇄Mac）
- **DATA BACKUP** — JSONエクスポート/インポート

## データとプライバシー

- 実データ（ログ・進捗）は **localStorage と非公開Gist にのみ**保存され、リポジトリには含まれない
- 個人文書（ロードマップ等）は `.gitignore` で除外済み
- Gistアクセストークンは同期ペイロードに**含まれない**（別キーで端末ローカル保存）

## 設計原則（抜粋）

- `state` が唯一の真実。保存は `save()` のみ、読み込みは `normalizeState()` を必ず通す（後方互換）
- 自動昇格なし：Tier/Lvの昇格はすべて手動の「討伐宣言」
- 唯一のハードブロックは「新習慣は同時に1つ」。他はすべて警告のみ
