# sfia-incorporation — SFIAを物差しとしたジョブ設計・要員計画

IT組織（日本・北米・EMEA）に、SFIA 9を共通の物差しとして導入するためのコンセプト資料です。業務ロール（タスクの束）とSFIAロール（スキル×レベルの束）を区別し、グローバルで揃える範囲を「測り方」に限定したうえで、ジョブ設計とFTE要員計画を行う方法を扱います。個人のスキルアセスメントの運用設計と、JDをSFIAと照合するエージェント（jd2sfia-convert-agent）は扱いません。

## ディレクトリ

```
sfia-incorporation/
├── README.md
├── .gitignore
├── chapters/                                   ← 本文（正本）
│   ├── 01_two-roles.md                         用語の整理：2つの「ロール」と標準化の範囲
│   ├── 02_operating-model.md                   運用モデル：タスクから始めてスキルに落とす（BPのA案/B案/階層ジョブ）
│   └── 03_implementation.md                    実装の手順とツール
├── proposal/                                   ← 説明用スライド
│   ├── sfia-incorporation_terminology-map.pptx 用語マップ（日英併記・7枚）
│   └── sfia-incorporation_terminology-map.pdf  同PDF
├── appendix/
│   └── A_global-digital-job-directory.md       SFIA 9公式75ロールの英日併記カタログ（Ver 9.1）
├── template/
│   ├── global-digital-workforce-planner.xlsx   月次FTE要員計画（全75ロール）※FTE値はサンプル
│   └── sfia-9_skills-profile-radar.xlsx        公式プロファイルを1つ選び、スキルとレベル範囲をレーダー表示（Googleスプレッドシート用）
├── data/
│   └── global-digital-job-matrix.xlsx          キャリアラダー（75ロール×責任レベル）※自組織配置・FTEはサンプル
├── sample/
│   └── global-digital-job-matrix_rung-layer-sample_ld.xlsx  階段表サンプル（L&Dロールファミリー）
└── sources/                                    ← SFIA Foundationの公式資料と要約
    ├── sfia-9_current-standard_en_260521.xlsx  スキル・属性・責任レベル定義（英語・最新）
    ├── sfia-9_current-standard_ja_250112.xlsx  同（日本語）
    ├── sfia-9_illustrative-skills-profiles.pdf 公式75ロールプロファイル（2026年3月）
    ├── sfia-9_illustrative-skills-profiles.xlsx 同PDFの表をExcel化したもの
    ├── sfia-9_alternative-behavioural-factors.pdf 行動要素の別レイアウト
    ├── sfia-9_alternative-behavioural-factors.xlsx 同PDFの表をExcel化したもの
    └── sfia-9_licensing-conditions_ja.md       ライセンス条件の要約
```

## どれが正本か／どこから読むか

- 考え方の正本は `chapters/`。`proposal/` のスライドは第1・2章と第3章の手順を図解したもので、内容を変えるときは章を先に更新する。
- `.pptx` と `.pdf` は同じ内容。更新は `.pptx` で行い、PDFは書き出し直す。
- ロール・スキルの定義は `sources/` の公式資料が正本。`appendix/` `template/` `data/` はそれを加工したもの。
- 初めて読む人は `chapters/01` → `02` → `03` の順に。
