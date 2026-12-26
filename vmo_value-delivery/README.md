# README：VMOベンダーマネジメント資料

## 概要

このフォルダには、企業IT組織におけるVMO（Vendor Management Office）の定義・導入・役割・予算起点の働きかけをまとめた本編と、IT部門向け説明会の資料、独立した参照用の付録、台帳・定義などのデータ、参照した外部資料、そして年度ごとに第4章を当てはめるための段取りが含まれています。構成は concept-template に従っています。

VMOを日々運営するための文書（Runbook・Playbook・ベンダー選定の手引き・用語集・年間カレンダー・決定記録と、相談受付テンプレート・ベンダー選定の様式・実務様式）は、隣の `vmo_runbook` に分けて置いています。憲章・業務フロー定義などの規定も、これから `vmo_runbook` に整備します。本編の第3章は、それらの前提となる役割と実務の概要だけを扱います。

## フォルダ構成

```
vmo_value-delivery/
├── README.md                                  ← 本ファイル（全体の案内）
├── .gitignore
│
├── chapters/                                  ← 【本体】本編（1章1ファイル）
│   ├── 01_definition.md                          第1章：VMOの定義
│   ├── 02_introduction.md                        第2章：VMOの導入
│   ├── 03_roles.md                               第3章：VMOの役割
│   └── 04_budget-driven-activity.md              第4章：予算起点の働きかけ
│
├── proposal/                                  ← 【提案】IT部門向け説明会の資料
│   ├── vmo-briefing_v2.pptx / .pdf               説明会のスライド（本編21枚）
│   ├── vmo-briefing_concerns.pptx / .pdf         質疑で使う1枚（疑念と、VMOの想い）
│   └── vmo-briefing_script.md                    プレゼン用スクリプト
│
├── appendix/                                  ← 【補足】付録（独立したリファレンス文書）
│   ├── C_support-model-comparison.md             付録C：サポート運用体制モデルの比較（Follow-the-sun／24-365／通常営業）
│   ├── D_sow-sla.md                              付録D：SOWとSLA（運用保守委託の契約文書の構造）
│   └── E_data-protection.md                      付録E：データ保護・セキュリティの契約要件
│
├── images/                                    ← chapters/ から参照する図版
│   ├── 02_model-current.png                      第2章 図2-1：① 現状の推移
│   ├── 02_model-governance.png                   第2章 図2-2：② ガバナンス型の推移
│   └── 02_model-agent.png                        第2章 図2-3：③ エージェント型の推移
│
├── src/                                       ← 図版を生成するプログラム
│   └── three_models_chart.py                     図2-1〜2-3を式から生成（python3 src/three_models_chart.py）
│
├── data/                                      ← 台帳・定義などの構造データ
│   ├── contract-categories_definition.md         契約区分の定義（6区分と境界の判断。第4章 4.5の前提）
│   ├── opex_budget-sheet.xlsx                    来年度の予算台帳（第4章 4.4 ステップ1の元データ）
│   ├── vmo_purchasing-authority_check.xlsx       購買規程上の可否の確認表（結果は第1章 1.5.4へ反映）
│   └── sfia-9_skills-profile-radar.xlsx          SFIA 9 スキルプロファイル・レーダー（第2章 2.8.1）
│
├── sample/                                    ← サンプルデータ
│   └── vmo_population_FY2027_sample.xlsx         母集団ファイル（サンプル台帳で作成。第4章 4.4）
│
├── sources/                                   ← 参照した外部資料と根拠の一覧
│   ├── vmo-briefing_cost-curve_evidence.md       区分ごとのコスト曲線の裏付け（説明会資料の根拠一覧）
│   └── Vendor_Management_Playbook.pdf            参考資料
│
└── implementation/                            ← 年度ごとの適用
    └── fy2027_plan.md                            FY2027の段取りと未決事項（第4章の適用）
```

## 各文書の概要

### 本編（chapters/）

| 章 | 想定読者 | 内容 |
|---|---|---|
| [第1章 VMOの定義](chapters/01_definition.md) | IT組織の全メンバー | VMOとは何か（ベンダーマネジメントの定義と、連携型というVMOの形）。担う仕事と担わない仕事、ITのライフサイクルとの関わり（4フェーズ・12の相談の入口）、VMOが作り守る情報とベンダーのTier、他のIT機能・調達部門との役割分担、ステークホルダーへの提供価値、委託取引に関わる法令・規制と場面ごとの分担 |
| [第2章 VMOの導入](chapters/02_introduction.md) | CIO・IT管理職 | VMOをどう置き、育てるか。提供方法の選択（3モデルの比較とエージェント型を選ぶ理由）、目指す水準、人材（SFIA 9で測る能力、L1の成長段階）、立ち上げの進め方、導入後のモニタリング |
| [第3章 VMOの役割](chapters/03_roles.md) | VMO担当者、相談者 | 誰が何を担い、相談にどう応じるかの概要。4つの役割とVMO管理者、相談を受けるときの共通の型（5ステップと引き受ける範囲の合意）、基盤業務とTierごとの会議体。手順・様式・相談の入口ごとの対応例は `vmo_runbook` |
| [第4章 予算起点の働きかけ](chapters/04_budget-driven-activity.md) | VMO担当者、案件担当、調達部門 | 具体的に何をするか。来年度予算を起点にした働きかけ。依存度と実行シグナル（Green／Yellow／Red）、依存の型、4つの目標指標、アンケートと案件担当とのやり取りを含む6ステップ、契約区分ごとのシグナルと打ち手 |

本編全体を通じて、次の考え方をとります。

- 会社としては調達部門がベンダーマネジメントの中核を担い、GDSのVMOは各機能組織の実務を束ねて調達部門と連携する（連携型）
- VMOは決裁権も、通らなければならない関門としての強制力も持たない。判断の材料を返す「エージェント型」であり、案件の意思決定は依頼部門（GDSの案件担当・予算責任者）と調達部門にある
- 取適法・労働者派遣法・GxPなど法令上の義務を負い、発注・検収・委託先の評価を行う主体は依頼部門であり、VMOは契約条件の設計・点検と記録の維持で支援する

### 付録（appendix/）

各付録は本編を参照しない、独立したリファレンス文書として構成しています。

- **付録C**：サポート運用体制モデルの比較 ― Follow-the-sun／24-365／通常営業の3モデルの選定基準
- **付録D**：SOWとSLA ― 運用保守委託における契約文書の構造、SOW・SLAそれぞれの設計と点検チェックリスト
- **付録E**：データ保護・セキュリティの契約要件 ― クラウド/SaaSにおける責任分界、契約に定めるべき事項、点検チェックリスト

### 説明会資料・データ・年度ごとの適用

`proposal/` には、IT部門向け説明会のスライドとスクリプトを置いています。スライドは来期のお願い、VMOについて、区分ごとの考え方の三部構成で、質疑で使う1枚を別に用意しています。スライドには出典を載せず、区分ごとのコスト曲線の根拠は `sources/` の根拠一覧にまとめています。

`data/` には、第4章で使う契約区分の定義と来年度の予算台帳、第1章 1.5.4 のRACIを固めるための購買規程上の可否の確認表、第2章 2.8.1 の SFIA 9 レーダーを置いています。`sample/` の母集団ファイルは、サンプル台帳から第4章 4.4 の手順で作った見本です。FY2027 に第4章を当てはめるときの段取りと未決事項は、`implementation/fy2027_plan.md` にまとめています。

VMOが支援した案件で実際に使った資料は、隣の [`vmo-practice`](../vmo-practice/README.md) に案件ごとに分けて置いています。いまあるのは、採用管理システムの導入ベンダーの選定を支援したときの資料です。ほかの案件でも使える進め方は、`vmo_runbook` の [ベンダー選定の手引き](../vmo_runbook/chapters/06_vendor-selection-guide.md) にあります。次の案件で照会やRFIを作るときは、そこにある資料を書き換えるのではなく、`vmo_runbook` のひな形を使ってください。

## 正本と更新のルール

- 本文の正本は `chapters/` の Markdown。第2章の図版（`images/02_model-*.png`）は `src/three_models_chart.py` で生成したもので、式やパラメータを変えるときはスクリプトと第2章 2.11節を同時に更新し、スクリプトを実行して画像を作り直す
- `implementation/`、`sample/`、`data/` の予算台帳は年度ごとの作業用で、正本ではない。進め方を変えるときは第4章を先に更新する
- `data/` の確認表（購買規程上の可否、SFIA 9 レーダー）は本編の作業の道具で、結果は本編（第1章 1.5.4、第2章 2.8.1）に反映する
- 図版を生成するプログラムは、concept-template の標準にはない `src/` に置く（第2章の図版を式から再現するため）
- 説明会資料（`proposal/`）で考え方や進め方を変えたときは、第1章・第4章にも反映する
- `vmo_runbook` の運営文書は、本編を上位文書として参照する（憲章・業務フロー定義を作るまでの暫定）。担当ごとのRunbookは、業務に要る本編の定義・基準を §6 に転記している。本編の定義や役割を変えたときは、`vmo_runbook` の各Runbookの §6、Playbook、用語集にも反映する
- `vmo-practice` は案件ごとの記録で、正本ではない。案件から得た進め方や判断の目安は、`vmo_runbook` のベンダー選定の手引きと様式集に反映する
- HTML版は持たない

## 目的別の案内

### VMOに相談したい

| 相談したいこと | 相談先 | 関係する章 |
|---|---|---|
| 契約やベンダーの詳細、ベンダーの連絡先を知りたい | **基盤担当** | [1.4.1 VMOが維持する情報](chapters/01_definition.md#141-vmoが維持する情報)、[1.4.2 ベンダーのTier](chapters/01_definition.md#142-ベンダーのtier)、[3.3 基盤業務](chapters/03_roles.md#33-相談に応じるための基盤業務) |
| 個別の案件について相談したい | **受付担当（問い合わせ窓口）** | [1.3.2 4フェーズと12の相談の入口](chapters/01_definition.md#132-依頼部門から見たvmo4フェーズと12の相談の入口)、`vmo_runbook` の相談対応の手引き |
| 年次の計画やコスト削減の施策について知りたい | **VMO管理者** | [第4章 予算起点の働きかけ](chapters/04_budget-driven-activity.md)、[FY2027の段取り](implementation/fy2027_plan.md) |

### VMOの担当者として業務を進めたい

受付担当・基盤担当が日々の業務で使う文書は、隣の `vmo_runbook` にあります。Runbook と Playbook は担当ごとに分かれており、それぞれが自分の担当の文書だけを見て業務を進められるよう、本編の定義や基準のうち業務に要る部分は各Runbookに転記しています。本編の定義や基準を変えたときは、`vmo_runbook` の各Runbookの §6 も直してください。相談者に記入を依頼するテンプレートや、台帳・評価・チェックリスト・案件記録の様式も `vmo_runbook` の `template/` にあります。

相談を引き継いだL2がベンダーの選定を支援するときは、同じ `vmo_runbook` の [ベンダー選定の手引き](../vmo_runbook/chapters/06_vendor-selection-guide.md) を使います。

### 知りたいことから読む

| 知りたいこと | 読む箇所 |
|---|---|
| 自分の案件はVMOに相談できるか | [第1章 1.3.2 4フェーズと12の相談の入口](chapters/01_definition.md#132-依頼部門から見たvmo4フェーズと12の相談の入口)、`vmo_runbook` の相談対応の手引き |
| VMOはどこまでやり、何を自分たちが決めるのか | [第1章 1.2 担う仕事と、担わない仕事](chapters/01_definition.md#12-vmoが担う仕事と担わない仕事)、[第3章 3.2.2 引き受ける範囲の合意](chapters/03_roles.md#322-引き受ける範囲の合意) |
| 他のIT機能や調達部門とどう分担するのか | [第1章 1.5 他のIT機能との役割と責任](chapters/01_definition.md#15-他のit機能との役割と責任) |
| 法令上、誰が何をしなければならないか | [第1章 1.7 委託取引に関わる法令・規制](chapters/01_definition.md#17-委託取引に関わる法令規制) |
| なぜエージェント型を選ぶのか | [第2章 2.1〜2.6](chapters/02_introduction.md#21-私たちが選ぶ形) |
| VMOをどう立ち上げ、育てるか | [第2章 2.7〜2.10](chapters/02_introduction.md#27-目指す水準) |
| VMOの担当者は誰が何をするのか | [第3章 3.1 VMOの4つの役割](chapters/03_roles.md#31-vmoの4つの役割)、[3.3 基盤業務](chapters/03_roles.md#33-相談に応じるための基盤業務) |
| 相談を受けてから完了までの流れ | [第3章 3.2 相談を受けるときの共通の型](chapters/03_roles.md#32-相談を受けるときの共通の型) |
| ベンダーの選定をどう進めるか（照会、RFI、RFPを省けるかの判断） | `vmo_runbook` の [ベンダー選定の手引き](../vmo_runbook/chapters/06_vendor-selection-guide.md) |
| ベンダーごとの手のかけ方 | [第1章 1.4.2 ベンダーのTier](chapters/01_definition.md#142-ベンダーのtier) |
| 契約区分ごとに何をするか | [第4章 4.5〜4.8](chapters/04_budget-driven-activity.md#45-契約区分と打ち手の型) |
| 来年度の予算でコストを下げるには | [第4章 予算起点の働きかけ](chapters/04_budget-driven-activity.md) |
| 相談受付や契約の様式・チェックリスト | `vmo_runbook` の `template/`（相談受付テンプレート集、ベンダー選定の様式集、実務様式集） |
| SLA・サポート体制・データ保護の契約の論点 | [付録C](appendix/C_support-model-comparison.md)、[付録D](appendix/D_sow-sla.md)、[付録E](appendix/E_data-protection.md) |
