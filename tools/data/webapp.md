# webapp-host（新版 Agent UI）i18n 资源与词典覆盖

- i18n chunk: `chunk-entry-host-standalone-DcPYuJuW.js`
- 命名空间: **458**
- 叶子 key: **35,358**
- 去重后英文原文: **27,342**
- 词典已覆盖: **26,915** (98.4%)
- 仍缺中文: **427**（其中可整串替换 363）

## 最大的命名空间

| 条数 | 命名空间 |
|---:|---|
| 6667 | `settings` |
| 1611 | `automations` |
| 1361 | `settingsPages` |
| 1262 | `bots` |
| 1109 | `worklog` |
| 989 | `transcript` |
| 937 | `boards` |
| 904 | `billing` |
| 819 | `analyticsRevamp` |
| 652 | `securityRedTeaming` |
| 601 | `workspace` |
| 559 | `oncall` |
| 420 | `sidebar` |
| 393 | `admin` |
| 376 | `enterprise` |

## 缺口样例（前 60）

| 命名空间 | key | 英文 |
|---|---|---|
| `releaseManager` | `watcherTeamsList` | {{names, list(type: unit)}} |
| `onboardingRedesign` | `slackAgent` | AGENT |
| `onboardingRedesign` | `slackQaName` | Quality Assurance {{botName}} |
| `onboardingRedesign` | `slackVip` | VIP |
| `onboardingRedesign` | `slackDevinBy` | Devin by Cognition |
| `artifactShares` | `version` | v{{version}} |
| `adminHydration` | `reasonCount` | {{reason}} ({{count, number}}) |
| `mcpConfiguration` | `oauth` | OAuth |
| `mcpConfiguration` | `sse` | SSE |
| `mcpConfiguration` | `stdio` | STDIO |
| `mcpConfiguration` | `http` | HTTP |
| `mcpDuplicates` | `setupValue.pair` | {{field}}: {{value}} |
| `mcpDuplicates` | `moreFlags` | +{{formattedCount}} |
| `manageAccess` | `bot` | {{botName}} |
| `manageAccess` | `bots` | {{botNamePlural}} |
| `budgets` | `map.usageWithAllocation` | {{used}} / {{limit}} |
| `nativeEditor` | `openInIde` | IDE |
| `gitPermissions` | `authTypePat` | PAT |
| `pluginAudience` | `selectedNames` | {{names, list}} |
| `pluginProductSelector` | `selected` | {{products, list(style: narrow)}} |
| `pluginMarketplace` | `manifestDialog.description` | Four lists decide which plugins {{who}} get. <chip>requiredPlugins</chip> installs them, <chip>optio |
| `pluginInstallWarning` | `mcp.sharedSignInOrg` | <strong>This sign-in is shared with your organization, not just you.</strong> This MCP is installed  |
| `pluginInstallWarning` | `mcp.sharedSignInOrgNamed` | <strong>This sign-in is shared with {{owner}}, not just you.</strong> This MCP is installed for the  |
| `pluginInstallWarning` | `mcp.sharedSignInEnterprise` | <strong>This sign-in is shared with your enterprise, not just you.</strong> This MCP is installed fo |
| `pluginContents` | `namePlaceholder` | Acme Tools |
| `customizeMcp` | `summaryUrl` | URL |
| `customizeIntro` | `illustration.cli` | CLI |
| `enterpriseNetworking` | `perforceTitle` | Perforce |
| `boards` | `settingsForm.linkPlaceholder` | https://example.com |
| `boards` | `moreTags` | +{{count}} |
| `boards` | `tagEditor.shortLabelCount` | {{count}}/{{max}} |
| `boards` | `dialogs.quotedBoardName` | “{{name}}” |
| `boards` | `ticket.acuValue` | {{acus}} ACU |
| `boards` | `tagIconLabels.slack` | Slack |
| `boards` | `tagIconLabels.gitHub` | GitHub |
| `boards` | `tagIconLabels.linear` | Linear |
| `boards` | `tagIconLabels.flask` | Flask |
| `campaigns` | `panel.budget.acu` | {{value}} ACU |
| `admin` | `turbopuffer.title` | Turbopuffer |
| `admin` | `storageMigrations.restoreOrgsDescription` | Copies the data of orgs that were deleted when this account flipped into its dedicated bucket. The o |
| `admin` | `orgMembers.enterpriseRoleNames` | {{roles, list}} |
| `admin` | `lifeguardEvals.performance.metrics.f1` | F1 |
| `admin` | `userGeoRestriction.dialog.description` | New sessions for this user in {{account}} will no longer be restricted. Sessions already restricted  |
| `admin` | `billingPhases.dollarPhaseRepricingHelp` | On a dollars phase the display ACU price, or the in-commit ACU price when no display price is set, a |
| `admin` | `sponsoredEvents.create.namePlaceholder` | HackMIT 2026 |
| `admin` | `sponsoredEvents.create.budgetPlaceholder` | 200 |
| `admin` | `sponsoredEvents.create.acuLimitPlaceholder` | 20 |
| `agentPicker` | `janeWongDevin` | Jane Wong Devin |
| `modelPickerMock` | `anthropicModels` | Anthropic |
| `modelPickerMock` | `fusion` | Fusion |
| `modelPickerMock` | `googleModels` | Google |
| `modelPickerMock` | `openAIModels` | OpenAI |
| `modelSelect` | `costTagApiLabel` | API |
| `modelSelect` | `costTagByokLabel` | BYOK |
| `modelSelect` | `costTagMultiplierLabel` | {{multiplier}}x |
| `analyticsRevamp` | `cloud.keys.xs` | XS |
| `analyticsRevamp` | `cloud.keys.xl` | XL |
| `analyticsRevamp` | `cloud.keys.jira` | Jira |
| `analyticsRevamp` | `cloud.keys.jiraDataCenter` | Jira Data Center |
| `analyticsRevamp` | `reviewDashboard.orgFilterUnavailableBody_customerPaid` | Organization filtering for Review requires organization-level billing attribution. This account isn' |
