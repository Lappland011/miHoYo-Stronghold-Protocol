# Currency Protocol roster test

This room plugin supplies 55 test characters from the 60-character design roster. Enable `hsr-trailblazer`, `hsr-imbibitor-lunae`, `hsr-feixiao`, `hsr-castorice` and `hsr-black-swan` in a sandbox-enabled room for the five remaining characters. Select `currency-roster-test` in a room; its required `currency-protocol` plugin is included automatically. It currently supports the lobby's `act3autochess@V3_1` version (规程·序列Ⅰ).

[Xianzhou Fleet · 仙舟舰队](modules/bonds/xianzhou-fleet/README.md) deploys one Starskiff below the base for three distinct members. Drag equipment onto the dock during preparation. Losing the fifth member returns slot four, and deactivation returns all remaining equipment. The ship fires from off-board during combat. See `shared/starskiff.js` for provisional balancing.

In a test room, the host's test console has **赢得当前回合** (`winRound`) to settle the current round and proceed. This command is part of the shared test-room system, so it also works without this plugin.

`roster.json` is the reviewable source, transcribed from the **角色** and **羁绊** sheets of `崩坏：卫戍协议.xlsx`. The obsolete 工作表1 is excluded. LingSha (灵砂) is **2 cost**. March 7th in the bond sheet maps to 三月七·存护. The source keeps the original IDs for workbook validation. Rows with `standalonePlugin` (003, 027, 031, 034 and 054) produce no test operators, traits or fixed rewards. The standalone plugins supply their own stats, bonds and skills, including the four deployment choices for Imbibitor Lunae. The template forms use separate normal and elite trait descriptions. Each character's `id` is stable across roster reorderings.

The 55 templates borrow normal Lappland (`char_140_whitew`) avatar, portrait and Spine art through `art.ref`; the Starskiff sprite comes from the required currency-protocol-0.1.18-assets.zip. Their stats and automatically cast skill are shared test values, not final character kits. The skill exists to exercise the `<释放技能时>` trait. The roster defines four additional bonds and patches the shared thresholds. The server handles the roster economy and stacking effects. The test plugin supplies its own English description for 奇兽花园's five-member threshold; `currency-protocol` retains its six-member description when used alone.

The test plugin hides both forms of the 141 original Arknights characters for this version and redirects 15 fixed character-grant references in strategies, choices and effects to test pieces of the same cost. The original records remain in the content data because the engine still references them in other mechanics; this plugin does not shrink the base `data/*.json` or the site's asset manifest. A production asset reduction needs a separate dependency audit and build profile.

Other standalone character plugins can be enabled alongside this roster for individual kit tests. They have separate character IDs, so a character such as 长夜月 appears twice in the shop and can occupy two deployment slots; the one-per-character rule treats the two IDs independently. Combat roles come from the test roster combat settings or the standalone plugin. The legacy roster job only provides a fallback deployment position. Select the desired copy by its full chess ID in the test console. Disable the standalone plugin for roster-only balance tests.

## 特质测试说明

本轮阵容由 55 个测试角色和 5 个独立角色组成。请使用配套的游戏代码。仅复制插件文件夹可以显示文案，但旧版服务端没有对应的结算逻辑。

- 在项目根目录运行 `npm start`，浏览器打开 http://localhost:3000 。进入规程·序列Ⅰ的测试房，启用「崩坏：卫戍协议 · 阵容测试」。要凑齐 60 人，请同时启用开拓者、饮月、飞霄、遐蝶和黑天鹅的独立插件。
- 用测试控制台给自己发角色、调羁绊人数和层数。先测试三月七·存护。开拓银轨、追击和守护三个所属羁绊都激活后，整备区等待一轮应当不加层。上场后备战期结束，三个羁绊各加 1，精锐各加 2。验证战斗中事件时让战斗正常进行。
- 普通和精锐共用 roster.json 的 traitDesc。花括号只显示普通内容，方括号只显示精锐内容。修改文案不会自动调整数值。备战结算见 server/match/rosterTraits.js，战斗结算见 public/js/battle/operatorTraits.js。更改数据后需要重新生成并打包。
- 备战阶段默认要求在场。知更鸟、知更鸟•晴歌、火花、精锐爻光和满足奇兽花园条件的赛飞儿可在整备区结算。临时区不算整备区。同名角色优先场上，在整备区优先精锐，至多一份。获得、出售和合成按对应事件处理。
- 身前按朝向，周围四格按上下左右。自身总层数按各所属羁绊求和。最高层并列取数据顺序第一，最多人数并列随机。娜塔莎战斗结束时须存活，每 2 名存活角色为当前最高层的已激活羁绊增加 1/2 层。那刻夏按玩家本局触发次数递增。希露瓦额外层数不消耗特质上限，仍遵守游戏总上限。
- 饮月使用独立插件的部署选择界面。下场移除临时层数。将队友拖到白厄所在格，确认才会消耗队友，按其基础属性折算薪火并退还装备。取消按普通换位处理。

12 月 29 日中文版档案的 60 名角色费用和羁绊归属已逐项核对。测试阵容移除反击，保留其余 22 个羁绊的测试规则。千星商会为 2/3 人，云上五骁和群攻为 2/3/5 人。云上五骁只校正人数。仙舟舰队、开拓银轨和欢愉的效果不变。

### 运营羁绊测试

以下概率、加成、道具来源和奖励是测试暂定值。此功能依赖本分支的游戏逻辑与插件数据，单独复制插件不能运行全部效果。

- 克拉拉普通形态要求同一行至少 3 名角色，包含自己。精锐免除人数要求。进入备战期时从当前人数最多的羁绊中按共享卡池库存随机招募，费用不超过当前本数。招募正常结算获得时特质，不计为购买。最多人数并列时随机选择，缺货不越级补发。
- 幻月游戏、千星商会和黄金大饭店计入备战席，同名只算一次。幻月每 10 层给 1 资金，3 人时每次进入备战期按成员数加层。饭店 3 人时获得时特质额外触发一次，和万敌的额外次数相加。每 50 层给 1 张羁绊聘请书。拖给角色，从共享其任一羁绊且不超过当前本数的在库角色中免费选一，最多 3 选 1。无候选时保留道具。两种里程碑只看永久层数，重新激活补发未领档位。
- 星间旅人 2 人时备战结束所有激活羁绊各 +2。首次达到 3 人发一件旅人标记，装备给想重复触发的角色。保持 3 人才会重复其备战结束特质，仍遵守上场要求和回合上限。
- 千星商会 2 人时角色升级给 1 次免费刷新。主动刷新含免费刷新，返还概率为 10% 加每层 0.1 个百分点，最多 50%。3 人时每名场上精锐给所有场上精锐 +5% 攻击和生命，商会精锐获得 1.5 倍。
- 奇兽花园激活时购买成员 +2 层。5 人时领取商店随机刷出的奇美拉也 +2 层。首次激活、每 40 层和风堇送的奇美拉不计购买。
- 少女乐队只在恰好 1 或 4 人时激活。1 人时进入备战期给层数最高的激活羁绊 +2。4 人时仅把战斗中的激活羁绊补到乐队层数，已有更高层数不降低，临时补层不计收益。
- 星核猎手 2 人进入备战期给一张悬赏，3 人多一张，第二张有 20% 概率为特殊悬赏。普通回合将悬赏拖给角色，三选一，选完可再用第二张。下场完美作战时，普通悬赏按战术特训给资金，特殊悬赏追加小首领，三张卡依次奖励随机一阶装备、本局全队攻击力 +5%、本局全队生命值 +5%。属性可累加，可在效果栏查看。测试房模拟胜利按完美作战结算。

### 暂定与未接入的内容

- 星神阿哈记录特殊刷新次数及品质，帕姆王累计列车改装组件。效果栏显示库存。尚无神迹商品池、概率或组件用途，不能消费。
- 羁绊之币暂用原版盟约之币。简易装备箱暂用一阶装备三选一，云璃的基础装备按一阶随机。装备受库存限制。
- 测试房用临时事件验证技能依赖。卡芙卡只引爆自己的测试持续伤害，雪衣按当前攻击范围施加 3 秒易伤。流萤、波提欧和雪衣在攻击事件削韧，测试韧性为 100，击破后 5 秒恢复。大丽花监听范围内击破。波提欧测试技能标记范围内第一名目标 20 秒。开拓者由独立插件处理，模拟胜利时将发车和阿哈时刻触发次数合并填写，两种形态均按该插件每次 +1、上限 10 结算。正式技能、敌人韧性配置、列车和阿哈时刻接入后应移除这些模拟事件。普通房没有这些模拟事件。
- 55 人模板自动测试覆盖两种形态的加载、部署、备战和战斗初始化，另有部分数值断言。尚未逐人手工实战验收。

## Design review, 2026-12-29

The Chinese export `bond-archive-copy-2026-12-29.html` (2026-12-29 11:00:02 UTC) is the reference for this pass. The export contains 60 characters and 23 bonds. The trial roster uses 22 bonds. Counter has no assigned members and is omitted by design. All 60 costs and membership sets were checked. The test combat profiles determine deployment, including mixed attack and placement roles.

- 千冶•刃 costs 3. 椒丘 replaces 绯英 in 群攻. 椒丘 grants up to 6/12 per active bond, and 藿藿 grants each survivor 1/2 per active bond. 姬子•启行 gains 1 attack speed per 4/2 total layers. 娜塔莎 counts survivors at battle end. The source must survive.
- 寒鸦 remains on the prior test behavior by design. The new front-tile equipment sharing rule and cap are deferred.
- 白厄 checks permanent equipment space before conversion. Expiring overflow is excluded. Cancel still swaps positions. In a test room, place 白厄, fill the equipment row and drag an equipped ally onto him. Confirm and verify nothing changes. Free enough slots, retry and verify every original item returns exactly once.
- Use the asset archive matching the installed dependency. This branch pins its media hashes in `plugins/currency-protocol/plugin.lock.json` at 0.1.18. From the project root, run `npm run setup -- --no-assets --no-local --no-scenes --plugin-assets "./currency-protocol-0.1.18-assets.zip"` before the strict check. Keep the original ZIP and verify the setup report.

### 待确认的运营规则

默认继续用测试版。每次仅切换一个羁绊，同时移除对应测试结算，验证单独启用和组合启用的收益一致，再讨论下一个。正式版对照提交为 `64ee9cf`，未合入本分支。两套插件文件不能混用。

| 羁绊       | 保留的测试规则                               | 切换前核对                                                                           |
| ---------- | -------------------------------------------- | ------------------------------------------------------------------------------------ |
| 千星商会   | 10% 起，每层 +0.1 个百分点，最高 50%         | 新档案和主分支为 20% 起，每层 +0.4 个百分点。主分支上限 100%，200 层后可一直免费刷新 |
| 星间旅人   | 3 人仅标记携带者额外结算，符合新档案         | 主分支对全体符合条件的角色重复结算                                                   |
| 星核猎手   | 特殊悬赏完美作战奖励一阶装备、攻击或生命     | 主分支按击杀结算，奖励二阶装备、攻击或防御。设计未定档次和属性                       |
| 少女乐队   | 1 人给最高层，4 人临时补层                   | 主分支并列随机。确认测试版并列选择及战斗结束后回退                                   |
| 奇兽花园   | 5 人出现商店奇美拉，购买叠层                 | 正式插件独立启用为 6 人。核对免费领取与购买、跨档奖励                                |
| 幻月游戏   | 备战席计入，每 10 层 1 资金                  | 对照备战截止与战斗时到账、重激活补发                                                 |
| 黄金大饭店 | 备战席计入，获得时额外触发，每 50 层发聘请书 | 正式版仍为占位。迁移时连同聘请书、卡池和重复触发测试一起移交                         |

### 独立角色迁移记录

5 名独立角色沿用既有名单。遐蝶在测试阵容中普通 +3、精锐 +6。单独启用遐蝶仍为 +4。开拓者设计为每次 +1/+2、上限 10/20，当前独立插件两种形态均为 +1、上限 10。黑天鹅设计为 +2/+4，独立获得效果为 +2。涉及其他插件的数值需单独确认。

其余 12 名候选为阿格莱雅、那刻夏、赛飞儿、长夜月、桂乃芬、风堇、海瑟音、三月七·存护、万敌、娜塔莎、星期日和瓦尔特。暂时保留测试角色以便验证本分支特质。同名独立插件并开会产生两份棋子，平衡测试请只启用上文指定的 5 名独立角色。每迁移一名，先比对普通和精锐的费用、部署、羁绊和特质，确认替代品完整后移除测试副本，更新固定奖励和测试房识别，再验证商店 60 人、无重复部署或计数。

After changing `roster.json` in a source checkout, rebuild and verify:

```sh
node tools/build-currency-roster-test.mjs
node tools/plugin.mjs pack currency-roster-test
node tools/build-currency-roster-test.mjs --check
node tools/plugin.mjs check currency-roster-test --strict
node --test test/plugins/currency-roster-test.test.js
node tools/plugin.mjs pack currency-roster-test --zip
```
