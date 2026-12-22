# Global Digital Job Directory (Ver 9.1 / SFIA 9 Official Profiles Edition)
## グローバル・デジタル職種ディレクトリ：SFIA 9 公式ロールプロファイル準拠 総合ジョブカタログ

本ディレクトリは、日本のローカルなIT/DX推進標準（DSS-PやITSS）の枠組みや制約を完全に排除し、多国籍企業やグローバル・テック企業が実際にタレントマネジメントやジョブ型雇用で採用している世界標準のデジタル・データ・テクノロジー職種を体系化したものです。

**Ver 9.1 の最大の変更点**は、第3章「ジョブ定義詳細カタログ」を、独自編集の38職種から、**SFIA Foundation が2026年3月に公開した公式文書「SFIA 9 – illustrative skills profiles」の全75ロールプロファイル（22ロールファミリー）へ全面的に差し替えた**ことです。これにより、各ロールのスキル構成は編集者の解釈ではなく、**SFIA 公式が160カ国以上の利用実態を横断的に分析して公表した generic mapping そのもの**となり、社内のジョブ設計・スキルアセスメント・キャリアラダー構築における参照根拠としての信頼性が大きく向上しています。

世界160カ国以上で採用されているITスキル標準 **SFIA (Skills Framework for the Information Age) Ver.9** の専門スキル・責任レベルに準拠しています。

---

## 1. ディレクトリの全体構造（22ロールファミリー、75ロール）

本ディレクトリは、SFIA 公式の **ロールファミリー（Role Family）** 区分をそのまま採用し、合計75のロールプロファイルを定義しています。旧版（Ver 9.0）の「6大ドメイン・38職種」との対応関係は第2章のマッピング表を参照してください。

```
├── 1. Agile Delivery Role Family (アジャイルデリバリー) [3ロール]
│   ├── 1.1 Agile change agents（アジャイル変革推進者）
│   ├── 1.2 Agile product management（アジャイル・プロダクトマネジメント）
│   └── 1.3 Delivery management practitioners（デリバリーマネジメント実務者）
├── 2. Application Platform Role Family (アプリケーション・プラットフォーム) [3ロール]
│   ├── 2.1 Application development practitioners（アプリケーション開発実務者）
│   ├── 2.2 Application platform management practitioners（アプリケーション・プラットフォーム管理実務者）
│   └── 2.3 Application support practitioners（アプリケーションサポート実務者）
├── 3. Architecture Role Family (アーキテクチャ) [6ロール]
│   ├── 3.1 Architecture practice management（アーキテクチャ・プラクティス管理）
│   ├── 3.2 Data architecture practitioners（データアーキテクチャ実務者）
│   ├── 3.3 Enterprise architecture practitioners（エンタープライズアーキテクチャ実務者）
│   ├── 3.4 Network architecture practitioners（ネットワークアーキテクチャ実務者）
│   ├── 3.5 Solution architecture practitioners（ソリューションアーキテクチャ実務者）
│   └── 3.6 Technical architecture practitioners（テクニカルアーキテクチャ実務者）
├── 4. Audio-Visual Roles (オーディオビジュアル) [3ロール]
│   ├── 4.1 AV Installation Engineer（AVインストールエンジニア）
│   ├── 4.2 AV Support Engineer（AVサポートエンジニア）
│   └── 4.3 AV Systems Designer（AVシステムデザイナー）
├── 5. Business Analysis Role Family (ビジネス分析) [2ロール]
│   ├── 5.1 Business analysis practice management（ビジネス分析プラクティス管理）
│   └── 5.2 Business analysis practitioners（ビジネス分析実務者）
├── 6. Change Management Role Family (チェンジマネジメント) [1ロール]
│   └── 6.1 Change management practitioners（チェンジマネジメント実務者）
├── 7. Computational Science Role Family (計算科学) [1ロール]
│   └── 7.1 Computational science practitioners（計算科学実務者）
├── 8. Data and Analytics Role Family (データ・アナリティクス) [7ロール]
│   ├── 8.1 Data analytics practitioners（データアナリティクス実務者）
│   ├── 8.2 Data engineering practitioners（データエンジニアリング実務者）
│   ├── 8.3 Data governance practitioners（データガバナンス実務者）
│   ├── 8.4 Data operations practitioners（データオペレーション実務者）
│   ├── 8.5 Data science practitioners（データサイエンス実務者）
│   ├── 8.6 Machine learning engineering practitioners（機械学習エンジニアリング実務者）
│   └── 8.7 Performance analysis practitioners（パフォーマンス分析実務者）
├── 9. DevOps Role Family (DevOps) [4ロール]
│   ├── 9.1 DevOps automation engineer（DevOps自動化エンジニア）
│   ├── 9.2 DevOps practice management（DevOpsプラクティス管理）
│   ├── 9.3 Platform engineer（プラットフォームエンジニア）
│   └── 9.4 Site reliability engineer (SRE)（サイトリライアビリティエンジニア）
├── 10. Digital Product Development, Sales and Marketing Role Family (デジタルプロダクト開発・セールス・マーケティング) [3ロール]
│   ├── 10.1 Bid management practitioners（入札・提案マネジメント実務者）
│   ├── 10.2 Digital marketing practitioners（デジタルマーケティング実務者）
│   └── 10.3 Sales and sales support practitioners（セールス・セールスサポート実務者）
├── 11. Experience Design Role Family (エクスペリエンスデザイン) [8ロール]
│   ├── 11.1 Accessibility practitioners（アクセシビリティ実務者）
│   ├── 11.2 Content design practitioners（コンテンツデザイン実務者）
│   ├── 11.3 Graphic design and visual communication practitioners（グラフィックデザイン・ビジュアルコミュニケーション実務者）
│   ├── 11.4 Interaction design practitioners（インタラクションデザイン実務者）
│   ├── 11.5 Service experience design practitioners（サービス体験デザイン実務者）
│   ├── 11.6 Technical writing practitioners（テクニカルライティング実務者）
│   ├── 11.7 User experience practitioners（ユーザーエクスペリエンス実務者）
│   └── 11.8 User research practitioners（ユーザーリサーチ実務者）
├── 12. Finance and Procurement (ファイナンス・調達) [2ロール]
│   ├── 12.1 Technology finance practitioners（テクノロジー・ファイナンス実務者）
│   └── 12.2 Technology procurement practitioners（テクノロジー調達実務者）
├── 13. Human Resource and Workforce Management Role Family (人事・要員マネジメント) [3ロール]
│   ├── 13.1 Organisation design practitioners（組織デザイン実務者）
│   ├── 13.2 Resource management practitioners（リソースマネジメント実務者）
│   └── 13.3 Workforce planning practitioners（要員計画実務者）
├── 14. Information and Cyber Security Role Family (情報・サイバーセキュリティ) [7ロール]
│   ├── 14.1 Incident management practitioners（インシデントマネジメント実務者）
│   ├── 14.2 Penetration testing practitioners（ペネトレーションテスト実務者）
│   ├── 14.3 Security architecture practitioners（セキュリティアーキテクチャ実務者）
│   ├── 14.4 Security leadership, strategy and management（セキュリティ・リーダーシップ／戦略／マネジメント）
│   ├── 14.5 Security operations（セキュリティオペレーション）
│   ├── 14.6 Security risk management, audit and compliance（セキュリティリスク管理・監査・コンプライアンス）
│   └── 14.7 Vulnerability analysis practitioners（脆弱性分析実務者）
├── 15. Learning & Development Role Family (学習・人材開発) [2ロール]
│   ├── 15.1 Learning & development (L&D) practitioners（学習・人材開発実務者）
│   └── 15.2 Teaching practitioners（教育実務者）
├── 16. Product Management Role Family (プロダクトマネジメント) [2ロール]
│   ├── 16.1 Product management practitioners（プロダクトマネジメント実務者）
│   └── 16.2 Service ownership practitioners（サービスオーナーシップ実務者）
├── 17. Project Delivery Role Family (プロジェクトデリバリー) [2ロール]
│   ├── 17.1 Project delivery practice management（プロジェクトデリバリー・プラクティス管理）
│   └── 17.2 Project delivery practitioners（プロジェクトデリバリー実務者）
├── 18. Service Management Role Family (サービスマネジメント) [5ロール]
│   ├── 18.1 IT Service designer（ITサービスデザイナー）
│   ├── 18.2 Service desk practitioners（サービスデスク実務者）
│   ├── 18.3 Service introduction practitioners（サービス導入実務者）
│   ├── 18.4 Service management architecture practitioners（サービスマネジメント・アーキテクチャ実務者）
│   └── 18.5 Service operations practitioners（サービスオペレーション実務者）
├── 19. Software Engineering Role Family (ソフトウェアエンジニアリング) [2ロール]
│   ├── 19.1 Software engineering practice management（ソフトウェアエンジニアリング・プラクティス管理）
│   └── 19.2 Software engineering practitioners（ソフトウェアエンジニアリング実務者）
├── 20. Technology Executive Role Family (テクノロジーエグゼクティブ) [4ロール]
│   ├── 20.1 Chief Data Officer（最高データ責任者）
│   ├── 20.2 Chief Information Officer（最高情報責任者）
│   ├── 20.3 Chief Information Security Officer（最高情報セキュリティ責任者）
│   └── 20.4 Chief Technology Officer（最高技術責任者）
├── 21. Technology Infrastructure Platform Role Family (テクノロジーインフラ・プラットフォーム) [3ロール]
│   ├── 21.1 Infrastructure engineers（インフラエンジニア）
│   ├── 21.2 Infrastructure operations practitioners（インフラ運用実務者）
│   └── 21.3 Infrastructure platform management practitioners（インフラ・プラットフォーム管理実務者）
└── 22. Testing Role Family (テスティング) [2ロール]
    ├── 22.1 Testing practice management（テスティング・プラクティス管理）
    └── 22.2 Testing practitioners（テスティング実務者）
```

### 📌 旧版（Ver 9.0）6大ドメインとの対応

| 旧版 6大ドメイン | 対応する公式ロールファミリー |
| :--- | :--- |
| 1. Strategy, Architecture & Governance | 3. Architecture／6. Change Management／12. Finance and Procurement／20. Technology Executive |
| 2. Product Management & Design | 1. Agile Delivery／11. Experience Design／16. Product Management／10. Digital Product Development, Sales and Marketing |
| 3. Software Engineering & DevOps | 2. Application Platform／9. DevOps／19. Software Engineering／22. Testing |
| 4. Data Science, AI & Engineering | 8. Data and Analytics／7. Computational Science |
| 5. Cybersecurity & Trust | 14. Information and Cyber Security |
| 6. Agile Delivery, IT Operations & Support | 17. Project Delivery／18. Service Management／21. Technology Infrastructure Platform／4. Audio-Visual／5. Business Analysis／13. Human Resource and Workforce Management／15. Learning & Development |

---

## 2. DX推進スキル標準（DSS-P）6類型との簡易マッピング対応表

日本の多くの企業が人事評価制度やスキル診断のベースとして採用している **「DX推進スキル標準（DSS-P）」における6つの人材類型** と、本カタログの **SFIA 9 公式75ロール** の簡易的なマッピング（対応関係）です。

実務上、これらは **iCD（iコンピテンシ ディクショナリ）の具体的な実務タスク（業務）を介して厳密にマッピングされるべきもの** ですが、ここでは組織設計やキャリアパス構築の検討初期に役立つ「鳥瞰的なマッピング」として整理しています。

### 📊 マッピング一覧表

| DSS-P 6類型 | マッピングされる SFIA 9 公式ロール | 主なマッピングの理由と役割の包含関係 |
| :--- | :--- | :--- |
| **1. ビジネスアーキテクト**<br>(Business Architect) | - 3.3 Enterprise architecture practitioners<br>- 5.1 Business analysis practice management<br>- 5.2 Business analysis practitioners<br>- 6.1 Change management practitioners<br>- 1.2 Agile product management<br>- 16.1 Product management practitioners<br>- 11.5 Service experience design practitioners<br>- 20.2 Chief Information Officer<br>- 20.4 Chief Technology Officer | ビジネスモデルや業務プロセスを設計し、戦略を行動に移す役割。全社戦略とテクノロジーを接続するエンタープライズアーキテクト、業務課題を構造化するビジネスアナリスト、変革を実装するチェンジマネジャー、プロダクトの方向性を握るプロダクトマネジメント職、および経営最高層がこの領域に該当します。 |
| **2. デザイナー**<br>(Designer) | - 11.1 Accessibility practitioners<br>- 11.2 Content design practitioners<br>- 11.3 Graphic design and visual communication practitioners<br>- 11.4 Interaction design practitioners<br>- 11.5 Service experience design practitioners<br>- 11.6 Technical writing practitioners<br>- 11.7 User experience practitioners<br>- 11.8 User research practitioners | 顧客・ユーザー視点を総合的に捉え、製品やサービス、コミュニケーションのあり方をデザインする役割。SFIA 9 公式では Experience Design ロールファミリーとして8ロールに細分化され、アクセシビリティ、コンテンツ設計、インタラクション設計、サービス体験設計、ユーザーリサーチが独立した専門領域として定義されています。 |
| **3. データサイエンティスト**<br>(Data Scientist) | - 8.5 Data science practitioners<br>- 8.6 Machine learning engineering practitioners<br>- 8.1 Data analytics practitioners<br>- 8.7 Performance analysis practitioners<br>- 7.1 Computational science practitioners<br>- 20.1 Chief Data Officer | データを収集・解析し、AIシステムなどの仕組みの設計・実装・運用を担う役割。高度な予測モデルを構築するデータサイエンティストやアナリストに加え、それらを本番システムへ落とし込む機械学習エンジニアリング（MLOps）、および科学計算領域がこの範疇に入ります。 |
| **4. データマネジメント**<br>(Data Management) | - 8.2 Data engineering practitioners<br>- 8.3 Data governance practitioners<br>- 8.4 Data operations practitioners<br>- 3.2 Data architecture practitioners<br>- 20.1 Chief Data Officer | データの安全性・信頼性を確保し、継続的な流通の仕組みを設計・実装・運用する役割。大規模データパイプライン（ETL）を設計するデータエンジニア、データ資産の統治ルールを定めるデータガバナンス、本番データ基盤を維持するデータオペレーション、およびデータアーキテクトが合致します。 |
| **5. ソフトウェアエンジニア**<br>(Software Engineer) | - 2.1 Application development practitioners<br>- 2.2 Application platform management practitioners<br>- 2.3 Application support practitioners<br>- 3.4 Network architecture practitioners<br>- 3.5 Solution architecture practitioners<br>- 3.6 Technical architecture practitioners<br>- 9.1 DevOps automation engineer<br>- 9.2 DevOps practice management<br>- 9.3 Platform engineer<br>- 9.4 Site reliability engineer (SRE)<br>- 19.1 Software engineering practice management<br>- 19.2 Software engineering practitioners<br>- 22.1 Testing practice management<br>- 22.2 Testing practitioners<br>- 21.1 Infrastructure engineers<br>- 21.2 Infrastructure operations practitioners<br>- 21.3 Infrastructure platform management practitioners<br>- 1.1 Agile change agents<br>- 1.3 Delivery management practitioners<br>- 17.1 Project delivery practice management<br>- 17.2 Project delivery practitioners | システムやソフトウェアの設計・実装・運用を担う役割。個別の課題に対するシステム設計を担うソリューション／テクニカルアーキテクトから、実装を担当するソフトウェアエンジニア、デリバリーを自動化・高信頼化する DevOps／プラットフォームエンジニア／SRE、品質を保証するテスティング、インフラ運用、さらにアジャイル開発とプロジェクトデリバリーを主導する役割が該当します。 |
| **6. サイバーセキュリティ**<br>(Cybersecurity) | - 14.1 Incident management practitioners<br>- 14.2 Penetration testing practitioners<br>- 14.3 Security architecture practitioners<br>- 14.4 Security leadership, strategy and management<br>- 14.5 Security operations<br>- 14.6 Security risk management, audit and compliance<br>- 14.7 Vulnerability analysis practitioners<br>- 20.3 Chief Information Security Officer | デジタル環境におけるサイバーセキュリティリスクの影響を抑制する対策を担う役割。セキュリティ戦略と統治を司るリーダーシップ層およびCISO、防御アーキテクチャを設計するセキュリティアーキテクト、常時監視と攻撃対応を担うセキュリティオペレーション／インシデントマネジメント、攻撃者視点で検証するペネトレーションテスト／脆弱性分析、監査・コンプライアンスが該当します。 |

### ※ DSS-P 6類型に直接対応しない公式ロールファミリー

以下のロールファミリーは、DSS-P の6類型には明示的な対応先を持ちませんが、デジタル組織を成立させるうえで不可欠な基盤機能・共通機能です。SFIA 9 公式が独立したロールファミリーとして定義していることは、ジョブ型組織設計において **これらを「その他」に埋没させず、明確な職務として可視化すべき** ことを示唆しています。

*   **18. Service Management（サービスマネジメント）** — ITサービスデザイナー、サービスデスク、サービス導入、サービスオペレーション等。旧版の「6.3 IT Support」に相当しますが、公式では5ロールに細分化されています。
*   **13. Human Resource and Workforce Management（人事・要員マネジメント）** — 組織デザイン、リソースマネジメント、要員計画。スキルベース組織を運用する上での中核機能です。
*   **15. Learning & Development（学習・人材開発）** — L&D実務者、教育実務者。継続的な人材育成を担います。
*   **12. Finance and Procurement（ファイナンス・調達）** — テクノロジーファイナンス（FinOps含む）、テクノロジー調達。
*   **10. Digital Product Development, Sales and Marketing** — 入札・提案マネジメント、デジタルマーケティング、セールス。
*   **4. Audio-Visual Roles（AV）** — SFIA 9 で新たに独立したロールファミリーとして追加された領域です。

---

## 3. ジョブ定義詳細カタログ（SFIA 9 公式 Illustrative Skills Profiles 準拠・全75ロール）

本章は、SFIA Foundation が 2026年3月に公開した公式文書 **"SFIA 9 – illustrative skills profiles"（A selection of more than 70 illustrative SFIA skills profiles）** に収録された全75ロールプロファイルを、公式のロールファミリー区分に従って収録したものです。

### 読み方（公式の前提条件）

*   **SFIA はジョブ・ロール・組織構造・キャリアパスを規定しません。** SFIA が定義するのは「ロールが必要とするスキル」です。本カタログは自組織のスキルプロファイルを作成するための **出発点（quick-start）** であり、そのまま使うことは公式に非推奨とされています。必ず自組織の文脈に合わせてテーラリングしてください。

*   **「優先的に確認すべきSFIAスキル」** は、多くの組織においてこの種のロールに頻出するスキルです。必須要件でも最低要件でも網羅リストでもありません。

*   **「追加で検討すべきSFIAスキル」** は、組織の文脈・ロールのスコープ・シニオリティ・専門性に応じて関連しうるスキルです。**「オプション」でも「価値が二次的」でもなく**、ロールによっては中核スキルになります。

*   **レベル表記について**: 公式プロファイルは **ロールごとの責任レベルを推奨していません**。各スキルに併記された数値は、そのスキルに **設定可能なレベルの範囲** です。自組織のロールの責任レベルは、SFIA の7段階責任レベル（第4章参照）を参照して各組織が決定します。

*   **スキル数の目安**: 1ロールあたり **5〜7スキル** が実用的な目安とされています（多くのロールはそれ以下で足ります）。

*   **ビジネススキル／行動特性**: 全ロール共通で、SFIA は専門スキルを補完する職場スキル・行動要因（コラボレーション、コミュニケーション、創造性、意思決定、デジタルマインドセット、リーダーシップ、学習と成長、計画、問題解決、適応力、改善マインドセット、セキュリティ・プライバシー・倫理）を定義しています。ロールの性質と組織の文脈に応じて専門スキルと組み合わせてください。

*   **職務名（Example Job Titles）は例示です。** 職務名は業界・企業・国によって大きく異なり、シニオリティを示す接頭辞（Lead / Senior / Junior / Principal / Head of / Director of 等）も組織ごとに異なります。

*   スキル名の日本語表記は **SFIA 9 公式日本語版（sfia-9_current-standard_ja）** の訳語に統一しています。

---

### ロールファミリー 1: Agile Delivery Role Family（アジャイルデリバリー）[3ロール]

#### 1.1 Agile change agents（アジャイル変革推進者）

*   **役割概要**: アジャイルな働き方（プラクティス）の開発、導入、支援、指導、育成、改善に責任を持つロール。
*   **Role description (原文)**: Roles responsible for developing, implementing, supporting, guiding, nurturing and improving agile working practices.
*   **代表的な職務名 (Example Job Titles)**: Scrum Master, Agile Coach
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   ビジネス状況分析 / Business situation analysis (BUSA) — レベル 2〜6
    *   組織計画と実装 / Organisation design and implementation (ORDI) — レベル 3〜7
    *   組織調整 / Organisational facilitation (OFCL) — レベル 4〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   イノベーション・マネジメント / Innovation management (INOV) — レベル 5〜7
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
    *   従業員経験 / Employee experience (EEXP) — レベル 4〜6
    *   測定 / Measurement (MEAS) — レベル 2〜6
    *   学習の提供 / Learning delivery (ETDL) — レベル 2〜5
    *   コンサルタント業務 / Consultancy (CNSL) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   知識管理 / Knowledge management (KNOW) — レベル 2〜7
    *   組織変更管理 / Organisational change management (CIPM) — レベル 2〜6
    *   組織変革支援 / Organisational change enablement (OCEN) — レベル 4〜6
*   **SFIAスキルコード（優先／組合せ）**: BUSA, ORDI, OFCL, RLMT, INOV, OCDV, EEXP, MEAS, ETDL, CNSL
*   **SFIAスキルコード（追加検討）**: METL, KNOW, CIPM, OCEN

#### 1.2 Agile product management（アジャイル・プロダクトマネジメント）

*   **役割概要**: 適応的な計画と反復型開発を用いて、プロダクトの成果を定義・優先順位付けし、提供することに責任を持つロール。プロダクトバックログの管理、ユーザーニーズの要求への翻訳、開発チームと協働した価値の漸進的な提供を含む。ステークホルダーの優先順位の調整、プロダクト性能の追跡、データとフィードバックに基づく方向性の見直しを担う。
*   **Role description (原文)**: Roles responsible for defining, prioritising and delivering product outcomes using adaptive planning and iterative development. Includes managing product backlogs, translating user needs into requirements, and working with development teams to deliver value incrementally. Involves balancing stakeholder priorities, tracking product performance and refining direction based on data and feedback.
*   **代表的な職務名 (Example Job Titles)**: Product Manager, Product Owner, Release Train Engineer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   製品管理 / Product management (PROD) — レベル 2〜6
    *   デリバリー管理 / Delivery management (DEMG) — レベル 3〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   ビジネス状況分析 / Business situation analysis (BUSA) — レベル 2〜6
    *   実現可能性アセスメント / Feasibility assessment (FEAS) — レベル 2〜6
    *   カスタマーエクスペリエンス / Customer experience (CEXP) — レベル 2〜6
    *   測定 / Measurement (MEAS) — レベル 2〜6
    *   ビジネスプロセスの改善 / Business process improvement (BPRE) — レベル 2〜7
    *   イノベーション・マネジメント / Innovation management (INOV) — レベル 5〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   ユーザー調査 / User research (URCH) — レベル 2〜6
    *   デプロイ / Deployment (DEPL) — レベル 2〜6
    *   リスク管理 / Risk management (BURM) — レベル 2〜7
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   情報システムの調整 / Information systems coordination (ISCO) — レベル 6〜7
    *   ソリューションアーキテクチャ / Solution architecture (ARCH) — レベル 4〜6
    *   リリース管理 / Release management (RELM) — レベル 2〜6
    *   マーケットリサーチ / Market research (MRCH) — レベル 3〜6
    *   販売 / Selling (SALE) — レベル 3〜6
*   **SFIAスキルコード（優先／組合せ）**: PROD, DEMG, RLMT, REQM, BUSA, FEAS, CEXP, MEAS, BPRE, INOV
*   **SFIAスキルコード（追加検討）**: URCH, DEPL, BURM, DEMM, ISCO, ARCH, RELM, MRCH, SALE

#### 1.3 Delivery management practitioners（デリバリーマネジメント実務者）

*   **役割概要**: デジタル・テクノロジー業務の日々のデリバリーを主導し、ブロッカーを除去し、チームの健全性を確保し、アジャイルセレモニーをファシリテートして、デリバリーチームを通じた価値の継続的な流れを実現することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for leading the day-to-day delivery of digital and technology work, removing blockers, ensuring team health, facilitating agile ceremonies, and enabling continuous flow of value through delivery teams.
*   **代表的な職務名 (Example Job Titles)**: Delivery Manager, Senior Delivery Manager, Head of Delivery, Agile Delivery Manager, Programme Delivery Manager, Associate Delivery Manager, Head of Agile Delivery
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   デリバリー管理 / Delivery management (DEMG) — レベル 3〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   組織調整 / Organisational facilitation (OFCL) — レベル 4〜6
    *   ポートフォリオ、プログラムとプロジェクトのサポート / Portfolio, programme and project support (PROF) — レベル 2〜6
    *   財務管理 / Financial management (FMIT) — レベル 4〜6
    *   組織変更管理 / Organisational change management (CIPM) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   リリース管理 / Release management (RELM) — レベル 2〜6
    *   測定 / Measurement (MEAS) — レベル 2〜6
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
*   **SFIAスキルコード（優先／組合せ）**: DEMG, RLMT, OFCL, PROF, FMIT, CIPM
*   **SFIAスキルコード（追加検討）**: DEMM, SUPP, METL, RELM, MEAS, OCDV

---

### ロールファミリー 2: Application Platform Role Family（アプリケーション・プラットフォーム）[3ロール]

#### 2.1 Application development practitioners（アプリケーション開発実務者）

*   **役割概要**: 組織のケイパビリティを支える、信頼性・柔軟性・拡張性・安全性の高いソフトウェアアプリケーションの開発に責任を持つロール。
*   **Role description (原文)**: Roles responsible for developing reliable, flexible, scalable and secure software applications to support organisational capabilities.
*   **代表的な職務名 (Example Job Titles)**: Web Developer, Front End developer, Full Stack Engineer, Back End Developer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   プログラミング/ソフトウェア開発 / Programming/software development (PROG) — レベル 2〜6
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   リリース管理 / Release management (RELM) — レベル 2〜6
    *   デプロイ / Deployment (DEPL) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
    *   システム統合と構築 / Systems integration and build (SINT) — レベル 2〜6
    *   アプリケーションサポート / Application support (ASUP) — レベル 2〜5
*   **SFIAスキルコード（優先／組合せ）**: PROG, TEST, REQM, RELM, DEPL
*   **SFIAスキルコード（追加検討）**: NFTS, SINT, ASUP

#### 2.2 Application platform management practitioners（アプリケーション・プラットフォーム管理実務者）

*   **役割概要**: ビジネスケイパビリティを支え、再利用・保守・更新が容易な、信頼性と安全性の高いソフトウェアアプリケーションの提供を管理し、現在および将来の組織ニーズに応えることに責任を持つロール。
*   **Role description (原文)**: Roles responsible for managing the provision of reliable secure software applications which support business capabilities and are easily re-used, maintained and updated to meet current and future organisational needs.
*   **代表的な職務名 (Example Job Titles)**: Platform Owner, Application Owner, Platform Manager, Head of Platform Engineering
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   アプリケーションサポート / Application support (ASUP) — レベル 2〜5
    *   リリース管理 / Release management (RELM) — レベル 2〜6
    *   デプロイ / Deployment (DEPL) — レベル 2〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
    *   システム開発管理 / Systems development management (DLMG) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   サービスレベル管理 / Service level management (SLMO) — レベル 2〜7
    *   システムおよびソフトウェアライフサイクルエンジニアリング / Systems and software lifecycle engineering (SLEN) — レベル 3〜7
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   最先端技術モニタリング / Emerging technology monitoring (EMRG) — レベル 4〜6
    *   構成管理 / Configuration management (CFMG) — レベル 2〜6
    *   契約管理 / Contract management (ITCM) — レベル 2〜7
*   **SFIAスキルコード（優先／組合せ）**: ASUP, RELM, DEPL, RLMT, SUPP, DLMG
*   **SFIAスキルコード（追加検討）**: DEMM, SLMO, SLEN, METL, EMRG, CFMG, ITCM

#### 2.3 Application support practitioners（アプリケーションサポート実務者）

*   **役割概要**: 組織のケイパビリティを支えるソフトウェアアプリケーションの運用サポートに責任を持つロール。
*   **Role description (原文)**: Roles responsible for operational support of software applications to support organisational capabilities.
*   **代表的な職務名 (Example Job Titles)**: Application Support Analyst, IT Analyst, Application Maintenance Analyst
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   アプリケーションサポート / Application support (ASUP) — レベル 2〜5
    *   問題管理 / Problem management (PBMG) — レベル 2〜5
    *   インシデント管理 / Incident management (USUP) — レベル 1〜6
    *   変更コントロール / Change control (CHMG) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   構成管理 / Configuration management (CFMG) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: ASUP, PBMG, USUP, CHMG
*   **SFIAスキルコード（追加検討）**: RLMT, CFMG

---

### ロールファミリー 3: Architecture Role Family（アーキテクチャ）[6ロール]

#### 3.1 Architecture practice management（アーキテクチャ・プラクティス管理）

*   **役割概要**: アーキテクトおよびアーキテクチャ能力の統率、管理、育成、配置に責任を持つロール。
*   **Role description (原文)**: Roles responsible for leading, managing, developing and deploying architects and architecture capabilities.
*   **代表的な職務名 (Example Job Titles)**: Architecture Practice Leader, Head of Enterprise Architecture, Head of Solutions Architecture, Chief Architect
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   パフォーマンス管理 / Performance management (PEMT) — レベル 4〜6
    *   従業員経験 / Employee experience (EEXP) — レベル 4〜6
    *   リソーシング / Resourcing (RESC) — レベル 2〜6
    *   専門性開発 / Professional development (PDSV) — レベル 4〜6
    *   知識管理 / Knowledge management (KNOW) — レベル 2〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
    *   コンピテンシ評価 / Competency assessment (LEDA) — レベル 2〜6
    *   学習設計と能力開発 / Learning design and development (TMCR) — レベル 2〜5
    *   品質管理 / Quality management (QUMG) — レベル 2〜7
*   **SFIAスキルコード（優先／組合せ）**: PEMT, EEXP, RESC, PDSV, KNOW, RLMT, OCDV
*   **SFIAスキルコード（追加検討）**: DEMM, SUPP, LEDA, TMCR, QUMG

#### 3.2 Data architecture practitioners（データアーキテクチャ実務者）

*   **役割概要**: 論理・物理データモデル、データフロー、メタデータフレームワーク、データ統合パターンを含む、組織のデータアーキテクチャの設計、統治、進化に責任を持つロール。
*   **Role description (原文)**: Roles responsible for designing, governing, and evolving the data architecture of an organisation, including logical and physical data models, data flows, metadata frameworks, and data integration patterns.
*   **代表的な職務名 (Example Job Titles)**: Data Architect, Senior Data Architect, Chief Data Architect, Lead Data Architect, Enterprise Data Architect, Information Architect, Data Integration Architect, Data Modeller, Master Data Architect
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   データ管理 / Data management (DATM) — レベル 2〜6
    *   エンタープライズとビジネスのアーキテクチャー / Enterprise and business architecture (STPL) — レベル 5〜7
    *   データモデリングと設計 / Data modelling and design (DTAN) — レベル 2〜5
    *   データベース設計 / Database design (DBDS) — レベル 2〜5
    *   ソリューションアーキテクチャ / Solution architecture (ARCH) — レベル 4〜6
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   戦略企画 / Strategic planning (ITSP) — レベル 4〜7
    *   最先端技術モニタリング / Emerging technology monitoring (EMRG) — レベル 4〜6
    *   ビジネス状況分析 / Business situation analysis (BUSA) — レベル 2〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   専門家の助言 / Specialist advice (TECH) — レベル 4〜6
    *   情報セキュリティ / Information security (SCTY) — レベル 2〜7
    *   コンサルタント業務 / Consultancy (CNSL) — レベル 4〜7
*   **SFIAスキルコード（優先／組合せ）**: DATM, STPL, DTAN, DBDS, ARCH, REQM, RLMT
*   **SFIAスキルコード（追加検討）**: ITSP, EMRG, BUSA, METL, TECH, SCTY, CNSL

#### 3.3 Enterprise architecture practitioners（エンタープライズアーキテクチャ実務者）

*   **役割概要**: エンタープライズアーキテクチャとロードマップの策定、維持、伝達、統治を行い、全社戦略、ビジネス目標、テクノロジー戦略・計画との整合を確保することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for developing, maintaining, communicating and governing Enterprise Architectures and roadmaps, ensuring alignment with corporate strategies, business goals and technology strategies and plans.
*   **代表的な職務名 (Example Job Titles)**: Enterprise Architect, Lead Enterprise Architect, Chief Enterprise Architect, Data Architect, Infrastructure Architect, Innovation Architect, Business Architect, Strategy Architect, Security architect, Cloud architect
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   エンタープライズとビジネスのアーキテクチャー / Enterprise and business architecture (STPL) — レベル 5〜7
    *   ビジネス状況分析 / Business situation analysis (BUSA) — レベル 2〜6
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   戦略企画 / Strategic planning (ITSP) — レベル 4〜7
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   データ管理 / Data management (DATM) — レベル 2〜6
    *   ビジネスプロセスの改善 / Business process improvement (BPRE) — レベル 2〜7
    *   データモデリングと設計 / Data modelling and design (DTAN) — レベル 2〜5
    *   インフラストラクチャー設計 / Infrastructure design (IFDN) — レベル 2〜6
    *   ネットワーク設計 / Network design (NTDS) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   情報システムの調整 / Information systems coordination (ISCO) — レベル 6〜7
    *   情報セキュリティ / Information security (SCTY) — レベル 2〜7
    *   実現可能性アセスメント / Feasibility assessment (FEAS) — レベル 2〜6
    *   最先端技術モニタリング / Emerging technology monitoring (EMRG) — レベル 4〜6
    *   イノベーション・マネジメント / Innovation management (INOV) — レベル 5〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
    *   コンサルタント業務 / Consultancy (CNSL) — レベル 4〜7
    *   ビジネスモデリング / Business modelling (BSMO) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: STPL, BUSA, REQM, ITSP, METL, DATM, BPRE, DTAN, IFDN, NTDS
*   **SFIAスキルコード（追加検討）**: DEMM, ISCO, SCTY, FEAS, EMRG, INOV, RLMT, OCDV, CNSL, BSMO

#### 3.4 Network architecture practitioners（ネットワークアーキテクチャ実務者）

*   **役割概要**: LAN、WAN、クラウドネットワーキング、セキュリティトポロジーを含むネットワークインフラアーキテクチャの設計、仕様化、統治を行い、耐障害性、性能、テクノロジー戦略との整合を確保することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for designing, specifying, and governing network infrastructure architectures including LAN, WAN, cloud networking, and security topology, ensuring resilience, performance, and alignment with technology strategy.
*   **代表的な職務名 (Example Job Titles)**: Network Architect, Senior Network Architect, Lead Network Architect, Cloud Network Architect, Infrastructure Architect (Networks), WAN Architect, Network Design Engineer, Telecommunications Architect
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   ネットワーク設計 / Network design (NTDS) — レベル 2〜6
    *   インフラストラクチャー設計 / Infrastructure design (IFDN) — レベル 2〜6
    *   システム設計 / Systems design (DESN) — レベル 2〜6
    *   最先端技術モニタリング / Emerging technology monitoring (EMRG) — レベル 4〜6
    *   専門家の助言 / Specialist advice (TECH) — レベル 4〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   ネットワークサポート / Network support (NTAS) — レベル 1〜5
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
    *   システム統合と構築 / Systems integration and build (SINT) — レベル 2〜6
    *   問題管理 / Problem management (PBMG) — レベル 2〜5
    *   情報セキュリティ / Information security (SCTY) — レベル 2〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
*   **SFIAスキルコード（優先／組合せ）**: NTDS, IFDN, DESN, EMRG, TECH
*   **SFIAスキルコード（追加検討）**: NTAS, NFTS, TEST, SINT, PBMG, SCTY, RLMT

#### 3.5 Solution architecture practitioners（ソリューションアーキテクチャ実務者）

*   **役割概要**: 特定のプロジェクト／プログラム／プロダクト要件に対応するエンドツーエンドの技術ソリューションを開発・維持してその整合性を確保し、テクノロジー戦略、アーキテクチャ、エンジニアリング標準との整合を担保することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for developing, maintaining and ensuring the integrity of end to end technology solutions to address specific project / programme / product requirements and align to technology strategies, architectures and engineering standards.
*   **代表的な職務名 (Example Job Titles)**: Solutions Architect, Cloud Solutions Architect, Solutions Designer, Cloud Solutions Designer, Cloud Services Architect, Lead Solutions Architect, Product Architect, Domain Architect
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   ソリューションアーキテクチャ / Solution architecture (ARCH) — レベル 4〜6
    *   システム設計 / Systems design (DESN) — レベル 2〜6
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   データ管理 / Data management (DATM) — レベル 2〜6
    *   データモデリングと設計 / Data modelling and design (DTAN) — レベル 2〜5
    *   インフラストラクチャー設計 / Infrastructure design (IFDN) — レベル 2〜6
    *   ネットワーク設計 / Network design (NTDS) — レベル 2〜6
    *   データベース設計 / Database design (DBDS) — レベル 2〜5
    *   専門家の助言 / Specialist advice (TECH) — レベル 4〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   実現可能性アセスメント / Feasibility assessment (FEAS) — レベル 2〜6
    *   ビジネス状況分析 / Business situation analysis (BUSA) — レベル 2〜6
    *   ソフトウェア設計 / Software design (SWDN) — レベル 2〜6
    *   ビジネスモデリング / Business modelling (BSMO) — レベル 2〜6
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   最先端技術モニタリング / Emerging technology monitoring (EMRG) — レベル 4〜6
    *   情報セキュリティ / Information security (SCTY) — レベル 2〜7
    *   ビジネスプロセスの改善 / Business process improvement (BPRE) — レベル 2〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   コンサルタント業務 / Consultancy (CNSL) — レベル 4〜7
*   **SFIAスキルコード（優先／組合せ）**: ARCH, DESN, REQM, DATM, DTAN, IFDN, NTDS, DBDS, TECH, METL
*   **SFIAスキルコード（追加検討）**: FEAS, BUSA, SWDN, BSMO, DEMM, EMRG, SCTY, BPRE, RLMT, CNSL

#### 3.6 Technical architecture practitioners（テクニカルアーキテクチャ実務者）

*   **役割概要**: 実装レベルで詳細な技術設計とアーキテクチャ上の指針を提供し、ソリューションアーキテクチャとエンジニアリングを橋渡しして、システムが仕様・標準・品質どおりに構築されることを確保するロール。
*   **Role description (原文)**: Roles responsible for providing detailed technical design and architectural guidance at the implementation level, bridging solution architecture and engineering, ensuring that systems are built to specification, standards, and quality.
*   **代表的な職務名 (Example Job Titles)**: Technical Architect, Senior Technical Architect, Lead Technical Architect, Principal Technical Architect, Application Architect, Cloud Technical Architect, Platform Architect, Integration Architect
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   インフラストラクチャー設計 / Infrastructure design (IFDN) — レベル 2〜6
    *   システム設計 / Systems design (DESN) — レベル 2〜6
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   専門家の助言 / Specialist advice (TECH) — レベル 4〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   ソフトウェア設計 / Software design (SWDN) — レベル 2〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   実現可能性アセスメント / Feasibility assessment (FEAS) — レベル 2〜6
    *   調達 / Sourcing (SORC) — レベル 2〜7
    *   最先端技術モニタリング / Emerging technology monitoring (EMRG) — レベル 4〜6
    *   ソリューションアーキテクチャ / Solution architecture (ARCH) — レベル 4〜6
    *   エンタープライズとビジネスのアーキテクチャー / Enterprise and business architecture (STPL) — レベル 5〜7
*   **SFIAスキルコード（優先／組合せ）**: IFDN, DESN, REQM, TECH
*   **SFIAスキルコード（追加検討）**: SWDN, METL, FEAS, SORC, EMRG, ARCH, STPL

---

### ロールファミリー 4: Audio-Visual Roles（オーディオビジュアル）[3ロール]

#### 4.1 AV Installation Engineer（AVインストールエンジニア）

*   **役割概要**: 現場準備からシステム引き渡しまで、AVシステム・機器の物理的な設置、構成、テスト、コミッショニングに責任を持つロール。
*   **Role description (原文)**: Roles responsible for the physical installation, configuration, testing and commissioning of AV systems and equipment, from site preparation through to system handover.
*   **代表的な職務名 (Example Job Titles)**: AV Installation Engineer, AV Field Technician, AV Commissioning Engineer, Rack Build Technician, AV Systems Integrator
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   システム導入と撤去 / Systems installation and removal (HSIN) — レベル 1〜5
    *   システム統合と構築 / Systems integration and build (SINT) — レベル 2〜6
    *   ネットワークサポート / Network support (NTAS) — レベル 1〜5
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
    *   システムソフトウェア管理 / System software administration (SYSP) — レベル 2〜5
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
    *   構成管理 / Configuration management (CFMG) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: HSIN, SINT, NTAS, NFTS, SYSP
*   **SFIAスキルコード（追加検討）**: TEST, CFMG

#### 4.2 AV Support Engineer（AVサポートエンジニア）

*   **役割概要**: AVシステムおよびそれが統合されたシステムの継続的な運用サポート、障害診断、保守、インシデント解決に責任を持つロール。
*   **Role description (原文)**: Roles responsible for the ongoing operational support, fault diagnosis, maintenance and incident resolution of AV systems and the systems they are integrated with.
*   **代表的な職務名 (Example Job Titles)**: AV Support Engineer, AV Service Desk Analyst, AV Field Support Technician, AV Operations Analyst, Managed AV Services Engineer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   システム導入と撤去 / Systems installation and removal (HSIN) — レベル 1〜5
    *   インシデント管理 / Incident management (USUP) — レベル 1〜6
    *   問題管理 / Problem management (PBMG) — レベル 2〜5
    *   ネットワークサポート / Network support (NTAS) — レベル 1〜5
    *   インフラ運用 / Infrastructure operations (ITOP) — レベル 1〜5
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   アプリケーションサポート / Application support (ASUP) — レベル 2〜5
    *   構成管理 / Configuration management (CFMG) — レベル 2〜6
    *   システムソフトウェア管理 / System software administration (SYSP) — レベル 2〜5
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
*   **SFIAスキルコード（優先／組合せ）**: HSIN, USUP, PBMG, NTAS, ITOP
*   **SFIAスキルコード（追加検討）**: ASUP, CFMG, SYSP, TEST, NFTS

#### 4.3 AV Systems Designer（AVシステムデザイナー）

*   **役割概要**: 顧客・ステークホルダーの要件をAVシステム設計へ翻訳し、関連分野（建築、構造、機械、電気、IT、ネットワーク）と調整し、講堂や会議設備などの複雑なAV環境向けの設計文書を作成することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for translating client and stakeholder requirements into AV system designs, coordinating with allied disciplines (architectural, structural, mechanical, electrical, IT and networking), and producing design documentation for complex AV environments such as lecture theatres, conferencing facilities and specialist environments.
*   **代表的な職務名 (Example Job Titles)**: AV Systems Designer, AV Solutions Architect, AV Design Consultant, AV Systems Engineer, Technology Integration Designer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   システム設計 / Systems design (DESN) — レベル 2〜6
    *   ネットワーク設計 / Network design (NTDS) — レベル 2〜6
    *   インフラストラクチャー設計 / Infrastructure design (IFDN) — レベル 2〜6
    *   ハードウェア設計 / Hardware design (HWDE) — レベル 2〜6
    *   システム統合と構築 / Systems integration and build (SINT) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   ソリューションアーキテクチャ / Solution architecture (ARCH) — レベル 4〜6
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   無線エンジニアリング / Radio frequency engineering (RFEN) — レベル 2〜6
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
*   **SFIAスキルコード（優先／組合せ）**: DESN, NTDS, IFDN, HWDE, SINT
*   **SFIAスキルコード（追加検討）**: ARCH, REQM, RFEN, TEST, NFTS

---

### ロールファミリー 5: Business Analysis Role Family（ビジネス分析）[2ロール]

#### 5.1 Business analysis practice management（ビジネス分析プラクティス管理）

*   **役割概要**: ビジネスアナリストおよびビジネス分析能力の統率、管理、育成、配置に責任を持つロール。
*   **Role description (原文)**: Roles responsible for leading, managing, developing and deploying business analysts and business analysis capabilities.
*   **代表的な職務名 (Example Job Titles)**: Business Analysis Practice Leader, Business Analysis Manager, Head of Business Analysis
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   専門性開発 / Professional development (PDSV) — レベル 4〜6
    *   リソーシング / Resourcing (RESC) — レベル 2〜6
    *   パフォーマンス管理 / Performance management (PEMT) — レベル 4〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   従業員経験 / Employee experience (EEXP) — レベル 4〜6
    *   知識管理 / Knowledge management (KNOW) — レベル 2〜7
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   コンピテンシ評価 / Competency assessment (LEDA) — レベル 2〜6
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   学習設計と能力開発 / Learning design and development (TMCR) — レベル 2〜5
    *   品質管理 / Quality management (QUMG) — レベル 2〜7
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
*   **SFIAスキルコード（優先／組合せ）**: PDSV, RESC, PEMT, RLMT, EEXP, KNOW, OCDV
*   **SFIAスキルコード（追加検討）**: LEDA, DEMM, TMCR, QUMG, SUPP

#### 5.2 Business analysis practitioners（ビジネス分析実務者）

*   **役割概要**: 業務上の課題、問題、新たな機会を調査することに責任を持つロール。業務運営やビジネスシステムの改善を通じて、効果的なビジネスソリューションを見出す。
*   **Role description (原文)**: Roles responsible for investigating operational issues, problems and new opportunities. Finding effective business solutions through improvements in aspects of business operations and business systems.
*   **代表的な職務名 (Example Job Titles)**: Business Analyst, Junior Business Analyst, Lead Business Analyst, Principal Business Analyst, Business Systems Analyst, Requirements analyst
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   ビジネス状況分析 / Business situation analysis (BUSA) — レベル 2〜6
    *   ビジネスモデリング / Business modelling (BSMO) — レベル 2〜6
    *   実現可能性アセスメント / Feasibility assessment (FEAS) — レベル 2〜6
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   ユーザー受入テスト / User acceptance testing (BPTS) — レベル 2〜6
    *   データモデリングと設計 / Data modelling and design (DTAN) — レベル 2〜5
    *   ビジネスプロセスの改善 / Business process improvement (BPRE) — レベル 2〜7
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   利益管理 / Benefits management (BENM) — レベル 3〜6
    *   組織変更管理 / Organisational change management (CIPM) — レベル 2〜6
    *   ユーザーエクスペリエンス分析 / User experience analysis (UNAN) — レベル 2〜5
    *   製品管理 / Product management (PROD) — レベル 2〜6
    *   エンタープライズとビジネスのアーキテクチャー / Enterprise and business architecture (STPL) — レベル 5〜7
    *   イノベーション・マネジメント / Innovation management (INOV) — レベル 5〜7
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
    *   コンサルタント業務 / Consultancy (CNSL) — レベル 4〜7
    *   戦略企画 / Strategic planning (ITSP) — レベル 4〜7
*   **SFIAスキルコード（優先／組合せ）**: BUSA, BSMO, FEAS, REQM, RLMT, BPTS, DTAN, BPRE, METL
*   **SFIAスキルコード（追加検討）**: DEMM, BENM, CIPM, UNAN, PROD, STPL, INOV, OCDV, CNSL, ITSP

---

### ロールファミリー 6: Change Management Role Family（チェンジマネジメント）[1ロール]

#### 6.1 Change management practitioners（チェンジマネジメント実務者）

*   **役割概要**: 組織変革の取り組みを設計、管理、実行することに責任を持つロール。変革が組織目標と整合し、混乱を最小化し、人・プロセス・システムの円滑な移行を支えることを確保する。
*   **Role description (原文)**: Roles responsible for designing, managing, and implementing organisational change initiatives. These roles ensure that changes align with organisational goals, minimise disruption, and support the smooth transition of people, processes, and systems.
*   **代表的な職務名 (Example Job Titles)**: Change Manager, Senior Change Manager, Change Lead, Change Consultant, Change Programme Manager, Organisational Change Manager, Business Change Manager, Transformation Manager, Change Analyst, Change Specialist, Organisational Development Manager, Change Implementation Manager, Change Delivery Lead
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   組織変更管理 / Organisational change management (CIPM) — レベル 2〜6
    *   組織変革支援 / Organisational change enablement (OCEN) — レベル 4〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   組織調整 / Organisational facilitation (OFCL) — レベル 4〜6
    *   利益管理 / Benefits management (BENM) — レベル 3〜6
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   職務分析と設計 / Job analysis and design (JADN) — レベル 3〜5
    *   組織計画と実装 / Organisation design and implementation (ORDI) — レベル 3〜7
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   コンサルタント業務 / Consultancy (CNSL) — レベル 4〜7
    *   ビジネス状況分析 / Business situation analysis (BUSA) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: CIPM, OCEN, RLMT, OFCL, BENM, OCDV
*   **SFIAスキルコード（追加検討）**: JADN, ORDI, METL, CNSL, BUSA

---

### ロールファミリー 7: Computational Science Role Family（計算科学）[1ロール]

#### 7.1 Computational science practitioners（計算科学実務者）

*   **役割概要**: 高度な計算能力を用いて複雑な問題を理解し解決することに責任を持つロール。自然界のシステムを理解するためのモデルやシミュレーションの開発を必要とする、多くの科学分野に存在する。
*   **Role description (原文)**: Roles responsible for understanding and solving complex problems using advanced computing capabilities. These roles can be found in many scientific disciplines which require the development of models and simulations to understand natural systems.
*   **代表的な職務名 (Example Job Titles)**: Computational Chemist, Computational Biologist, Research Scientist, Computational Research Assistant
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   科学的モデリング / Scientific modelling (SCMO) — レベル 4〜7
    *   数値解析 / Numerical analysis (NUAN) — レベル 4〜7
    *   ハイパフォーマンスコンピューティング / High-performance computing (HPCC) — レベル 4〜7
    *   フォーマルリサーチ / Formal research (RSCH) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   データ分析 / Data analytics (DAAN) — レベル 2〜7
    *   プロジェクト管理 / Project management (PRMG) — レベル 4〜7
    *   データモデリングと設計 / Data modelling and design (DTAN) — レベル 2〜5
    *   データサイエンス / Data science (DATS) — レベル 2〜6
    *   データの可視化 / Data visualisation (VISL) — レベル 2〜5
    *   機械学習 / Machine learning (MLNG) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: SCMO, NUAN, HPCC, RSCH
*   **SFIAスキルコード（追加検討）**: DAAN, PRMG, DTAN, DATS, VISL, MLNG

---

### ロールファミリー 8: Data and Analytics Role Family（データ・アナリティクス）[7ロール]

#### 8.1 Data analytics practitioners（データアナリティクス実務者）

*   **役割概要**: 意思決定を支えるパターン、傾向、洞察を特定するためにデータを分析することに責任を持つロール。分析モデルと可視化技法の開発・適用、ビジネス側ステークホルダーと協働してデータから得た発見を実行可能なビジネス戦略へ翻訳することを含む。分析プロセス全体を通じてデータの品質と妥当性を確保する。
*   **Role description (原文)**: Roles responsible for analysing data to identify patterns, trends, and insights that support decision-making. Developing and applying analytical models and visualisation techniques, collaborating with business stakeholders to translate data findings into actionable business strategies. Ensuring data quality and relevance throughout the analysis process.
*   **代表的な職務名 (Example Job Titles)**: Data analyst, Business intelligence analyst, Data insights specialist, Reporting analyst
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   データ分析 / Data analytics (DAAN) — レベル 2〜7
    *   BI / Business intelligence (BINT) — レベル 2〜5
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   データの可視化 / Data visualisation (VISL) — レベル 2〜5
    *   データ管理 / Data management (DATM) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   コンテンツデザインとオーサリング / Content design and authoring (INCA) — レベル 1〜6
    *   ビジネス状況分析 / Business situation analysis (BUSA) — レベル 2〜6
    *   コンテンツ公開 / Content publishing (ICPM) — レベル 1〜6
*   **SFIAスキルコード（優先／組合せ）**: DAAN, BINT, REQM, VISL, DATM
*   **SFIAスキルコード（追加検討）**: RLMT, INCA, BUSA, ICPM

#### 8.2 Data engineering practitioners（データエンジニアリング実務者）

*   **役割概要**: データパイプラインおよびデータストアのためのソフトウェア・インフラコンポーネントの設計、構築、テスト、運用化に責任を持つロール。
*   **Role description (原文)**: Roles responsible for designing, building, testing and operationalising software and infrastructure components for data pipelines and data stores.
*   **代表的な職務名 (Example Job Titles)**: Data engineer, Cloud Data engineer, Cloud Data Architect
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   データ工学 / Data engineering (DENG) — レベル 2〜6
    *   データ管理 / Data management (DATM) — レベル 2〜6
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   プログラミング/ソフトウェア開発 / Programming/software development (PROG) — レベル 2〜6
    *   データモデリングと設計 / Data modelling and design (DTAN) — レベル 2〜5
    *   データベース設計 / Database design (DBDS) — レベル 2〜5
    *   システム統合と構築 / Systems integration and build (SINT) — レベル 2〜6
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   ソフトウェア設計 / Software design (SWDN) — レベル 2〜6
    *   ソリューションアーキテクチャ / Solution architecture (ARCH) — レベル 4〜6
*   **SFIAスキルコード（優先／組合せ）**: DENG, DATM, REQM, PROG, DTAN, DBDS, SINT, NFTS, TEST
*   **SFIAスキルコード（追加検討）**: SWDN, ARCH

#### 8.3 Data governance practitioners（データガバナンス実務者）

*   **役割概要**: データが高品質で安全、コンプライアンスに適合し、戦略的価値のある組織資産として管理されることを確保するためのポリシー、標準、プロセス、説明責任を確立し徹底することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for establishing and enforcing the policies, standards, processes, and accountabilities that ensure data is managed as a high-quality, secure, compliant, and strategically valuable organisational asset.
*   **代表的な職務名 (Example Job Titles)**: Data Governance Manager, Lead Data Governance Manager, Head of Data Governance, Data Steward, Senior Data Steward, Chief Data Steward, Data Quality Manager, Data Compliance Manager, Data Policy Manager, Information Governance Manager
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   データ管理 / Data management (DATM) — レベル 2〜6
    *   情報およびデータコンプライアンス / Information and data compliance (PEDP) — レベル 4〜6
    *   ガバナンス / Governance (GOVN) — レベル 6〜7
    *   リスク管理 / Risk management (BURM) — レベル 2〜7
    *   情報管理 / Information management (IRMG) — レベル 3〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   品質管理 / Quality management (QUMG) — レベル 2〜7
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   品質保証 / Quality assurance (QUAS) — レベル 2〜6
    *   監査 / Audit (AUDT) — レベル 2〜7
    *   測定 / Measurement (MEAS) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: DATM, PEDP, GOVN, BURM, IRMG
*   **SFIAスキルコード（追加検討）**: QUMG, METL, RLMT, QUAS, AUDT, MEAS

#### 8.4 Data operations practitioners（データオペレーション実務者）

*   **役割概要**: 本番環境におけるデータおよび機械学習モデルに責任を持つロール。データ抽出とデータ品質の自動化、本番性能の管理、本番課題の解決を担う。
*   **Role description (原文)**: Roles responsible for data and machine learning models in production. Automation of data extraction and data quality. Managing production performance and resolving production issues.
*   **代表的な職務名 (Example Job Titles)**: Database Administrator, Cloud Database Administrator, Data operations engineer, ML operations engineer, Data production engineer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   デプロイ / Deployment (DEPL) — レベル 2〜6
    *   インフラ運用 / Infrastructure operations (ITOP) — レベル 1〜5
    *   データベース管理 / Database administration (DBAD) — レベル 2〜5
    *   構成管理 / Configuration management (CFMG) — レベル 2〜6
    *   変更コントロール / Change control (CHMG) — レベル 2〜6
    *   システム統合と構築 / Systems integration and build (SINT) — レベル 2〜6
    *   リリース管理 / Release management (RELM) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   インシデント管理 / Incident management (USUP) — レベル 1〜6
    *   問題管理 / Problem management (PBMG) — レベル 2〜5
    *   テクノロジサービス管理 / Technology service management (ITMG) — レベル 5〜7
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
*   **SFIAスキルコード（優先／組合せ）**: DEPL, ITOP, DBAD, CFMG, CHMG, SINT, RELM
*   **SFIAスキルコード（追加検討）**: USUP, PBMG, ITMG, TEST, NFTS

#### 8.5 Data science practitioners（データサイエンス実務者）

*   **役割概要**: 構造化・非構造化データから知識と洞察を抽出するために、科学的手法、プロセス、アルゴリズム、システムを用いることに責任を持つロール。
*   **Role description (原文)**: Roles responsible for using scientific methods, processes, algorithms and systems to extract knowledge and insights from structured and unstructured data.
*   **代表的な職務名 (Example Job Titles)**: Data scientist, Lead data scientist, Quantitative analyst, Data analyst
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   人工知能 (AI) とデータ倫理 / Artificial intelligence (AI) and data ethics (AIDE) — レベル 3〜6
    *   データサイエンス / Data science (DATS) — レベル 2〜6
    *   データ分析 / Data analytics (DAAN) — レベル 2〜7
    *   データ管理 / Data management (DATM) — レベル 2〜6
    *   データの可視化 / Data visualisation (VISL) — レベル 2〜5
    *   プログラミング/ソフトウェア開発 / Programming/software development (PROG) — レベル 2〜6
    *   機械学習 / Machine learning (MLNG) — レベル 2〜6
    *   データモデリングと設計 / Data modelling and design (DTAN) — レベル 2〜5
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   データ工学 / Data engineering (DENG) — レベル 2〜6
    *   イノベーション・マネジメント / Innovation management (INOV) — レベル 5〜7
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   フォーマルリサーチ / Formal research (RSCH) — レベル 2〜6
    *   最先端技術モニタリング / Emerging technology monitoring (EMRG) — レベル 4〜6
    *   測定 / Measurement (MEAS) — レベル 2〜6
    *   情報システムの調整 / Information systems coordination (ISCO) — レベル 6〜7
*   **SFIAスキルコード（優先／組合せ）**: AIDE, DATS, DAAN, DATM, VISL, PROG, MLNG, DTAN
*   **SFIAスキルコード（追加検討）**: DENG, INOV, METL, RSCH, EMRG, MEAS, ISCO

#### 8.6 Machine learning engineering practitioners（機械学習エンジニアリング実務者）

*   **役割概要**: 本番環境における機械学習システムとモデルの設計、構築、デプロイ、運用に責任を持ち、データサイエンス研究とスケーラブルなソフトウェアエンジニアリングの間のギャップを埋めるロール。
*   **Role description (原文)**: Roles responsible for designing, building, deploying, and operating machine learning systems and models in production environments, bridging the gap between data science research and scalable software engineering.
*   **代表的な職務名 (Example Job Titles)**: Machine Learning Engineer, Senior Machine Learning Engineer, Lead Machine Learning Engineer, MLOps Engineer, AI Engineer, Applied ML Engineer, ML Platform Engineer, ML Infrastructure Engineer, AI/ML Engineer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   機械学習 / Machine learning (MLNG) — レベル 2〜6
    *   データ工学 / Data engineering (DENG) — レベル 2〜6
    *   プログラミング/ソフトウェア開発 / Programming/software development (PROG) — レベル 2〜6
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
    *   アプリケーションサポート / Application support (ASUP) — レベル 2〜5
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   人工知能 (AI) とデータ倫理 / Artificial intelligence (AI) and data ethics (AIDE) — レベル 3〜6
    *   構成管理 / Configuration management (CFMG) — レベル 2〜6
    *   システム統合と構築 / Systems integration and build (SINT) — レベル 2〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   データ管理 / Data management (DATM) — レベル 2〜6
    *   専門家の助言 / Specialist advice (TECH) — レベル 4〜6
    *   最先端技術モニタリング / Emerging technology monitoring (EMRG) — レベル 4〜6
    *   デプロイ / Deployment (DEPL) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: MLNG, DENG, PROG, TEST, NFTS, ASUP
*   **SFIAスキルコード（追加検討）**: AIDE, CFMG, SINT, METL, DATM, TECH, EMRG, DEPL

#### 8.7 Performance analysis practitioners（パフォーマンス分析実務者）

*   **役割概要**: デジタルプロダクト、サービス、ビジネス成果のパフォーマンスに関するデータを収集、分析、解釈し、継続的改善を促す洞察を提供することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for collecting, analysing, and interpreting data about the performance of digital products, services, and business outcomes, providing insights that drive continuous improvement.
*   **代表的な職務名 (Example Job Titles)**: Performance Analyst, Senior Performance Analyst, Lead Performance Analyst, Head of Performance Analysis, Digital Analyst, Web Analyst, Product Analyst, Data Analyst (Performance), Insights Analyst
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   BI / Business intelligence (BINT) — レベル 2〜5
    *   測定 / Measurement (MEAS) — レベル 2〜6
    *   データ分析 / Data analytics (DAAN) — レベル 2〜7
    *   データの可視化 / Data visualisation (VISL) — レベル 2〜5
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   デリバリー管理 / Delivery management (DEMG) — レベル 3〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   人工知能 (AI) とデータ倫理 / Artificial intelligence (AI) and data ethics (AIDE) — レベル 3〜6
    *   品質保証 / Quality assurance (QUAS) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: BINT, MEAS, DAAN, VISL
*   **SFIAスキルコード（追加検討）**: DEMG, METL, AIDE, QUAS

---

### ロールファミリー 9: DevOps Role Family（DevOps）[4ロール]

#### 9.1 DevOps automation engineer（DevOps自動化エンジニア）

*   **役割概要**: 自動化されたデリバリープラクティスを用いてアプリケーションとサービスを開発・運用することに責任を持つロール。ビルドパイプラインの構築、構成管理、信頼性が高く再現可能なソフトウェアデプロイを実現するための自動化・ツーリングのコードを記述する。
*   **Role description (原文)**: Roles responsible for developing and operating applications and services using automated delivery practices. They write automation and tooling code to create build pipelines, manage configuration and enable reliable, repeatable software deployment.
*   **代表的な職務名 (Example Job Titles)**: DevOps Engineer, Senior DevOps Engineer, Cloud DevOps Engineer, DevOps Software Engineer, DevOps Automation Engineer, DevOps Pipeline Engineer, CI/CD Engineer, Cloud CI/CD Engineer, Integration Engineer, Build Engineer, Release Engineer, Cloud Release Engineer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   プログラミング/ソフトウェア開発 / Programming/software development (PROG) — レベル 2〜6
    *   システムおよびソフトウェアライフサイクルエンジニアリング / Systems and software lifecycle engineering (SLEN) — レベル 3〜7
    *   構成管理 / Configuration management (CFMG) — レベル 2〜6
    *   システム統合と構築 / Systems integration and build (SINT) — レベル 2〜6
    *   デプロイ / Deployment (DEPL) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   ソフトウェア設計 / Software design (SWDN) — レベル 2〜6
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
    *   リリース管理 / Release management (RELM) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: PROG, SLEN, CFMG, SINT, DEPL
*   **SFIAスキルコード（追加検討）**: NFTS, REQM, SWDN, TEST, RELM

#### 9.2 DevOps practice management（DevOpsプラクティス管理）

*   **役割概要**: DevOps実務者およびDevOps能力の統率、管理、育成、配置に責任を持つロール。
*   **Role description (原文)**: Roles responsible for leading, managing, developing and deploying DevOps practitioners and DevOps capabilities.
*   **代表的な職務名 (Example Job Titles)**: Head of DevOps, Lead DevOps Manager, DevOps Practice Lead, Director of DevOps Engineering, DevOps Transformation Manager
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   システム開発管理 / Systems development management (DLMG) — レベル 4〜7
    *   システムおよびソフトウェアライフサイクルエンジニアリング / Systems and software lifecycle engineering (SLEN) — レベル 3〜7
    *   テクノロジサービス管理 / Technology service management (ITMG) — レベル 5〜7
    *   製品管理 / Product management (PROD) — レベル 2〜6
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
    *   品質管理 / Quality management (QUMG) — レベル 2〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   測定 / Measurement (MEAS) — レベル 2〜6
    *   品質保証 / Quality assurance (QUAS) — レベル 2〜6
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   リソーシング / Resourcing (RESC) — レベル 2〜6
    *   パフォーマンス管理 / Performance management (PEMT) — レベル 4〜6
    *   従業員経験 / Employee experience (EEXP) — レベル 4〜6
    *   専門性開発 / Professional development (PDSV) — レベル 4〜6
    *   知識管理 / Knowledge management (KNOW) — レベル 2〜7
    *   学習設計と能力開発 / Learning design and development (TMCR) — レベル 2〜5
    *   コンピテンシ評価 / Competency assessment (LEDA) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: DLMG, SLEN, ITMG, PROD, OCDV, QUMG, RLMT
*   **SFIAスキルコード（追加検討）**: MEAS, QUAS, DEMM, RESC, PEMT, EEXP, PDSV, KNOW, TMCR, LEDA

#### 9.3 Platform engineer（プラットフォームエンジニア）

*   **役割概要**: 自動化されたソフトウェアデリバリーを支える共通インフラ基盤と実行環境の設計、構築、運用に責任を持つロール。インフラのプロビジョニングと構成を自動化し、開発チームが一貫して安全にサービスをデプロイ・稼働できるようにする。
*   **Role description (原文)**: Roles responsible for designing, building and operating the shared infrastructure platforms and environments that support automated software delivery. They automate infrastructure provisioning and configuration, enabling development teams to deploy and run services consistently and securely.
*   **代表的な職務名 (Example Job Titles)**: Platform Engineer, Senior Platform Engineer, Cloud Platform Engineer, Infrastructure Automation Engineer, Infrastructure Engineer, Cloud Infrastructure Engineer, Infrastructure as Code (IaC) Engineer, Cloud Infrastructure as Code (IaC) Engineer, Configuration Management Engineer, Cloud Configuration Management Engineer, Runtime Operations Engineer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   インフラストラクチャー設計 / Infrastructure design (IFDN) — レベル 2〜6
    *   インフラ運用 / Infrastructure operations (ITOP) — レベル 1〜5
    *   構成管理 / Configuration management (CFMG) — レベル 2〜6
    *   デプロイ / Deployment (DEPL) — レベル 2〜6
    *   システム統合と構築 / Systems integration and build (SINT) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   データベース管理 / Database administration (DBAD) — レベル 2〜5
    *   脆弱性評価 / Vulnerability assessment (VUAS) — レベル 2〜5
    *   リリース管理 / Release management (RELM) — レベル 2〜6
    *   変更コントロール / Change control (CHMG) — レベル 2〜6
    *   システムおよびソフトウェアライフサイクルエンジニアリング / Systems and software lifecycle engineering (SLEN) — レベル 3〜7
*   **SFIAスキルコード（優先／組合せ）**: IFDN, ITOP, CFMG, DEPL, SINT
*   **SFIAスキルコード（追加検討）**: DBAD, VUAS, RELM, CHMG, SLEN

#### 9.4 Site reliability engineer (SRE)（サイトリライアビリティエンジニア）

*   **役割概要**: 本番サービスの信頼性、可用性、性能の維持に責任を持つロール。監視、オブザーバビリティ、運用の自動化を用いて問題を検知し、インシデントを管理し、システムの回復力と拡張性を改善する。
*   **Role description (原文)**: Roles responsible for maintaining the reliability, availability and performance of production services. They use monitoring, observability and operational automation to detect issues, manage incidents and improve the resilience and scalability of systems.
*   **代表的な職務名 (Example Job Titles)**: Site Reliability Engineer, Senior Site Reliability Engineer, Cloud Site Reliability Engineer, Service Reliability Engineer, Observability Engineer, Cloud Observability Engineer, Monitoring Engineer, Cloud Monitoring Engineer, Reliability Engineer, DevOps Support Engineer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   インフラ運用 / Infrastructure operations (ITOP) — レベル 1〜5
    *   問題管理 / Problem management (PBMG) — レベル 2〜5
    *   インシデント管理 / Incident management (USUP) — レベル 1〜6
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   継続管理 / Continuity management (COPL) — レベル 2〜6
    *   システムおよびソフトウェアライフサイクルエンジニアリング / Systems and software lifecycle engineering (SLEN) — レベル 3〜7
    *   変更コントロール / Change control (CHMG) — レベル 2〜6
    *   デプロイ / Deployment (DEPL) — レベル 2〜6
    *   データ分析 / Data analytics (DAAN) — レベル 2〜7
    *   サービスレベル管理 / Service level management (SLMO) — レベル 2〜7
    *   測定 / Measurement (MEAS) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: ITOP, PBMG, USUP, NFTS
*   **SFIAスキルコード（追加検討）**: COPL, SLEN, CHMG, DEPL, DAAN, SLMO, MEAS

---

### ロールファミリー 10: Digital Product Development, Sales and Marketing Role Family（デジタルプロダクト開発・セールス・マーケティング）[3ロール]

#### 10.1 Bid management practitioners（入札・提案マネジメント実務者）

*   **役割概要**: 新規ビジネス機会に対する入札、提案、応札の準備を調整・管理することに責任を持つロール。顧客要件の分析、要件に適合し訴求力のある提案の作成、社内各チームからのインプットと期日の管理を担う。品質と正確性の高い水準を維持しつつ、提案が顧客ニーズと自社能力の双方に整合することを確保する。
*   **Role description (原文)**: Roles responsible for coordinating and managing the preparation of bids, proposals, and tenders for new business opportunities. Analysing client requirements, developing compliant and compelling bid responses, and managing timelines and inputs from various internal teams. Ensuring bid submissions align with both client needs and company capabilities, while maintaining high standards of quality and accuracy.
*   **代表的な職務名 (Example Job Titles)**: Bid manager, Proposal manager, Tender coordinator, Bid coordinator
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   入札/提案管理 / Bid/proposal management (BIDM) — レベル 3〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   コンテンツデザインとオーサリング / Content design and authoring (INCA) — レベル 1〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   プロジェクト管理 / Project management (PRMG) — レベル 4〜7
    *   デリバリー管理 / Delivery management (DEMG) — レベル 3〜6
    *   品質管理 / Quality management (QUMG) — レベル 2〜7
*   **SFIAスキルコード（優先／組合せ）**: BIDM, RLMT, INCA
*   **SFIAスキルコード（追加検討）**: PRMG, DEMG, QUMG

#### 10.2 Digital marketing practitioners（デジタルマーケティング実務者）

*   **役割概要**: 各種チャネルにわたるデジタルマーケティング施策の計画と実行に責任を持つロール。パフォーマンス指標の分析、戦略の改善、リード獲得とブランド認知向上のためのデジタルツール管理を含む。コンテンツ制作者やデザイナーと協働し、ターゲットに響くコンテンツを届ける。
*   **Role description (原文)**: Roles responsible for planning and executing digital marketing campaigns across various channels. Includes analysing performance metrics, refining strategies, and managing digital tools to drive lead generation and brand awareness. Involves collaboration with content creators and designers to deliver targeted, engaging content.
*   **代表的な職務名 (Example Job Titles)**: Digital marketing specialist, SEO analyst, Social media manager, Email marketing coordinator
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   デジタルマーケティング / Digital marketing (DIGM) — レベル 2〜5
    *   製品管理 / Product management (PROD) — レベル 2〜6
    *   マーケットリサーチ / Market research (MRCH) — レベル 3〜6
    *   カスタマーエクスペリエンス / Customer experience (CEXP) — レベル 2〜6
    *   顧客エンゲージメントとロイヤルティ / Customer engagement and loyalty (CELO) — レベル 3〜6
    *   ブランド管理 / Brand management (BRMG) — レベル 4〜6
    *   マーケティングキャンペーン管理 / Marketing campaign management (MKCM) — レベル 3〜5
    *   マーケティング管理 / Marketing management (MKTG) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   コンテンツデザインとオーサリング / Content design and authoring (INCA) — レベル 1〜6
    *   コンテンツ公開 / Content publishing (ICPM) — レベル 1〜6
    *   データ分析 / Data analytics (DAAN) — レベル 2〜7
*   **SFIAスキルコード（優先／組合せ）**: DIGM, PROD, MRCH, CEXP, CELO, BRMG, MKCM, MKTG
*   **SFIAスキルコード（追加検討）**: INCA, ICPM, DAAN

#### 10.3 Sales and sales support practitioners（セールス・セールスサポート実務者）

*   **役割概要**: 顧客関係の管理、売上目標の達成、リード獲得・市場調査・顧客開拓を通じた営業活動の支援に重点を置くロール。製品・サービス情報の提供、営業実績データの分析、営業アプローチの最適化を含む。
*   **Role description (原文)**: Roles focused on managing client relationships, meeting sales targets, and supporting sales through lead generation, market research, and customer outreach. Includes providing product or service information, analysing sales performance data, and optimising sales approaches.
*   **代表的な職務名 (Example Job Titles)**: Sales representative, Sales support coordinator, Business development executive, Client relationship manager
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   販売 / Selling (SALE) — レベル 3〜6
    *   販売サポート / Sales support (SSUP) — レベル 1〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   顧客サービスサポート / Customer service support (CSMG) — レベル 1〜6
    *   データ分析 / Data analytics (DAAN) — レベル 2〜7
    *   BI / Business intelligence (BINT) — レベル 2〜5
*   **SFIAスキルコード（優先／組合せ）**: SALE, SSUP, RLMT
*   **SFIAスキルコード（追加検討）**: CSMG, DAAN, BINT

---

### ロールファミリー 11: Experience Design Role Family（エクスペリエンスデザイン）[8ロール]

#### 11.1 Accessibility practitioners（アクセシビリティ実務者）

*   **役割概要**: 設計上の指針提供、テスト、監査、標準適合を通じて、デジタルプロダクト・サービス・コンテンツが障害のある人を含むすべての利用者にとってアクセシブルかつインクルーシブであることを確保するロール。
*   **Role description (原文)**: Roles responsible for ensuring digital products, services, and content are accessible and inclusive to all users, including those with disabilities, through design guidance, testing, auditing, and standards compliance.
*   **代表的な職務名 (Example Job Titles)**: Accessibility Specialist, Senior Accessibility Specialist, Head of Accessibility, Digital Accessibility Advisor, Web Accessibility Auditor, Assistive Technology Specialist, Accessibility Consultant, Digital Accessibility Specialist, Accessibility Analyst
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   アクセシビリティとインクルージョン / Accessibility and inclusion (ACIN) — レベル 2〜6
    *   ユーザーエクスペリエンス評価 / User experience evaluation (USEV) — レベル 2〜6
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
    *   専門家の助言 / Specialist advice (TECH) — レベル 4〜6
    *   品質保証 / Quality assurance (QUAS) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   学習の提供 / Learning delivery (ETDL) — レベル 2〜5
    *   ユーザーエクスペリエンス分析 / User experience analysis (UNAN) — レベル 2〜5
    *   ユーザーエクスペリエンス設計 / User experience design (HCEV) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: ACIN, USEV, NFTS, TECH, QUAS
*   **SFIAスキルコード（追加検討）**: REQM, METL, ETDL, UNAN, HCEV

#### 11.2 Content design practitioners（コンテンツデザイン実務者）

*   **役割概要**: デジタルサービス・プロダクト全体を通じて、何を、誰に、どのような形で伝えるかを決定し、ユーザーニーズを最も効果的に満たすコンテンツを設計・作成することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for designing and creating content that meets user needs in the most effective way, deciding what to say, to whom, and in what form, across digital services and products.
*   **代表的な職務名 (Example Job Titles)**: Content Designer, Senior Content Designer, Lead Content Designer, Head of Content Design, Content Manager, Digital Content Specialist, Content Producer, Content Developer, Content Publisher, Web Copywriter, Content Analyst, Content Lead
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   ユーザーエクスペリエンス分析 / User experience analysis (UNAN) — レベル 2〜5
    *   コンテンツデザインとオーサリング / Content design and authoring (INCA) — レベル 1〜6
    *   コンテンツ公開 / Content publishing (ICPM) — レベル 1〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: UNAN, INCA, ICPM
*   **SFIAスキルコード（追加検討）**: RLMT, METL

#### 11.3 Graphic design and visual communication practitioners（グラフィックデザイン・ビジュアルコミュニケーション実務者）

*   **役割概要**: デジタル・印刷メディアにわたり、グラフィック、イラスト、レイアウト、ビジュアルアイデンティティ資産の制作を通じた視覚的コミュニケーションに責任を持つロール。
*   **Role description (原文)**: Roles responsible for visual communication through the creation of graphics, illustrations, layouts, and visual identity assets, across digital and print media.
*   **代表的な職務名 (Example Job Titles)**: Graphic Designer, Senior Graphic Designer, Visual Designer, Lead Graphic Designer, Head of Graphic Design, Visual Communication Designer, Visual Communicator, Visual Communication Lead, Junior Graphic Designer, Brand Designer, Illustrator
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   グラフィックデザイン / Graphic design (GRDN) — レベル 1〜5
    *   ユーザーエクスペリエンス分析 / User experience analysis (UNAN) — レベル 2〜5
    *   コンテンツ公開 / Content publishing (ICPM) — レベル 1〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   データの可視化 / Data visualisation (VISL) — レベル 2〜5
    *   ユーザーエクスペリエンス評価 / User experience evaluation (USEV) — レベル 2〜6
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: GRDN, UNAN, ICPM, METL
*   **SFIAスキルコード（追加検討）**: VISL, USEV, REQM

#### 11.4 Interaction design practitioners（インタラクションデザイン実務者）

*   **役割概要**: インターフェースの挙動、インタラクションフロー、プロトタイプ、設計仕様を含め、ユーザーがデジタルプロダクト・サービスとどのように相互作用するかの詳細設計に責任を持つロール。
*   **Role description (原文)**: Roles responsible for the detailed design of how users interact with digital products and services, encompassing interface behaviour, interaction flows, prototypes, and design specifications.
*   **代表的な職務名 (Example Job Titles)**: Interaction Designer, Senior Interaction Designer, Lead Interaction Designer, Head of Interaction Design, UX/UI Designer, UI Designer, Interface Designer, Interactive Designer, Experience Designer, User Interface Designer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   ユーザーエクスペリエンス設計 / User experience design (HCEV) — レベル 2〜6
    *   ユーザーエクスペリエンス評価 / User experience evaluation (USEV) — レベル 2〜6
    *   ユーザーエクスペリエンス分析 / User experience analysis (UNAN) — レベル 2〜5
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   カスタマーエクスペリエンス / Customer experience (CEXP) — レベル 2〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   データ分析 / Data analytics (DAAN) — レベル 2〜7
    *   データの可視化 / Data visualisation (VISL) — レベル 2〜5
*   **SFIAスキルコード（優先／組合せ）**: HCEV, USEV, UNAN
*   **SFIAスキルコード（追加検討）**: REQM, CEXP, METL, DAAN, VISL

#### 11.5 Service experience design practitioners（サービス体験デザイン実務者）

*   **役割概要**: 複数のタッチポイント、チャネル、時間軸にまたがるエンドツーエンドのサービスと体験を設計することに責任を持つロール。ユーザーニーズを分析し、ジャーニーをマッピングし、デジタル・物理・人的な接点を統合した体験を設計する。
*   **Role description (原文)**: Roles responsible for designing end-to-end services and experiences that span multiple touchpoints, channels and interactions over time. They analyse user needs, map journeys and design integrated experiences that connect digital, physical and human interactions.
*   **代表的な職務名 (Example Job Titles)**: Service Designer, Senior Service Designer, Customer Experience Designer, Multi-channel Designer, Product Designer, Customer Journey Designer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   カスタマーエクスペリエンス / Customer experience (CEXP) — レベル 2〜6
    *   ユーザーエクスペリエンス分析 / User experience analysis (UNAN) — レベル 2〜5
    *   ユーザーエクスペリエンス設計 / User experience design (HCEV) — レベル 2〜6
    *   ユーザーエクスペリエンス評価 / User experience evaluation (USEV) — レベル 2〜6
    *   実現可能性アセスメント / Feasibility assessment (FEAS) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   ユーザー調査 / User research (URCH) — レベル 2〜6
    *   ビジネスプロセスの改善 / Business process improvement (BPRE) — レベル 2〜7
    *   ビジネス状況分析 / Business situation analysis (BUSA) — レベル 2〜6
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   ビジネスモデリング / Business modelling (BSMO) — レベル 2〜6
    *   製品管理 / Product management (PROD) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: CEXP, UNAN, HCEV, USEV, FEAS
*   **SFIAスキルコード（追加検討）**: URCH, BPRE, BUSA, REQM, BSMO, PROD

#### 11.6 Technical writing practitioners（テクニカルライティング実務者）

*   **役割概要**: 複雑なシステム、プロセス、製品、サービスを多様な読者へ明快に説明する技術文書を計画、作成、維持し、内容が正確でアクセシブルかつ目的に適合していることを確保するロール。
*   **Role description (原文)**: Roles responsible for planning, creating, and maintaining technical documentation that clearly explains complex systems, processes, products, and services to varied audiences, ensuring content is accurate, accessible, and fit for purpose.
*   **代表的な職務名 (Example Job Titles)**: Technical Writer, Senior Technical Writer, Lead Technical Writer, Documentation Specialist, Technical Author, Technical Documentation Manager, API Writer, Policy Writer, Technical Document Writer, Technical Content Manager
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   コンテンツデザインとオーサリング / Content design and authoring (INCA) — レベル 1〜6
    *   コンテンツ公開 / Content publishing (ICPM) — レベル 1〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   知識管理 / Knowledge management (KNOW) — レベル 2〜7
    *   アクセシビリティとインクルージョン / Accessibility and inclusion (ACIN) — レベル 2〜6
    *   学習設計と能力開発 / Learning design and development (TMCR) — レベル 2〜5
    *   情報管理 / Information management (IRMG) — レベル 3〜7
*   **SFIAスキルコード（優先／組合せ）**: INCA, ICPM
*   **SFIAスキルコード（追加検討）**: KNOW, ACIN, TMCR, IRMG

#### 11.7 User experience practitioners（ユーザーエクスペリエンス実務者）

*   **役割概要**: デジタルプロダクト・サービス全体のユーザー体験の設計と評価に責任を持つロール。ユーザーリサーチの活用、プロトタイプとワイヤーフレームの作成、ユーザーニーズを満たすためのデザイン検証を含む。プロダクト、エンジニアリング、コンテンツの各チームと協働し、直感的でアクセシブルかつ魅力的なインターフェースを提供する。
*   **Role description (原文)**: Roles responsible for designing and evaluating user experiences across digital products and services. Includes using user research, creating prototypes and wireframes, and testing designs to ensure they meet user needs. Involves collaboration with product, engineering and content teams to deliver intuitive, accessible and engaging interfaces.
*   **代表的な職務名 (Example Job Titles)**: UX designer, UX analyst, UX architect
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   カスタマーエクスペリエンス / Customer experience (CEXP) — レベル 2〜6
    *   グラフィックデザイン / Graphic design (GRDN) — レベル 1〜5
    *   コンテンツデザインとオーサリング / Content design and authoring (INCA) — レベル 1〜6
    *   ユーザーエクスペリエンス分析 / User experience analysis (UNAN) — レベル 2〜5
    *   ユーザーエクスペリエンス設計 / User experience design (HCEV) — レベル 2〜6
    *   ユーザーエクスペリエンス評価 / User experience evaluation (USEV) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: CEXP, GRDN, INCA, UNAN, HCEV, USEV
*   **SFIAスキルコード（追加検討）**: REQM, METL

#### 11.8 User research practitioners（ユーザーリサーチ実務者）

*   **役割概要**: 観察的・調査的なリサーチ手法を通じて、ユーザーの行動、ニーズ、動機を明らかにすることに責任を持つロール。調査の計画と実施、結果の分析を行い、プロダクト・サービスの設計と改善を導くエビデンスに基づく洞察を提供する。
*   **Role description (原文)**: Roles responsible for identifying users' behaviours, needs and motivations through observational and investigative research methods. They plan and conduct research studies, analyse findings and provide evidence-based insights that guide the design and improvement of products and services.
*   **代表的な職務名 (Example Job Titles)**: User Researcher, Senior User researcher, Lead User Researcher, UX Researcher, Design Researcher, Service Design Researcher
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   ユーザー調査 / User research (URCH) — レベル 2〜6
    *   ユーザーエクスペリエンス分析 / User experience analysis (UNAN) — レベル 2〜5
    *   ユーザーエクスペリエンス評価 / User experience evaluation (USEV) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   マーケットリサーチ / Market research (MRCH) — レベル 3〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   コンサルタント業務 / Consultancy (CNSL) — レベル 4〜7
*   **SFIAスキルコード（優先／組合せ）**: URCH, UNAN, USEV
*   **SFIAスキルコード（追加検討）**: MRCH, METL, CNSL

---

### ロールファミリー 12: Finance and Procurement（ファイナンス・調達）[2ロール]

#### 12.1 Technology finance practitioners（テクノロジー・ファイナンス実務者）

*   **役割概要**: テクノロジー組織に対する財務面のリーダーシップ、マネジメント、運用支援の提供に責任を持つロール。
*   **Role description (原文)**: Roles responsible for managing and delivering financial leadership, management and operational support for technology organisations
*   **代表的な職務名 (Example Job Titles)**: Finance Manager, Finance Business Partner, Finance Analyst, Technology Management Accountant, Technology procurement practitioners, FinOps Analyst
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   予算編成と予測 / Budgeting and forecasting (BUDF) — レベル 2〜6
    *   コスト管理 / Cost management (COMG) — レベル 2〜6
    *   財務分析 / Financial analysis (FIAN) — レベル 2〜6
    *   財務管理 / Financial management (FMIT) — レベル 4〜6
    *   投資評価 / Investment appraisal (INVA) — レベル 4〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   BI / Business intelligence (BINT) — レベル 2〜5
    *   測定 / Measurement (MEAS) — レベル 2〜6
    *   利益管理 / Benefits management (BENM) — レベル 3〜6
*   **SFIAスキルコード（優先／組合せ）**: RLMT, BUDF, COMG, FIAN, FMIT, INVA
*   **SFIAスキルコード（追加検討）**: DEMM, BINT, MEAS, BENM

#### 12.2 Technology procurement practitioners（テクノロジー調達実務者）

*   **役割概要**: テクノロジー組織に対する調達面のリーダーシップ、マネジメント、運用支援の提供に責任を持つロール。
*   **Role description (原文)**: Roles responsible for managing and delivering procurement leadership, management and operational support for technology organisations.
*   **代表的な職務名 (Example Job Titles)**: Head of Procurement, Contract Manager, Contract Analyst, Vendor Manager, Commercial Manager, Supplier Analyst, Commercial Analyst
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   調達 / Sourcing (SORC) — レベル 2〜7
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
    *   契約管理 / Contract management (ITCM) — レベル 2〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   投資評価 / Investment appraisal (INVA) — レベル 4〜6
    *   財務分析 / Financial analysis (FIAN) — レベル 2〜6
    *   利益管理 / Benefits management (BENM) — レベル 3〜6
*   **SFIAスキルコード（優先／組合せ）**: SORC, SUPP, ITCM
*   **SFIAスキルコード（追加検討）**: INVA, FIAN, BENM

---

### ロールファミリー 13: Human Resource and Workforce Management Role Family（人事・要員マネジメント）[3ロール]

#### 13.1 Organisation design practitioners（組織デザイン実務者）

*   **役割概要**: 組織とチームの構造を定義し、職務分析を行い、職務を設計し、効率と生産性を高めるために適切な人材を適切な場所に配置することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for defining the structure of organisations and teams, performing job analysis, designing jobs and allocating people in the right places to improve efficiency and increase productivity.
*   **代表的な職務名 (Example Job Titles)**: Organisation Development Consultant, Finance and Procurement, Technology finance practitioners
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   組織計画と実装 / Organisation design and implementation (ORDI) — レベル 3〜7
    *   職務分析と設計 / Job analysis and design (JADN) — レベル 3〜5
    *   組織調整 / Organisational facilitation (OFCL) — レベル 4〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   要員計画 / Workforce planning (WFPL) — レベル 4〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   コンピテンシ評価 / Competency assessment (LEDA) — レベル 2〜6
    *   組織変更管理 / Organisational change management (CIPM) — レベル 2〜6
    *   組織変革支援 / Organisational change enablement (OCEN) — レベル 4〜6
*   **SFIAスキルコード（優先／組合せ）**: ORDI, JADN, OFCL
*   **SFIAスキルコード（追加検討）**: WFPL, RLMT, LEDA, CIPM, OCEN

#### 13.2 Resource management practitioners（リソースマネジメント実務者）

*   **役割概要**: テクノロジーチームとプログラム全体にわたる人的リソースの計画、配分、最適化に責任を持つロール。需要予測、採用、スキルとアサインメントのマッチング、デリバリー確約を果たすための要員キャパシティ計画の支援を含む。
*   **Role description (原文)**: Roles responsible for planning, allocating and optimising people resources across technology teams and programmes. Includes forecasting demand, recruitment, matching skills to assignments, and supporting workforce capacity planning to ensure delivery commitments can be met.
*   **代表的な職務名 (Example Job Titles)**: Resource Manager, Resource Analyst, Workforce Planning Manager, Workforce Planner, Organisation design practitioners
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   リソーシング / Resourcing (RESC) — レベル 2〜6
    *   要員計画 / Workforce planning (WFPL) — レベル 4〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   コンピテンシ評価 / Competency assessment (LEDA) — レベル 2〜6
    *   契約管理 / Contract management (ITCM) — レベル 2〜7
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
    *   職務分析と設計 / Job analysis and design (JADN) — レベル 3〜5
    *   BI / Business intelligence (BINT) — レベル 2〜5
    *   データ分析 / Data analytics (DAAN) — レベル 2〜7
*   **SFIAスキルコード（優先／組合せ）**: RESC, WFPL, RLMT
*   **SFIAスキルコード（追加検討）**: LEDA, ITCM, SUPP, JADN, BINT, DAAN

#### 13.3 Workforce planning practitioners（要員計画実務者）

*   **役割概要**: 適切なスキルを持つ適切な人材を適切なタイミングで確保するために、要員構成、能力パイプライン、後継者ニーズ、将来必要となるスキル要件を分析・計画することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for analysing and planning workforce composition, capability pipelines, succession needs, and future skills requirements to ensure organisations have the right people, with the right skills, at the right time.
*   **代表的な職務名 (Example Job Titles)**: Workforce Planner, Senior Workforce Planner, Workforce Planning Manager, Workforce Director, Workforce Adviser, Senior Workforce Adviser, Workforce Data Analyst, Workforce Specialist, Workforce Intelligence Analyst, Capability Planning Manager
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   要員計画 / Workforce planning (WFPL) — レベル 4〜6
    *   ビジネス状況分析 / Business situation analysis (BUSA) — レベル 2〜6
    *   BI / Business intelligence (BINT) — レベル 2〜5
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   組織計画と実装 / Organisation design and implementation (ORDI) — レベル 3〜7
    *   組織調整 / Organisational facilitation (OFCL) — レベル 4〜6
    *   リソーシング / Resourcing (RESC) — レベル 2〜6
    *   組織変更管理 / Organisational change management (CIPM) — レベル 2〜6
    *   最先端技術モニタリング / Emerging technology monitoring (EMRG) — レベル 4〜6
    *   データ分析 / Data analytics (DAAN) — レベル 2〜7
    *   予算編成と予測 / Budgeting and forecasting (BUDF) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: WFPL, BUSA, BINT, RLMT
*   **SFIAスキルコード（追加検討）**: ORDI, OFCL, RESC, CIPM, EMRG, DAAN, BUDF

---

### ロールファミリー 14: Information and Cyber Security Role Family（情報・サイバーセキュリティ）[7ロール]

#### 14.1 Incident management practitioners（インシデントマネジメント実務者）

*   **役割概要**: セキュリティインシデントの悪影響を最小化し、可能な限り迅速に通常のサービス運用を回復するために必要なサービスの分析、設計、管理、提供に責任を持つロール。
*   **Role description (原文)**: Roles responsible for analysing, designing, managing and delivering the services required to minimise the negative impact of security incidents and restoring normal service operation as quickly as possible.
*   **代表的な職務名 (Example Job Titles)**: Incident Analyst, Incident Manager, Major Incident Manager, Lead Incident Manager, Cyber Incident Manager
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   インシデント管理 / Incident management (USUP) — レベル 1〜6
    *   セキュリテイ運用 / Security operations (SCAD) — レベル 1〜6
    *   デジタルフォレンジック / Digital forensics (DGFS) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   継続管理 / Continuity management (COPL) — レベル 2〜6
    *   情報セキュリティ / Information security (SCTY) — レベル 2〜7
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   BI / Business intelligence (BINT) — レベル 2〜5
*   **SFIAスキルコード（優先／組合せ）**: USUP, SCAD, DGFS
*   **SFIAスキルコード（追加検討）**: COPL, SCTY, TEST, SUPP, RLMT, METL, BINT

#### 14.2 Penetration testing practitioners（ペネトレーションテスト実務者）

*   **役割概要**: 認可された攻撃的セキュリティテストを通じて、セキュリティ脆弱性を特定、評価、報告することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for identifying, assessing, and reporting security vulnerabilities through authorised offensive security testing.
*   **代表的な職務名 (Example Job Titles)**: Penetration Tester, Senior Penetration Tester, Lead Penetration Tester, Vulnerability Analyst, Vulnerability Assessment Specialist, Cyber Security Assessor, Security Consultant (Penetration Testing), Ethical Hacker, Red Team Analyst, Application Security Tester
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   侵入テスト / Penetration testing (PENT) — レベル 2〜6
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
    *   品質保証 / Quality assurance (QUAS) — レベル 2〜6
    *   ユーザーエクスペリエンス評価 / User experience evaluation (USEV) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   プロセステスト / Process testing (PRTS) — レベル 1〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   システムおよびソフトウェアライフサイクルエンジニアリング / Systems and software lifecycle engineering (SLEN) — レベル 3〜7
    *   システム開発管理 / Systems development management (DLMG) — レベル 4〜7
    *   デジタルフォレンジック / Digital forensics (DGFS) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: PENT, NFTS, TEST, QUAS, USEV
*   **SFIAスキルコード（追加検討）**: PRTS, METL, SLEN, DLMG, DGFS

#### 14.3 Security architecture practitioners（セキュリティアーキテクチャ実務者）

*   **役割概要**: システム、アプリケーション、ネットワーク、データを保護するためのセキュリティ統制、パターン、アーキテクチャを設計・仕様化し、技術基盤全体にセキュリティ・バイ・デザインを組み込むことに責任を持つロール。
*   **Role description (原文)**: Roles responsible for designing and specifying security controls, patterns, and architectures to protect systems, applications, networks, and data, ensuring security is embedded by design across the technology estate.
*   **代表的な職務名 (Example Job Titles)**: Security Architect, Senior Security Architect, Lead Security Architect, Principal Security Architect, Cloud Security Architect, Cyber Security Architect, Enterprise Security Architect, Information Security Architect
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   情報セキュリティ / Information security (SCTY) — レベル 2〜7
    *   ソリューションアーキテクチャ / Solution architecture (ARCH) — レベル 4〜6
    *   エンタープライズとビジネスのアーキテクチャー / Enterprise and business architecture (STPL) — レベル 5〜7
    *   最先端技術モニタリング / Emerging technology monitoring (EMRG) — レベル 4〜6
    *   専門家の助言 / Specialist advice (TECH) — レベル 4〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   情報保証 / Information assurance (INAS) — レベル 2〜7
    *   システム設計 / Systems design (DESN) — レベル 2〜6
    *   ネットワーク設計 / Network design (NTDS) — レベル 2〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   リスク管理 / Risk management (BURM) — レベル 2〜7
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   脆弱性評価 / Vulnerability assessment (VUAS) — レベル 2〜5
*   **SFIAスキルコード（優先／組合せ）**: SCTY, ARCH, STPL, EMRG, TECH
*   **SFIAスキルコード（追加検討）**: INAS, DESN, NTDS, RLMT, BURM, REQM, VUAS

#### 14.4 Security leadership, strategy and management（セキュリティ・リーダーシップ／戦略／マネジメント）

*   **役割概要**: 情報・サイバーセキュリティの戦略、方針、プログラムの策定、統治、実行を主導することに責任を持つロール。セキュリティ文化の醸成、セキュリティ投資の管理、リスク・コンプライアンス・運用セキュリティ機能全体にわたるリーダーシップの提供を含む。
*   **Role description (原文)**: Roles responsible for leading the development, governance and execution of information and cyber security strategies, policies and programmes. Includes building security culture, managing security investment, and providing leadership across risk, compliance and operational security functions.
*   **代表的な職務名 (Example Job Titles)**: Chief Information Security Officer CISO, Information security manager, Security architect, Cloud Security Architect, Information security analyst, Cyber security manager, Cyber security governance manager, Cyber security analyst
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   情報セキュリティ / Information security (SCTY) — レベル 2〜7
    *   ガバナンス / Governance (GOVN) — レベル 6〜7
    *   リスク管理 / Risk management (BURM) — レベル 2〜7
    *   情報管理 / Information management (IRMG) — レベル 3〜7
    *   情報保証 / Information assurance (INAS) — レベル 2〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
    *   エンタープライズとビジネスのアーキテクチャー / Enterprise and business architecture (STPL) — レベル 5〜7
    *   測定 / Measurement (MEAS) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: SCTY, GOVN, BURM, IRMG, INAS, RLMT
*   **SFIAスキルコード（追加検討）**: OCDV, STPL, MEAS

#### 14.5 Security operations（セキュリティオペレーション）

*   **役割概要**: セキュリティ方針と手順の日常的な実行に責任を持つロール。監視ツールを用いて脅威とインシデントを特定する。
*   **Role description (原文)**: Roles responsible for day to day execution of security policies and procedures. Using monitoring tools to identify threats and incidents.
*   **代表的な職務名 (Example Job Titles)**: Cyber Security Technician, Information Security Technician, Security Operations Manager, Infrastructure Specialist, Operations Support Analyst, Security Operations Centre (SOC) Service Desk Analyst, Security Operations Centre (SOC) Analyst
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   ID とアクセス管理 / Identity and access management (IAMT) — レベル 1〜6
    *   セキュリテイ運用 / Security operations (SCAD) — レベル 1〜6
    *   インフラ運用 / Infrastructure operations (ITOP) — レベル 1〜5
    *   インシデント管理 / Incident management (USUP) — レベル 1〜6
    *   ネットワークサポート / Network support (NTAS) — レベル 1〜5
    *   システムソフトウェア管理 / System software administration (SYSP) — レベル 2〜5
    *   情報セキュリティ / Information security (SCTY) — レベル 2〜7
    *   資産管理 / Asset management (ASMG) — レベル 2〜6
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
    *   テクノロジサービス管理 / Technology service management (ITMG) — レベル 5〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   測定 / Measurement (MEAS) — レベル 2〜6
    *   専門家の助言 / Specialist advice (TECH) — レベル 4〜6
    *   知識管理 / Knowledge management (KNOW) — レベル 2〜7
    *   ソフトウェア構成 / Software configuration (PORT) — レベル 2〜6
    *   システム導入と撤去 / Systems installation and removal (HSIN) — レベル 1〜5
    *   問題管理 / Problem management (PBMG) — レベル 2〜5
    *   施設管理 / Facilities management (DCMA) — レベル 2〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   リスク管理 / Risk management (BURM) — レベル 2〜7
    *   侵入テスト / Penetration testing (PENT) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: IAMT, SCAD, ITOP, USUP, NTAS, SYSP, SCTY, ASMG, SUPP, ITMG
*   **SFIAスキルコード（追加検討）**: MEAS, TECH, KNOW, PORT, HSIN, PBMG, DCMA, RLMT, BURM, PENT

#### 14.6 Security risk management, audit and compliance（セキュリティリスク管理・監査・コンプライアンス）

*   **役割概要**: リスクを評価し、セキュリティのシステムと運用が組織および規制の要件に適合していることを確保することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for assessing risk and ensuring security systems and operations comply with organisational and regulatory requirements.
*   **代表的な職務名 (Example Job Titles)**: IT auditor, Info sec compliance consultant, Security assessment auditor, Audit manager, Security leadership, strategy and management
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   情報およびデータコンプライアンス / Information and data compliance (PEDP) — レベル 4〜6
    *   情報保証 / Information assurance (INAS) — レベル 2〜7
    *   リスク管理 / Risk management (BURM) — レベル 2〜7
    *   プロセステスト / Process testing (PRTS) — レベル 1〜6
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
    *   監査 / Audit (AUDT) — レベル 2〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   コンサルタント業務 / Consultancy (CNSL) — レベル 4〜7
    *   測定 / Measurement (MEAS) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: PEDP, INAS, BURM, PRTS, TEST, AUDT
*   **SFIAスキルコード（追加検討）**: CNSL, MEAS

#### 14.7 Vulnerability analysis practitioners（脆弱性分析実務者）

*   **役割概要**: 脆弱性スキャンおよびセキュリティアセスメント活動を通じて、セキュリティ脆弱性を特定、評価、報告することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for identifying, assessing, and reporting security vulnerabilities through vulnerability scanning, and security assessment activities.
*   **代表的な職務名 (Example Job Titles)**: Security Assessment Analyst, Vulnerability Analyst, Systems Vulnerability Specialist, IT Security Assessor, Cybersecurity Assessment Engineer, Senior Vulnerability Management Analyst, Cyber Defense Analyst, Network Security Evaluator, Cyber Risk Assessor, Security Configuration Analyst.
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   脆弱性評価 / Vulnerability assessment (VUAS) — レベル 2〜5
    *   侵入テスト / Penetration testing (PENT) — レベル 2〜6
    *   測定 / Measurement (MEAS) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   コンテンツデザインとオーサリング / Content design and authoring (INCA) — レベル 1〜6
    *   リスク管理 / Risk management (BURM) — レベル 2〜7
    *   監査 / Audit (AUDT) — レベル 2〜7
    *   情報セキュリティ / Information security (SCTY) — レベル 2〜7
*   **SFIAスキルコード（優先／組合せ）**: VUAS, PENT, MEAS
*   **SFIAスキルコード（追加検討）**: INCA, BURM, AUDT, SCTY

---

### ロールファミリー 15: Learning & Development Role Family（学習・人材開発）[2ロール]

#### 15.1 Learning & development (L&D) practitioners（学習・人材開発実務者）

*   **役割概要**: 人々のスキル、知識、行動、コンピテンシーを高める活動の分析、設計、実施、管理に責任を持つロール。通常は個人のパフォーマンス、貢献、インパクト、エンプロイアビリティの向上を目的とする。
*   **Role description (原文)**: Roles responsible for analysing, designing, delivering and managing activities to develop people's skills, knowledge, behaviours and competencies - typically to improve individual performance, contribution, impact and employability.
*   **代表的な職務名 (Example Job Titles)**: L&D Manager, Chief Learning Officer, Head of L&D, L&D Consultant, Learning and performance consultant, L&D administrator, Trainer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   学習と能力開発の管理 / Learning and development management (ETMG) — レベル 2〜7
    *   学習の提供 / Learning delivery (ETDL) — レベル 2〜5
    *   学習設計と能力開発 / Learning design and development (TMCR) — レベル 2〜5
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   測定 / Measurement (MEAS) — レベル 2〜6
    *   コンテンツ公開 / Content publishing (ICPM) — レベル 1〜6
    *   コンテンツデザインとオーサリング / Content design and authoring (INCA) — レベル 1〜6
*   **SFIAスキルコード（優先／組合せ）**: ETMG, ETDL, TMCR
*   **SFIAスキルコード（追加検討）**: METL, MEAS, ICPM, INCA

#### 15.2 Teaching practitioners（教育実務者）

*   **役割概要**: 学校、カレッジ、大学などの公式な教育の場で他者を教えることに責任を持つロール。
*   **Role description (原文)**: Roles responsible for teaching others in a formal education context, such as at schools, colleges or universities.
*   **代表的な職務名 (Example Job Titles)**: Teacher, Lecturer, Department Head, Programme Director, Chair of Examiners, Subject Lead, Trainee Teacher
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   指導 / Teaching (TEAC) — レベル 2〜7
    *   主体形成 / Subject formation (SUBF) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   学習の提供 / Learning delivery (ETDL) — レベル 2〜5
    *   学習設計と能力開発 / Learning design and development (TMCR) — レベル 2〜5
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   フォーマルリサーチ / Formal research (RSCH) — レベル 2〜6
    *   専門家の助言 / Specialist advice (TECH) — レベル 4〜6
*   **SFIAスキルコード（優先／組合せ）**: TEAC, SUBF
*   **SFIAスキルコード（追加検討）**: ETDL, TMCR, METL, RSCH, TECH

---

### ロールファミリー 16: Product Management Role Family（プロダクトマネジメント）[2ロール]

#### 16.1 Product management practitioners（プロダクトマネジメント実務者）

*   **役割概要**: プロダクト・サービスのライフサイクル全体にわたり、戦略、ロードマップ、デリバリーを定義、開発、管理し、ユーザーニーズ、ビジネス目標、技術的実現可能性のバランスを取ることに責任を持つロール。
*   **Role description (原文)**: Roles responsible for defining, developing, and managing the strategy, roadmap, and delivery of products and services throughout their lifecycle, balancing user needs with business goals and technical feasibility.
*   **代表的な職務名 (Example Job Titles)**: Product Manager, Senior Product Manager, Lead Product Manager, Head of Product, Principal Product Manager, Group Product Manager, Chief Product Officer, Product Owner, Director of Product Management, Digital Product Manager
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   製品管理 / Product management (PROD) — レベル 2〜6
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   実現可能性アセスメント / Feasibility assessment (FEAS) — レベル 2〜6
    *   測定 / Measurement (MEAS) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   デリバリー管理 / Delivery management (DEMG) — レベル 3〜6
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   財務分析 / Financial analysis (FIAN) — レベル 2〜6
    *   利益管理 / Benefits management (BENM) — レベル 3〜6
    *   カスタマーエクスペリエンス / Customer experience (CEXP) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: PROD, REQM, RLMT, FEAS, MEAS
*   **SFIAスキルコード（追加検討）**: DEMG, DEMM, FIAN, BENM, CEXP

#### 16.2 Service ownership practitioners（サービスオーナーシップ実務者）

*   **役割概要**: ユーザー成果、財務的持続性、運用適合性、サービスライフサイクルのガバナンスを含め、特定サービスの総合的なパフォーマンス、品質、継続的改善に説明責任を負うロール。
*   **Role description (原文)**: Roles accountable for the overall performance, quality, and continuous improvement of a defined service, including user outcomes, financial sustainability, operational fitness, and service lifecycle governance.
*   **代表的な職務名 (Example Job Titles)**: Service Owner, Service Manager, Senior Service Owner, Head of Service, Service Acceptance Analyst, Service Readiness Manager, Service Portfolio Owner
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   サービスレベル管理 / Service level management (SLMO) — レベル 2〜7
    *   サービスの受入れ / Service acceptance (SEAC) — レベル 3〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   財務管理 / Financial management (FMIT) — レベル 4〜6
    *   予算編成と予測 / Budgeting and forecasting (BUDF) — レベル 2〜6
    *   測定 / Measurement (MEAS) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   BI / Business intelligence (BINT) — レベル 2〜5
    *   利益管理 / Benefits management (BENM) — レベル 3〜6
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
    *   品質管理 / Quality management (QUMG) — レベル 2〜7
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
*   **SFIAスキルコード（優先／組合せ）**: SLMO, SEAC, RLMT, FMIT, BUDF, MEAS
*   **SFIAスキルコード（追加検討）**: BINT, BENM, SUPP, QUMG, DEMM

---

### ロールファミリー 17: Project Delivery Role Family（プロジェクトデリバリー）[2ロール]

#### 17.1 Project delivery practice management（プロジェクトデリバリー・プラクティス管理）

*   **役割概要**: プロジェクトデリバリーの専門人材およびデリバリー能力の統率、管理、育成、配置に責任を持つロール。
*   **Role description (原文)**: Roles responsible for leading, managing, developing and deploying project delivery professionals and project delivery capabilities.
*   **代表的な職務名 (Example Job Titles)**: Project Delivery Practice Leader, Head of Project Delivery, Head of Project & Programme Management, Project Director, Programme Director, Portfolio Director
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   リソーシング / Resourcing (RESC) — レベル 2〜6
    *   専門性開発 / Professional development (PDSV) — レベル 4〜6
    *   パフォーマンス管理 / Performance management (PEMT) — レベル 4〜6
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
    *   従業員経験 / Employee experience (EEXP) — レベル 4〜6
    *   知識管理 / Knowledge management (KNOW) — レベル 2〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   コンピテンシ評価 / Competency assessment (LEDA) — レベル 2〜6
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   学習設計と能力開発 / Learning design and development (TMCR) — レベル 2〜5
    *   品質管理 / Quality management (QUMG) — レベル 2〜7
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
*   **SFIAスキルコード（優先／組合せ）**: RESC, PDSV, PEMT, OCDV, EEXP, KNOW, RLMT
*   **SFIAスキルコード（追加検討）**: LEDA, DEMM, TMCR, QUMG, SUPP

#### 17.2 Project delivery practitioners（プロジェクトデリバリー実務者）

*   **役割概要**: プロジェクト、プログラム、ポートフォリオを納期・コスト・品質の範囲内で計画、管理、遂行することに責任を持つロール。スコープの定義、リスクと依存関係の管理、ステークホルダー横断でのリソース調整を含む。構造化手法またはアジャイル手法を適用してビジネス目標を達成し、便益を実現する。
*   **Role description (原文)**: Roles responsible for planning, managing and delivering projects, programmes and portfolios to time, cost and quality. Includes defining scope, managing risks and dependencies, and coordinating resources across stakeholder groups. Involves applying structured or agile delivery methods to achieve business objectives and realise benefits.
*   **代表的な職務名 (Example Job Titles)**: Programme Manager, Programme Director, Portfolio Manager, Project Manager, Project Analyst, Project Office Manager, Project Office Analyst, PMO Analyst, PMO Manager, Project Director, Portfolio Director
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   デリバリー管理 / Delivery management (DEMG) — レベル 3〜6
    *   プロジェクト管理 / Project management (PRMG) — レベル 4〜7
    *   プログラム管理 / Programme management (PGMG) — レベル 6〜7
    *   ポートフォリオ管理 / Portfolio management (POMG) — レベル 5〜7
    *   ポートフォリオ、プログラムとプロジェクトのサポート / Portfolio, programme and project support (PROF) — レベル 2〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   利益管理 / Benefits management (BENM) — レベル 3〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   財務管理 / Financial management (FMIT) — レベル 4〜6
    *   組織変更管理 / Organisational change management (CIPM) — レベル 2〜6
    *   情報システムの調整 / Information systems coordination (ISCO) — レベル 6〜7
    *   投資評価 / Investment appraisal (INVA) — レベル 4〜6
    *   測定 / Measurement (MEAS) — レベル 2〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: DEMG, PRMG, PGMG, POMG, PROF, RLMT, BENM
*   **SFIAスキルコード（追加検討）**: DEMM, FMIT, CIPM, ISCO, INVA, MEAS, METL

---

### ロールファミリー 18: Service Management Role Family（サービスマネジメント）[5ロール]

#### 18.1 IT Service designer（ITサービスデザイナー）

*   **役割概要**: ビジネス要件を満たすITサービス、サービスモデル、およびそれを支える運用プロセスを設計することに責任を持つロール。サービスアーキテクチャ、運用プロセス、サポートモデル、サービス性能指標を定義する。
*   **Role description (原文)**: Roles responsible for designing IT services, service models and supporting operational processes to meet business requirements. They define service architecture, operational processes, support models and service performance measures.
*   **代表的な職務名 (Example Job Titles)**: IT Service Designer, Service Design Manager, IT Service Architect, Service Transition Designer, Service Catalogue Designer, Service Process Designer, Service Model Designer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   サービスレベル管理 / Service level management (SLMO) — レベル 2〜7
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   ビジネスプロセスの改善 / Business process improvement (BPRE) — レベル 2〜7
    *   可用性管理 / Availability management (AVMT) — レベル 3〜6
    *   キャパシティ管理 / Capacity management (CPMG) — レベル 2〜6
    *   サービスカタログ管理 / Service catalogue management (SCMG) — レベル 2〜5
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   ビジネスモデリング / Business modelling (BSMO) — レベル 2〜6
    *   ビジネス状況分析 / Business situation analysis (BUSA) — レベル 2〜6
    *   利益管理 / Benefits management (BENM) — レベル 3〜6
    *   ソリューションアーキテクチャ / Solution architecture (ARCH) — レベル 4〜6
*   **SFIAスキルコード（優先／組合せ）**: SLMO, REQM, BPRE, AVMT, CPMG, SCMG
*   **SFIAスキルコード（追加検討）**: BSMO, BUSA, BENM, ARCH

#### 18.2 Service desk practitioners（サービスデスク実務者）

*   **役割概要**: 利用者への一次・二次テクニカルサポートの提供、インシデントのトリアージと解決、サービス要求の管理を行い、テクノロジーサービスの主たる窓口として利用者満足を維持することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for providing first and second line technical support to users, triaging and resolving incidents, managing service requests, and maintaining user satisfaction as the primary point of contact for technology services.
*   **代表的な職務名 (Example Job Titles)**: Service Desk Analyst, IT Support Analyst, Helpdesk Analyst, Service Desk Agent, Service Desk Officer, Service Desk Team Lead, Service desk manager, Technical Support Analyst, End User Support Specialist, ICT Support Officer, Service Centre Analyst, Desktop Support Officer, Service Desk Technician, Tech Bar Analyst, IT concierge
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   インシデント管理 / Incident management (USUP) — レベル 1〜6
    *   顧客サービスサポート / Customer service support (CSMG) — レベル 1〜6
    *   問題管理 / Problem management (PBMG) — レベル 2〜5
    *   知識管理 / Knowledge management (KNOW) — レベル 2〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   ID とアクセス管理 / Identity and access management (IAMT) — レベル 1〜6
    *   測定 / Measurement (MEAS) — レベル 2〜6
    *   サービスレベル管理 / Service level management (SLMO) — レベル 2〜7
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
    *   品質管理 / Quality management (QUMG) — レベル 2〜7
*   **SFIAスキルコード（優先／組合せ）**: USUP, CSMG, PBMG, KNOW, RLMT
*   **SFIAスキルコード（追加検討）**: IAMT, MEAS, SLMO, METL, SUPP, QUMG

#### 18.3 Service introduction practitioners（サービス導入実務者）

*   **役割概要**: 新規または変更されたサービスの運用環境への導入を計画・管理することに責任を持つロール。サービスが効果的にサポートされるよう、サービスレディネス、運用受入、移行活動を調整する。
*   **Role description (原文)**: Roles responsible for planning and managing the introduction of new or changed services into operational environments. They coordinate service readiness, operational acceptance and transition activities to ensure services can be supported effectively.
*   **代表的な職務名 (Example Job Titles)**: Service Introduction Manager, Service Transition Manager, Service Acceptance Manager
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   サービスの受入れ / Service acceptance (SEAC) — レベル 3〜6
    *   サービスレベル管理 / Service level management (SLMO) — レベル 2〜7
    *   変更コントロール / Change control (CHMG) — レベル 2〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   リリース管理 / Release management (RELM) — レベル 2〜6
    *   品質管理 / Quality management (QUMG) — レベル 2〜7
    *   組織変更管理 / Organisational change management (CIPM) — レベル 2〜6
    *   サービスカタログ管理 / Service catalogue management (SCMG) — レベル 2〜5
    *   知識管理 / Knowledge management (KNOW) — レベル 2〜7
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
*   **SFIAスキルコード（優先／組合せ）**: SEAC, SLMO, CHMG, RLMT
*   **SFIAスキルコード（追加検討）**: RELM, QUMG, CIPM, SCMG, KNOW, SUPP

#### 18.4 Service management architecture practitioners（サービスマネジメント・アーキテクチャ実務者）

*   **役割概要**: サービスがどのように提供・管理されるかについてのアーキテクチャとオペレーティングモデルを定義することに責任を持つロール。ビジネス目標、テクノロジー戦略、組織のオペレーティングモデルとの整合を確保するため、サービスフレームワーク、サービスモデル、支援能力を設計する。
*   **Role description (原文)**: Roles responsible for defining the architecture and operating model for how services are delivered and managed. They design service frameworks, service models and supporting capabilities to ensure alignment with business objectives, technology strategies and organisational operating models.
*   **代表的な職務名 (Example Job Titles)**: Service Architect, Service Tooling Architect, Service Model Architect, Service Platform Architect
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   エンタープライズとビジネスのアーキテクチャー / Enterprise and business architecture (STPL) — レベル 5〜7
    *   サービスレベル管理 / Service level management (SLMO) — レベル 2〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   ポートフォリオ管理 / Portfolio management (POMG) — レベル 5〜7
    *   可用性管理 / Availability management (AVMT) — レベル 3〜6
    *   キャパシティ管理 / Capacity management (CPMG) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   データ分析 / Data analytics (DAAN) — レベル 2〜7
    *   最先端技術モニタリング / Emerging technology monitoring (EMRG) — レベル 4〜6
*   **SFIAスキルコード（優先／組合せ）**: STPL, SLMO, RLMT, REQM, POMG, AVMT, CPMG
*   **SFIAスキルコード（追加検討）**: METL, DEMM, DAAN, EMRG

#### 18.5 Service operations practitioners（サービスオペレーション実務者）

*   **役割概要**: テクノロジーの運用サービスを管理・提供し、継続的に改善することに責任を持つロール。サービス性能の監視、インシデントと問題の管理、合意されたサービスレベルの達成確保を含む。チーム横断で調整し、サービスの安定性維持と運用効率の向上を推進する。
*   **Role description (原文)**: Roles responsible for managing, delivering and continuously improving technology operational services. Includes monitoring service performance, managing incidents and problems, and ensuring services meet agreed levels. Involves coordinating across teams to maintain service stability and drive operational efficiency.
*   **代表的な職務名 (Example Job Titles)**: Service Desk Analyst, Service Desk Manager, Service Desk Lead, Problem Analyst, Problem Manager, Service Operations Manager, Identity & Access Management (IAM) Analyst, Customer Service Manager, Customer Engagement Manager, Service Data Analyst, Service Supplier Manager, Service Performance Manager
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   ID とアクセス管理 / Identity and access management (IAMT) — レベル 1〜6
    *   資産管理 / Asset management (ASMG) — レベル 2〜6
    *   変更コントロール / Change control (CHMG) — レベル 2〜6
    *   構成管理 / Configuration management (CFMG) — レベル 2〜6
    *   問題管理 / Problem management (PBMG) — レベル 2〜5
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   セキュリテイ運用 / Security operations (SCAD) — レベル 1〜6
    *   サービスレベル管理 / Service level management (SLMO) — レベル 2〜7
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   BI / Business intelligence (BINT) — レベル 2〜5
    *   ビジネス状況分析 / Business situation analysis (BUSA) — レベル 2〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   継続管理 / Continuity management (COPL) — レベル 2〜6
    *   アプリケーションサポート / Application support (ASUP) — レベル 2〜5
*   **SFIAスキルコード（優先／組合せ）**: IAMT, ASMG, CHMG, CFMG, PBMG, RLMT, SCAD, SLMO, SUPP
*   **SFIAスキルコード（追加検討）**: BINT, BUSA, METL, COPL, ASUP

---

### ロールファミリー 19: Software Engineering Role Family（ソフトウェアエンジニアリング）[2ロール]

#### 19.1 Software engineering practice management（ソフトウェアエンジニアリング・プラクティス管理）

*   **役割概要**: ソフトウェアエンジニアおよびソフトウェアエンジニアリング能力の統率、管理、育成、配置に責任を持つロール。
*   **Role description (原文)**: Roles responsible for leading, managing, developing and deploying software engineers and software engineering capabilities.
*   **代表的な職務名 (Example Job Titles)**: Engineering Manager, Senior Engineering Manager, Director of Engineering, Senior Director of Engineering, VP of Engineering, Senior VP of Engineering
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   システム開発管理 / Systems development management (DLMG) — レベル 4〜7
    *   プロジェクト管理 / Project management (PRMG) — レベル 4〜7
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
    *   品質管理 / Quality management (QUMG) — レベル 2〜7
    *   安全性評価 / Safety assessment (SFAS) — レベル 4〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   測定 / Measurement (MEAS) — レベル 2〜6
    *   品質保証 / Quality assurance (QUAS) — レベル 2〜6
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   リソーシング / Resourcing (RESC) — レベル 2〜6
    *   パフォーマンス管理 / Performance management (PEMT) — レベル 4〜6
    *   従業員経験 / Employee experience (EEXP) — レベル 4〜6
    *   専門性開発 / Professional development (PDSV) — レベル 4〜6
    *   知識管理 / Knowledge management (KNOW) — レベル 2〜7
    *   学習設計と能力開発 / Learning design and development (TMCR) — レベル 2〜5
    *   コンピテンシ評価 / Competency assessment (LEDA) — レベル 2〜6
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
*   **SFIAスキルコード（優先／組合せ）**: DLMG, PRMG, OCDV, QUMG, SFAS
*   **SFIAスキルコード（追加検討）**: MEAS, QUAS, DEMM, RESC, PEMT, EEXP, PDSV, KNOW, TMCR, LEDA, RLMT

#### 19.2 Software engineering practitioners（ソフトウェアエンジニアリング実務者）

*   **役割概要**: ソフトウェアの開発、運用、保守に対して体系的で規律ある定量化可能なアプローチを適用すること（すなわちソフトウェアへの工学の適用）に責任を持つロール。
*   **Role description (原文)**: Roles responsible for the application of a systematic, disciplined, quantifiable approach to the development, operation, and maintenance of software (i.e. the application of engineering to software).
*   **代表的な職務名 (Example Job Titles)**: Software Engineer, Principal Software Engineer, Senior Software Engineer, Software Development Engineer, Cloud Software Engineer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   プログラミング/ソフトウェア開発 / Programming/software development (PROG) — レベル 2〜6
    *   リアルタイム/組込みシステム開発 / Real-time/embedded systems development (RESD) — レベル 2〜6
    *   安全工学 / Safety engineering (SFEN) — レベル 2〜6
    *   要件定義と管理 / Requirements definition and management (REQM) — レベル 2〜6
    *   ソフトウェア設計 / Software design (SWDN) — レベル 2〜6
    *   構成管理 / Configuration management (CFMG) — レベル 2〜6
    *   システム統合と構築 / Systems integration and build (SINT) — レベル 2〜6
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   アプリケーションサポート / Application support (ASUP) — レベル 2〜5
    *   測定 / Measurement (MEAS) — レベル 2〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   品質保証 / Quality assurance (QUAS) — レベル 2〜6
    *   システム設計 / Systems design (DESN) — レベル 2〜6
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
*   **SFIAスキルコード（優先／組合せ）**: PROG, RESD, SFEN, REQM, SWDN, CFMG, SINT, TEST
*   **SFIAスキルコード（追加検討）**: ASUP, MEAS, METL, QUAS, DESN, NFTS

---

### ロールファミリー 20: Technology Executive Role Family（テクノロジーエグゼクティブ）[4ロール]

#### 20.1 Chief Data Officer（最高データ責任者）

*   **役割概要**: AI・アナリティクス能力を含め、組織のデータ戦略、データガバナンス、戦略的・商業的資産としてのデータ活用に説明責任を負う経営リーダーシップ・ロール。
*   **Role description (原文)**: Executive leadership role with accountability for the organisation's data strategy, data governance, and the exploitation of data as a strategic and commercial asset, including AI and analytics capability.
*   **代表的な職務名 (Example Job Titles)**: Chief Data Officer, CDO, Head of Data, Director of Data, VP of Data, Chief Analytics Officer, Head of Data and Analytics, Chief Data and Analytics Officer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   データ管理 / Data management (DATM) — レベル 2〜6
    *   ガバナンス / Governance (GOVN) — レベル 6〜7
    *   エンタープライズとビジネスのアーキテクチャー / Enterprise and business architecture (STPL) — レベル 5〜7
    *   データ分析 / Data analytics (DAAN) — レベル 2〜7
    *   情報システムの調整 / Information systems coordination (ISCO) — レベル 6〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   イノベーション・マネジメント / Innovation management (INOV) — レベル 5〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   リスク管理 / Risk management (BURM) — レベル 2〜7
    *   テクノロジサービス管理 / Technology service management (ITMG) — レベル 5〜7
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
    *   情報およびデータコンプライアンス / Information and data compliance (PEDP) — レベル 4〜6
    *   人工知能 (AI) とデータ倫理 / Artificial intelligence (AI) and data ethics (AIDE) — レベル 3〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: DATM, GOVN, STPL, DAAN, ISCO
*   **SFIAスキルコード（追加検討）**: INOV, RLMT, BURM, ITMG, OCDV, PEDP, AIDE, METL

#### 20.2 Chief Information Officer（最高情報責任者）

*   **役割概要**: IT戦略、投資、ガバナンスが組織のビジネス目標と整合しそれを実現することを確保する、情報技術機能に対する戦略的な説明責任を負う経営リーダーシップ・ロール。
*   **Role description (原文)**: Executive leadership role with strategic accountability for the information technology function, ensuring IT strategy, investment, and governance align with and enable the organisation's business objectives.
*   **代表的な職務名 (Example Job Titles)**: Chief Information Officer, CIO, Head of IT, IT Director, Director of Information Technology, Director of IT, VP of Information Technology
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   サービスレベル管理 / Service level management (SLMO) — レベル 2〜7
    *   戦略企画 / Strategic planning (ITSP) — レベル 4〜7
    *   情報システムの調整 / Information systems coordination (ISCO) — レベル 6〜7
    *   情報管理 / Information management (IRMG) — レベル 3〜7
    *   テクノロジサービス管理 / Technology service management (ITMG) — レベル 5〜7
    *   エンタープライズとビジネスのアーキテクチャー / Enterprise and business architecture (STPL) — レベル 5〜7
    *   ガバナンス / Governance (GOVN) — レベル 6〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   リスク管理 / Risk management (BURM) — レベル 2〜7
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
    *   財務管理 / Financial management (FMIT) — レベル 4〜6
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
    *   品質管理 / Quality management (QUMG) — レベル 2〜7
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   システム開発管理 / Systems development management (DLMG) — レベル 4〜7
    *   システムおよびソフトウェアライフサイクルエンジニアリング / Systems and software lifecycle engineering (SLEN) — レベル 3〜7
*   **SFIAスキルコード（優先／組合せ）**: SLMO, ITSP, ISCO, IRMG, ITMG, STPL, GOVN, RLMT
*   **SFIAスキルコード（追加検討）**: BURM, OCDV, FMIT, SUPP, QUMG, DEMM, DLMG, SLEN

#### 20.3 Chief Information Security Officer（最高情報セキュリティ責任者）

*   **役割概要**: 情報資産とテクノロジーが十分かつ適切に保護されることを確保する、組織の情報・サイバーセキュリティ戦略、プログラム、文化に説明責任を負う経営リーダーシップ・ロール。
*   **Role description (原文)**: Executive leadership role with accountability for the organisation's information and cyber security strategy, programme, and culture, ensuring information assets and technologies are adequately and proportionately protected.
*   **代表的な職務名 (Example Job Titles)**: Chief Information Security Officer, CISO, Head of Information Security, Director of Information Security, VP of Cyber Security, Head of Cyber Security, Information Security Director
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   情報セキュリティ / Information security (SCTY) — レベル 2〜7
    *   ガバナンス / Governance (GOVN) — レベル 6〜7
    *   リスク管理 / Risk management (BURM) — レベル 2〜7
    *   情報管理 / Information management (IRMG) — レベル 3〜7
    *   情報保証 / Information assurance (INAS) — レベル 2〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   エンタープライズとビジネスのアーキテクチャー / Enterprise and business architecture (STPL) — レベル 5〜7
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
    *   情報システムの調整 / Information systems coordination (ISCO) — レベル 6〜7
    *   セキュリテイ運用 / Security operations (SCAD) — レベル 1〜6
    *   ID とアクセス管理 / Identity and access management (IAMT) — レベル 1〜6
    *   測定 / Measurement (MEAS) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: SCTY, GOVN, BURM, IRMG, INAS
*   **SFIAスキルコード（追加検討）**: RLMT, STPL, OCDV, ISCO, SCAD, IAMT, MEAS

#### 20.4 Chief Technology Officer（最高技術責任者）

*   **役割概要**: テクノロジーのビジョン、イノベーション、技術的方向性に説明責任を負い、新興技術を評価・活用して組織の製品、サービス、競争優位を高める経営リーダーシップ・ロール。
*   **Role description (原文)**: Executive leadership role with accountability for technology vision, innovation, and technical direction, evaluating and exploiting emerging technologies to advance the organisation's products, services, and competitive position.
*   **代表的な職務名 (Example Job Titles)**: Chief Technology Officer, CTO, VP of Technology, Head of Technology, Director of Technology, VP Engineering, Chief Engineer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   エンタープライズとビジネスのアーキテクチャー / Enterprise and business architecture (STPL) — レベル 5〜7
    *   戦略企画 / Strategic planning (ITSP) — レベル 4〜7
    *   最先端技術モニタリング / Emerging technology monitoring (EMRG) — レベル 4〜6
    *   ガバナンス / Governance (GOVN) — レベル 6〜7
    *   システム開発管理 / Systems development management (DLMG) — レベル 4〜7
    *   専門家の助言 / Specialist advice (TECH) — レベル 4〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   イノベーション・マネジメント / Innovation management (INOV) — レベル 5〜7
    *   テクノロジサービス管理 / Technology service management (ITMG) — レベル 5〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
    *   リスク管理 / Risk management (BURM) — レベル 2〜7
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
    *   情報システムの調整 / Information systems coordination (ISCO) — レベル 6〜7
    *   財務管理 / Financial management (FMIT) — レベル 4〜6
*   **SFIAスキルコード（優先／組合せ）**: STPL, ITSP, EMRG, GOVN, DLMG, TECH
*   **SFIAスキルコード（追加検討）**: INOV, ITMG, RLMT, OCDV, BURM, SUPP, ISCO, FMIT

---

### ロールファミリー 21: Technology Infrastructure Platform Role Family（テクノロジーインフラ・プラットフォーム）[3ロール]

#### 21.1 Infrastructure engineers（インフラエンジニア）

*   **役割概要**: 現在および将来の組織ニーズを満たす、信頼性・柔軟性・拡張性・安全性・効率性の高いITインフラを提供することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for providing a reliable, flexible, scalable, secure and efficient IT infrastructure to meet current and future organisational needs.
*   **代表的な職務名 (Example Job Titles)**: Cloud Engineer, Network Specialist, Cloud Network Architect, Systems Administrator, EUC and Voice Analyst, IT Service Support Analyst, Infrastructure Technical SME, Cloud Site Reliability Engineer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   インフラストラクチャー設計 / Infrastructure design (IFDN) — レベル 2〜6
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
    *   インフラ運用 / Infrastructure operations (ITOP) — レベル 1〜5
    *   システムソフトウェア管理 / System software administration (SYSP) — レベル 2〜5
    *   システム統合と構築 / Systems integration and build (SINT) — レベル 2〜6
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
    *   ネットワーク設計 / Network design (NTDS) — レベル 2〜6
    *   ネットワークサポート / Network support (NTAS) — レベル 1〜5
    *   ストレージ管理 / Storage management (STMG) — レベル 2〜6
    *   システム導入と撤去 / Systems installation and removal (HSIN) — レベル 1〜5
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   システム設計 / Systems design (DESN) — レベル 2〜6
    *   施設管理 / Facilities management (DCMA) — レベル 2〜6
    *   構成管理 / Configuration management (CFMG) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: IFDN, TEST, ITOP, SYSP, SINT, NFTS, NTDS, NTAS, STMG, HSIN
*   **SFIAスキルコード（追加検討）**: DESN, DCMA, CFMG

#### 21.2 Infrastructure operations practitioners（インフラ運用実務者）

*   **役割概要**: テクノロジーインフラの日常的な運用、監視、保守、サポートを行い、インフラサービスの可用性、性能、継続性を確保することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for the day-to-day operation, monitoring, maintenance, and support of technology infrastructure, ensuring availability, performance, and continuity of infrastructure services.
*   **代表的な職務名 (Example Job Titles)**: Infrastructure Operations Engineer, IT Operations Engineer, Systems Administrator, Infrastructure Analyst, IT Operations Analyst, Cloud Operations Engineer, Site Reliability Engineer (Operations), Infrastructure Support Engineer, End User Computing Engineer, Operations Centre Analyst, NOC Engineer
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   インフラ運用 / Infrastructure operations (ITOP) — レベル 1〜5
    *   変更コントロール / Change control (CHMG) — レベル 2〜6
    *   構成管理 / Configuration management (CFMG) — レベル 2〜6
    *   資産管理 / Asset management (ASMG) — レベル 2〜6
    *   サービスレベル管理 / Service level management (SLMO) — レベル 2〜7
    *   継続管理 / Continuity management (COPL) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   施設管理 / Facilities management (DCMA) — レベル 2〜6
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
    *   可用性管理 / Availability management (AVMT) — レベル 3〜6
    *   システム導入と撤去 / Systems installation and removal (HSIN) — レベル 1〜5
    *   テクノロジサービス管理 / Technology service management (ITMG) — レベル 5〜7
    *   問題管理 / Problem management (PBMG) — レベル 2〜5
    *   ネットワークサポート / Network support (NTAS) — レベル 1〜5
    *   測定 / Measurement (MEAS) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: ITOP, CHMG, CFMG, ASMG, SLMO, COPL
*   **SFIAスキルコード（追加検討）**: DCMA, SUPP, AVMT, HSIN, ITMG, PBMG, NTAS, MEAS

#### 21.3 Infrastructure platform management practitioners（インフラ・プラットフォーム管理実務者）

*   **役割概要**: 現在および将来の組織ニーズを支える、信頼性と安全性の高いテクノロジーインフラの提供を管理することに責任を持つロール。
*   **Role description (原文)**: Roles responsible for managing the provision of a reliable and secure technology infrastructure to support current and future organisational needs.
*   **代表的な職務名 (Example Job Titles)**: Infrastructure Platform Owner, Cloud Service Manager, ICT Operations Manager
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   テクノロジサービス管理 / Technology service management (ITMG) — レベル 5〜7
    *   インフラ運用 / Infrastructure operations (ITOP) — レベル 1〜5
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   サービスレベル管理 / Service level management (SLMO) — レベル 2〜7
    *   契約管理 / Contract management (ITCM) — レベル 2〜7
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   インフラストラクチャー設計 / Infrastructure design (IFDN) — レベル 2〜6
    *   システムおよびソフトウェアライフサイクルエンジニアリング / Systems and software lifecycle engineering (SLEN) — レベル 3〜7
    *   施設管理 / Facilities management (DCMA) — レベル 2〜6
    *   継続管理 / Continuity management (COPL) — レベル 2〜6
*   **SFIAスキルコード（優先／組合せ）**: ITMG, ITOP, DEMM, SLMO, ITCM, SUPP
*   **SFIAスキルコード（追加検討）**: IFDN, SLEN, DCMA, COPL

---

### ロールファミリー 22: Testing Role Family（テスティング）[2ロール]

#### 22.1 Testing practice management（テスティング・プラクティス管理）

*   **役割概要**: テスターおよびテスト能力の統率、管理、育成、配置に責任を持つロール。
*   **Role description (原文)**: Roles responsible for leading, managing, developing and deploying testers and testing capabilities.
*   **代表的な職務名 (Example Job Titles)**: Testing Practice Leader, Head of Testing, Head of QA and Testing
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   システム開発管理 / Systems development management (DLMG) — レベル 4〜7
    *   パフォーマンス管理 / Performance management (PEMT) — レベル 4〜6
    *   従業員経験 / Employee experience (EEXP) — レベル 4〜6
    *   リソーシング / Resourcing (RESC) — レベル 2〜6
    *   専門性開発 / Professional development (PDSV) — レベル 4〜6
    *   知識管理 / Knowledge management (KNOW) — レベル 2〜7
    *   組織能力開発 / Organisational capability development (OCDV) — レベル 5〜7
    *   ステークホルダリレーションシップ管理 / Stakeholder relationship management (RLMT) — レベル 4〜7
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   サプライヤー管理 / Supplier management (SUPP) — レベル 2〜7
    *   需要管理 / Demand management (DEMM) — レベル 4〜6
    *   コンピテンシ評価 / Competency assessment (LEDA) — レベル 2〜6
    *   学習設計と能力開発 / Learning design and development (TMCR) — レベル 2〜5
    *   品質管理 / Quality management (QUMG) — レベル 2〜7
*   **SFIAスキルコード（優先／組合せ）**: DLMG, PEMT, EEXP, RESC, PDSV, KNOW, OCDV, RLMT
*   **SFIAスキルコード（追加検討）**: SUPP, DEMM, LEDA, TMCR, QUMG

#### 22.2 Testing practitioners（テスティング実務者）

*   **役割概要**: ソフトウェアとシステムの品質、機能性、性能を評価するためのテストの計画、設計、実行に責任を持つロール。テストアプローチの定義、欠陥の特定、エビデンスに基づく品質保証の提供を含む。
*   **Role description (原文)**: Roles responsible for planning, designing and executing tests to assess the quality, functionality and performance of software and systems. Includes defining test approaches, identifying defects, and providing evidence-based assurance.
*   **代表的な職務名 (Example Job Titles)**: Tester, Test Manager, Test Architect, Test Automation Analyst, Test Programme Manager, Test Analyst, CloudTest Analyst, Junior Tester
*   **優先的に確認すべきSFIAスキル (Look at these SFIA skills and levels first)**: 
    *   機能テスト / Functional testing (TEST) — レベル 1〜6
    *   プロセステスト / Process testing (PRTS) — レベル 1〜6
    *   品質保証 / Quality assurance (QUAS) — レベル 2〜6
    *   非機能テスト / Non-functional testing (NFTS) — レベル 1〜6
    *   手法とツール / Methods and tools (METL) — レベル 2〜6
    *   ユーザーエクスペリエンス評価 / User experience evaluation (USEV) — レベル 2〜6
*   **追加で検討すべきSFIAスキル (Other SFIA skills and levels to consider)**: 
    *   ユーザー受入テスト / User acceptance testing (BPTS) — レベル 2〜6
    *   サービスの受入れ / Service acceptance (SEAC) — レベル 3〜6
    *   プログラミング/ソフトウェア開発 / Programming/software development (PROG) — レベル 2〜6
    *   侵入テスト / Penetration testing (PENT) — レベル 2〜6
    *   リスク管理 / Risk management (BURM) — レベル 2〜7
    *   専門家の助言 / Specialist advice (TECH) — レベル 4〜6
*   **SFIAスキルコード（優先／組合せ）**: TEST, PRTS, QUAS, NFTS, METL, USEV
*   **SFIAスキルコード（追加検討）**: BPTS, SEAC, PROG, PENT, BURM, TECH

---

## 4. グローバル共通：SFIA 7段階責任レベルにおける「5つの一般的属性」評価基準（フルスケール）

若手・アシスタント（レベル1〜2）からシニア、エグゼクティブレベル（レベル3〜7）までのキャリアパスを公正にアセスメント・評価するための、グローバル共通の5つの一般的属性（汎用属性：Generic attributes）のフルスケール定義です。

| 一般的属性 (Generic Attributes) | レベル1：初学 (Follow) | レベル2：実務見習い (Assist) | レベル3：自立適用 (Apply) | レベル4：有効化 (Enable) | レベル5：指導・影響 (Ensure/Advise) | レベル6：主導・影響 (Initiate/Influence) | レベル7：最上位（主導・戦略立案：Set Strategy/Inspire） |
|---|---|---|---|---|---|---|---|
| **自律性** (Autonomy) | 定常的・定型的な作業を、厳密かつ緊密な監督の下で自律して実行する。 | 上位者の明確な計画、指導、レビューを受けながら自立して作業を遂行する。主体的に進捗を報告する。 | 限定的な指示の下で自律的に業務を遂行する。進捗や問題点を自発的に整理し、報告する。 | 指導レベルが極めて低い状況で動き、計画や日程決定に自律して貢献する。成果物に自ら責任を持つ。 | 経営陣から提示される大枠の方向性の下で自律して動き、目標を自ら決定する。自他の成果に責任を持つ。 | 組織全体の最上位目標のみから影響を受け、高度に自律的に行動する。広範囲な意思決定を行う。 | 全社・グループ全体の最上位目標のみを指針とし、最高度の自律性を有して組織全体を指揮・先導する。 |
| **影響力** (Influence) | 自分自身の直近のタスクや活動にのみ影響を与える。他者との連携は限定的。 | 自分の仕事とチームメンバーに限定的な影響を与える。必要に応じて定型的な他者とのやりとりを行う。 | チーム内および特定の顧客・パートナーに影響を与える。チームの進捗管理を実務としてサポートする。 | 自分の仕事以外に、チームや特定のプロジェクト成果に影響を与える。他者を指導できる。 | 組織やプロジェクト内の重要なリソース、予算、ポリシー設定に決定的な影響を与える。 | 企業トップ、顧客、取引先などの意思決定者に対して重大な影響を与える。業界レベルのリーダー。 | 組織全体のビジョン構築、業界の市場動向、行政機関、国家レベルのデジタルトレンドに影響を与える。 |
| **複雑度** (Complexity) | 手順が確立され、定型化された、極めて難易度の低いシングルタスクを遂行する。 | 構造化された特定の範囲の業務において、一定の難易度の課題やタスクの対処を行う。 | 構造化された中程度の難易度の業務や課題を処理する。自律的な工夫で改善を図る。 | 非定常、非構造化、かつ多様で複雑な業務や問題解決に対処し、全体プロセスを維持する。 | 組織、戦略、技術的に極めて広範で、不確実性の高い複雑な課題に対処し、最適解を導出する。 | 企業戦略や大規模インフラなど、最高度の難易度と広域な相互依存性を持つ課題を統合・管理する。 | 最も不確実性が高く、未定義で、相互依存関係が複雑に交絡する全社規模の課題の意思決定を担う。 |
| **ビジネススキル** (Business skills) | 基本的なコミュニケーションと、手順や指示に従う行動力を有する。他者から学習する。 | 効果的な意思疎通ができ、他者と協調して学習する。安全で適切な働き方手順を順守する。 | 効果的なコミュニケーション（口頭・記述）能力を持つ。他者と協調して学習・サポートする。 | 自らの領域の経済、トレンド、リスクを理解し、他者へ知識を伝達・指導できる。 | 深いビジネス理解、コスト管理、ポリシー策定力を持ち、チームや関係者の協調を促す。 | 財務・経営、戦略、イノベーション創出、大規模ガバナンスにおける全社的な卓越性を発揮する。 | 企業最高レベルの財務・経営判断、社会的責任、デジタルトランスフォーメーションを牽引する。 |
| **知識** (Knowledge) | 指示を理解し実行するのに必要な、きわめて基本的な知識や用語を習得している。 | 自らの具体的な役割を果たすために必要とされる一定の技術や基本知識を有している。 | 自分の業務エリアに必要な体系的な知識を持ち、それを実務に問題なく適用する。 | 自身の専門領域を深く理解している。新規技術の適合性評価や技術選定を行うことができる。 | 技術・ビジネス・業界動向を網羅的に理解し、それが組織戦略に与える影響を分析・評価できる。 | デジタル技術・業界知識を組織全体にわたる戦略、製品開発、および未来のガバナンスへ統合する。 | 業界全体の知識体系、最新の学術的トレンド、世界基準の動向を組織全体の価値創出に完璧に統合する。 |

---

## 5. 出典・ライセンスに関する注記

*   本ディレクトリ第3章の内容は、**SFIA Foundation が公開する "SFIA 9 – illustrative skills profiles"（2026年3月版）** および **SFIA 9 公式日本語版スキル定義** に基づいています。
*   > 本出版物はSFIA Foundationの許可を得て、Skills Framework for the Information Age の日本語訳からの情報を含んでいます。
*   SFIA® は SFIA Foundation の登録商標です。SFIA に関するすべての知的財産権および著作権は SFIA Foundation に帰属します。© SFIA Foundation.
*   本ディレクトリは **SFIA の日本語訳の決定版ではありません**。日本語表記は参照の便宜のためのものであり、正式な定義は公式原文を参照してください。
*   SFIA の利用にはライセンスが必要です。個人のキャリア開発および組織内部のスタッフ管理目的であれば無料ユーザーライセンスの登録により利用できますが、**商業利用、外部認証、広告宣伝、第三者への再配布、無断翻訳の配布は禁止** されています。本ディレクトリを社外へ公開・配布する場合は、事前に SFIA Foundation の承認が必要です（詳細は `../sources/sfia-9_licensing-conditions_ja.md` を参照）。
*   公式のロールプロファイル一覧（サマリーチャート）: https://sfia-online.org/en/sfia-9/sfia-views/sfia-9-multi-view/sfia-9-en-summary-chart-with-roles

---
*Ver 9.1 — 第3章を SFIA 9 公式 Illustrative Skills Profiles（全75ロール／22ロールファミリー）に差し替え。2026-09-01 更新。*
*Ver 9.0 — Created by Gemini Notebook on 2026-08-30. Grounded on SFIA 8/9 Standard.*
