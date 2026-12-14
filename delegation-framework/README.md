# Delegation Framework（権限委譲フレームワーク）

このフォルダは、マネージャーが部下に仕事を任せるときの「どこまで任せるか」を組織の共通言語にするための資料をまとめたものです。中心にある考え方は、目標の達成責任と、その目標を達成するための意思決定権をセットで設計し、上司と部下が事前に合意しておくことです。

委譲の度合いは、上司が考えて部下が実行する Level 1（Task Execution）、部下が考えて上司と相談して決める Level 2（Guided Ownership）、部下が考えて合意した範囲で自ら決めて実行する Level 3（Empowered Ownership）の3段階で表します。この段階は人ではなく目標・業務ごとに設定するので、同じ部下でもある業務は Level 3、別の業務は Level 1 ということがあって構いません。

資料は4つの観点で構成しています。Definition では3段階の定義と運用原則を、Signal では上司と部下の認識がずれているときに現れる兆候と、その読み解き方を扱います。Use-case では Job Description・目標設定・Delegation Alignment Check の役割分担を、Metrics では認識のずれの確認方法と、目標の難易度と達成度を分けて評価に反映する係数の考え方を説明しています。

なお、評価係数の数値は制度設計のための仮の値です。また、この仕組みは上司と部下のどちらかを評価するためのものではなく、両者の認識のずれを見つけて対話するきっかけとして使うことを前提にしています。

## フォルダ構成

```
delegation-framework/
├── README.md
├── chapters/
│   └── delegation-framework.md   … 本文（Definition / Signal / Use-case / Metrics）
├── appendix/
│   ├── references.md             … 拠り所となる理論・資料と、本文との対応
│   └── action-verbs.md           … JD で使う動詞の分類と定義
└── proposal/
    ├── delegation-framework.pptx  … 説明用スライド（8枚）
    └── delegation-framework.pdf
```

本文の正本は chapters/ の Markdown です。スライドを直すときは、先に Markdown を更新してから内容をそろえてください。
