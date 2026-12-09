# Devin 桌面版汉化可行性实证报告

- Devin 安装目录: `/Applications/Devin.app/Contents/Resources/app`
- 应用版本: Devin 1.141.2 / windsurfVersion 3.16.16 / codeiumVersion 1.48.2
- 语言包: `/Users/mac/.devin/extensions/ms-ceintl.vscode-language-pack-zh-hans-1.131.0-universal`

## 1. NLS 结构

| 文件 | 结构 | 规模 |
|---|---|---:|
| `out/nls.keys.json` | `[[源文件, [key,...]], ...]` | 2,195 个源文件 |
| `out/nls.messages.json` | 展平的默认英文数组 | 27,629 条 |
| `main.i18n.json` → `contents` | `{源文件: {key: 译文}}` | 1,877 个源文件 |

展平后 key 总数 = **27,629**  ·  与 messages 数组长度一致 ✅

## 2. 覆盖率 (按 (源文件, key) 二元组)

- 全部 NLS 字符串 : **27,578**
- 官方语言包已译  : **20,621** (74.8%)
- 缺中文          : **6,957** (25.2%)
- 语言包译文总条数 : 22,311  (其中 1,690 条本构建已不存在)

## 3. 缺失字符串按源文件聚合 TOP 45

| 缺失 | 该文件总数 | 源文件 |
|---:|---:|---|
| 230 | 230 | `vs/platform/agentHost/common/meta/copilotd/toolPresentation` |
| 132 | 132 | `vs/workbench/contrib/chat/browser/aiCustomization/aiCustomizationDiscoveryPage` |
| 120 | 120 | `vs/sessions/contrib/sessions/browser/views/automationsView` |
| 109 | 128 | `vs/sessions/contrib/chat/browser/sessionsChatAccessibilityHelp` |
| 107 | 162 | `vs/workbench/contrib/chat/browser/aiCustomization/aiCustomizationManagementEditor` |
| 106 | 358 | `vs/workbench/contrib/chat/browser/chat.shared.contribution` |
| 105 | 105 | `vs/workbench/contrib/chat/browser/aiCustomization/customizationMigrationCategories` |
| 92 | 92 | `vs/sessions/contrib/providers/remoteAgentHost/browser/connectionDiagnosticsService` |
| 83 | 135 | `vs/platform/agentHost/common/agentHostSchema` |
| 81 | 83 | `vs/sessions/contrib/chat/browser/chat.contribution` |
| 72 | 72 | `vs/workbench/contrib/chat/browser/chatPetAchievements` |
| 69 | 100 | `vs/sessions/contrib/sessions/browser/views/sessionsList` |
| 66 | 66 | `vs/platform/agentHost/node/copilot/copilotCustomizationCommandDisplay` |
| 63 | 63 | `vs/sessions/contrib/changes/browser/createPullRequestWidget` |
| 63 | 91 | `vs/workbench/contrib/chat/browser/aiCustomization/mcpListWidget` |
| 60 | 120 | `vs/workbench/contrib/chat/browser/actions/chatAccessibilityHelp` |
| 60 | 60 | `vs/platform/agentHost/common/agentMerge` |
| 56 | 56 | `vs/workbench/contrib/windsurfOnboarding/browser/onboardingPages` |
| 55 | 55 | `vs/workbench/contrib/windsurfDesktopShell/browser/desktopShellMenubar` |
| 55 | 55 | `vs/workbench/contrib/chat/browser/voiceClient/voiceSessionController` |
| 54 | 83 | `vs/workbench/contrib/chat/browser/aiCustomization/pluginListWidget` |
| 54 | 54 | `vs/workbench/contrib/chat/browser/aiCustomization/embeddedMarketplaceDetail` |
| 53 | 53 | `vs/workbench/contrib/chat/browser/aiCustomization/customizationMigrationDashboard` |
| 45 | 45 | `vs/sessions/contrib/chat/browser/sessionComparisonResult` |
| 45 | 64 | `vs/sessions/contrib/automations/browser/automationDialog` |
| 43 | 43 | `vs/platform/agentHost/node/shared/agentMergeServerTools` |
| 42 | 42 | `vs/sessions/contrib/automations/browser/automationTools` |
| 41 | 202 | `vs/workbench/common/theme` |
| 40 | 40 | `vs/sessions/contrib/sessions/browser/views/automationsAccessibility` |
| 40 | 52 | `vs/platform/agentHost/common/copilotCliConfig` |
| 39 | 40 | `vs/workbench/contrib/chat/browser/aiCustomization/embeddedAgentPluginDetail` |
| 38 | 82 | `vs/sessions/common/contextkeys` |
| 38 | 38 | `vs/workbench/contrib/chat/browser/widget/chatPetWidget` |
| 37 | 80 | `vs/sessions/contrib/sessions/browser/sessionsActions` |
| 36 | 36 | `vs/workbench/contrib/chat/browser/agentSessions/agentHost/agentHostSessionInputPills` |
| 36 | 36 | `vs/platform/agentHost/common/streamingToolCallDisplay` |
| 36 | 70 | `vs/sessions/contrib/sessions/browser/views/sessionsViewActions` |
| 36 | 36 | `vs/platform/agentHost/node/shared/worktreeIsolation` |
| 36 | 36 | `vs/workbench/contrib/chat/browser/sessionChatPillOptions` |
| 35 | 35 | `vs/sessions/contrib/providers/remoteAgentHost/browser/connectionDiagnosticsReport` |
| 35 | 66 | `vs/workbench/contrib/chat/browser/widget/chatListRenderer` |
| 33 | 33 | `vs/sessions/contrib/chat/browser/externalSessionBanner` |
| 33 | 33 | `vs/sessions/contrib/sessionInputBanners/browser/sessionWorktreeCleanupEditor` |
| 31 | 31 | `vs/platform/agentHost/node/copilot/copilotFusionProgress` |
| 30 | 30 | `vs/workbench/common/agentsColors` |

## 4. Devin/Windsurf 专有源文件

| 缺失 | 总数 | 源文件 |
|---:|---:|---|
| 56 | 56 | `vs/workbench/contrib/windsurfOnboarding/browser/onboardingPages` |
| 55 | 55 | `vs/workbench/contrib/windsurfDesktopShell/browser/desktopShellMenubar` |
| 24 | 24 | `vs/workbench/contrib/devinCloudSaveNotices/electron-browser/devinCloudSaveNotices.contribution` |
| 21 | 21 | `vs/workbench/contrib/windsurfAcpService/browser/windsurfAcp.contribution` |
| 21 | 21 | `vs/workbench/contrib/windsurfDesktopShell/browser/devinWebappCommands` |
| 21 | 21 | `vs/workbench/contrib/windsurfAcpService/browser/acpRemoteHostActions` |
| 16 | 16 | `vs/platform/devinPreview/electron-main/devinPreviewMainService` |
| 15 | 15 | `vs/workbench/contrib/windsurfCodeMapViewer/browser/codeMapViewer.contribution` |
| 13 | 13 | `vs/workbench/contrib/windsurfCascadeView/browser/cascadeView.contribution` |
| 13 | 13 | `vs/platform/theme/common/colors/windsurfCustomColors` |
| 12 | 12 | `vs/workbench/contrib/windsurfMigration/electron-browser/windsurfMigration.contribution` |
| 12 | 12 | `vs/platform/windsurfWebappHost/electron-main/webappHostPreviewMainService` |
| 10 | 10 | `vs/workbench/contrib/windsurfSettingsPage/browser/windsurfSettingsPage.contribution` |
| 10 | 10 | `vs/workbench/contrib/windsurfWebappHost/electron-browser/webappHostModuleSelection.contribution` |
| 10 | 10 | `vs/platform/windsurfWebappHost/electron-main/webappHostPreviewDownload` |
| 7 | 7 | `vs/workbench/services/devinCloudFiles/browser/devinCloudEditorError` |
| 7 | 7 | `vs/workbench/contrib/windsurfAgentWindow/browser/windsurfAgentWindowActions` |
| 6 | 6 | `vs/workbench/contrib/windsurfAcpService/browser/acpSessionsQuickAccess` |
| 6 | 6 | `vs/workbench/contrib/windsurfOnboarding/browser/windsurfOnboarding.contribution` |
| 6 | 6 | `vs/platform/windsurfSvg/browser/windsurfCodicons` |
| 5 | 5 | `vs/workbench/contrib/windsurfAgentWindow/browser/cloudSessionEditorWindow` |
| 5 | 5 | `vs/workbench/contrib/windsurfStatusBarSettingsService/browser/windsurfStatusBarSettingsPanel` |
| 5 | 5 | `vs/workbench/browser/windsurfSaveFile` |
| 5 | 5 | `vs/workbench/contrib/windsurfDesktopShell/browser/desktopShellAppControls` |
| 5 | 5 | `vs/platform/windsurfWebappHost/common/webappHostPreview` |
| 4 | 4 | `vs/workbench/contrib/windsurfCascadeView/browser/cloudSessionWorkspaceEditorInput` |
| 4 | 4 | `vs/platform/theme/common/colors/windsurfDiffColors` |
| 4 | 4 | `vs/workbench/contrib/devinCloudFiles/browser/devinCloudFilesStatusView` |
| 4 | 4 | `vs/workbench/contrib/windsurfDatadogRum/browser/datadogRum.contribution` |
| 4 | 4 | `vs/workbench/contrib/windsurfAgentWindow/browser/devinSessionSshWindow` |
| 4 | 4 | `vs/workbench/contrib/windsurfFeedback/browser/windsurfFeedback.contribution` |
| 3 | 3 | `vs/workbench/contrib/windsurfAcpService/browser/windsurfAcpService` |
| 3 | 3 | `vs/workbench/contrib/windsurfDesignTokenEditor/browser/designTokenEditor.contribution` |
| 3 | 3 | `vs/workbench/contrib/windsurfCascadeView/browser/cloudSessionWorkspaceEditorPane` |
| 3 | 3 | `vs/workbench/contrib/windsurfDesktopShell/browser/devinWebappEditors` |
| 3 | 3 | `vs/workbench/contrib/windsurfDesktopShell/browser/devinWebappTerminals` |
| 3 | 3 | `vs/workbench/contrib/windsurfMcpService/browser/windsurfMcp.contribution` |
| 2 | 2 | `vs/workbench/contrib/windsurfAgentWindow/electron-browser/agentWindowReveal` |
| 2 | 2 | `vs/workbench/contrib/windsurfDesktopShell/browser/createDevinHost` |
| 2 | 2 | `vs/workbench/contrib/windsurfOnboarding/browser/onboardingDomView` |
| 2 | 2 | `vs/workbench/contrib/windsurfCustomAppIcon/browser/windsurfAppIconCustomization.contribution` |
| 2 | 2 | `vs/workbench/contrib/windsurfCodeMapViewer/browser/codeMapExportAction` |
| 2 | 2 | `vs/workbench/contrib/windsurfDesktopShell/browser/devinWebappKeybindingEditing` |
| 2 | 2 | `vs/platform/windsurfAuth/common/windsurfAuth` |
| 2 | 2 | `vs/workbench/contrib/windsurfCascade/browser/windsurfCascadeMainThreadCommands` |
| 2 | 2 | `vs/workbench/contrib/windsurfDesktopShell/electron-browser/desktopShellNativeCommands` |
| 2 | 2 | `vs/workbench/contrib/windsurfCascadeView/browser/cascadeEditorInput` |
| 1 | 1 | `vs/workbench/contrib/windsurfCascade/browser/windsurfCascade.contribution` |
| 1 | 1 | `vs/workbench/contrib/windsurfStatusBarSettingsService/browser/tabs/keybindingTab` |
| 1 | 1 | `vs/workbench/contrib/windsurfDesktopShell/browser/hostPreferences` |
| 1 | 1 | `vs/workbench/contrib/windsurfCascadeView/browser/snippetEditorPane` |
| 1 | 1 | `vs/workbench/contrib/windsurfAgentWindow/electron-browser/windsurfAgentWindowActions` |
| 1 | 1 | `vs/workbench/contrib/windsurfDesktopShell/browser/desktopShell.contribution` |
| 1 | 1 | `vs/workbench/contrib/windsurfPlanEditor/browser/planEditor.contribution` |
| 1 | 1 | `vs/workbench/services/devinCloudFiles/electron-browser/devinCloudFileSystemProvider` |
| 1 | 1 | `vs/workbench/contrib/windsurfCascadeView/browser/readOnlyDiffContentProvider` |
| 1 | 1 | `vs/workbench/contrib/windsurfCodeMapViewer/browser/codeMapHomeEditorInput` |
| 1 | 1 | `vs/workbench/contrib/windsurfAgentWindow/electron-browser/agentWorkspacePrewarm` |
| 1 | 1 | `vs/workbench/contrib/windsurfCodeMapViewer/browser/codeMapBookmarkDecorationService` |

专有文件合计: 59 个文件, 全部 key 440, 其中缺中文 440

## 5. 缺中文的 Devin/Windsurf 字符串样例 (前 60)

| 源文件 | 英文原文 |
|---|---|
| `onboardingPages` | Back to sign in |
| `onboardingPages` | Copied |
| `onboardingPages` | Failed to copy URL. |
| `onboardingPages` | Failed to copy URL: {0} |
| `onboardingPages` | Copy URL |
| `onboardingPages` | download diagnostics |
| `onboardingPages` | This will open a Devin log file. Sharing its contents with the Devin team may help us fix your issue. |
| `onboardingPages` | Authentication failed. |
| `onboardingPages` | Log in |
| `onboardingPages` | Having trouble? Enter your auth token manually |
| `onboardingPages` |  or  |
| `onboardingPages` | Please paste your auth token. |
| `onboardingPages` | Reload window |
| `onboardingPages` | This will reset your onboarding flow, which may enable you to authenticate successfully. |
| `onboardingPages` | Sign in failed: {0} |
| `onboardingPages` | Sign in failed. |
| `onboardingPages` | Signing in… |
| `onboardingPages` | Sign up |
| `onboardingPages` | skip authentication |
| `onboardingPages` | Skip for now |
| `onboardingPages` | You can also  |
| `onboardingPages` |  and enter the editor to configure proxy settings. |
| `onboardingPages` | 1. Can't finish signing in on this machine? Open this URL on any device where you can sign in and copy the auth token. |
| `onboardingPages` | 2. Paste the auth token here |
| `onboardingPages` | Stuck?  |
| `onboardingPages` | Sign in or create an account |
| `onboardingPages` | Welcome to Devin |
| `onboardingPages` | Enter Auth Token |
| `onboardingPages` | troubleshooting guide |
| `onboardingPages` | Still having trouble connecting? This might be because of your firewall, VPN, or you may need to configure a proxy. Please check o |
| `onboardingPages` |  and reach out to your IT team for assistance. |
| `onboardingPages` | Choose a color theme |
| `onboardingPages` | Claude Code found. Devin already uses its rules, skills, MCP servers and most hooks. |
| `onboardingPages` | Codex found. Devin already uses your project AGENTS.md rules and Codex skills. |
| `onboardingPages` | Dark |
| `onboardingPages` | Import color theme |
| `onboardingPages` | Import settings |
| `onboardingPages` | Import settings & extensions |
| `onboardingPages` | Install  |
| `onboardingPages` |  terminal command |
| `onboardingPages` | This will add {0} as a terminal command to open Devin Desktop. You will need to open a new terminal or source your shell in an exi |
| `onboardingPages` | Choose keybinding preferences |
| `onboardingPages` | Light |
| `onboardingPages` | Optional |
| `onboardingPages` | Other |
| `onboardingPages` | Customize |
| `onboardingPages` | Next |
| `onboardingPages` | Enter the base URL for your Devin deployment. Contact your administrator if you're unsure which URL to use. |
| `onboardingPages` | Please enter a valid URL (e.g., https://your-company.windsurf.com). |
| `onboardingPages` | Portal URL |
| `onboardingPages` | Your portal URL has been pre-filled for your deployment. Only change this if instructed by your administrator. |
| `onboardingPages` | A portal URL is required for this deployment. |
| `onboardingPages` | Failed to save portal settings. Please try again. |
| `onboardingPages` | Configure portal URL |
| `onboardingPages` | Hi there. |
| `onboardingPages` | Hi, {0}. |
| `desktopShellMenubar` | &&Edit |
| `desktopShellMenubar` | &&File |
| `desktopShellMenubar` | &&Go |
| `desktopShellMenubar` | &&Help |

## 6. 完全缺中文的源文件 (语言包零覆盖)

共 315 个文件。前 30：

- `vs/platform/agentHost/common/meta/copilotd/toolPresentation` (230 条)
- `vs/workbench/contrib/chat/browser/aiCustomization/aiCustomizationDiscoveryPage` (132 条)
- `vs/sessions/contrib/sessions/browser/views/automationsView` (120 条)
- `vs/workbench/contrib/chat/browser/aiCustomization/customizationMigrationCategories` (105 条)
- `vs/sessions/contrib/providers/remoteAgentHost/browser/connectionDiagnosticsService` (92 条)
- `vs/workbench/contrib/chat/browser/chatPetAchievements` (72 条)
- `vs/platform/agentHost/node/copilot/copilotCustomizationCommandDisplay` (66 条)
- `vs/sessions/contrib/changes/browser/createPullRequestWidget` (63 条)
- `vs/platform/agentHost/common/agentMerge` (60 条)
- `vs/workbench/contrib/windsurfOnboarding/browser/onboardingPages` (56 条)
- `vs/workbench/contrib/chat/browser/voiceClient/voiceSessionController` (55 条)
- `vs/workbench/contrib/windsurfDesktopShell/browser/desktopShellMenubar` (55 条)
- `vs/workbench/contrib/chat/browser/aiCustomization/embeddedMarketplaceDetail` (54 条)
- `vs/workbench/contrib/chat/browser/aiCustomization/customizationMigrationDashboard` (53 条)
- `vs/sessions/contrib/chat/browser/sessionComparisonResult` (45 条)
- `vs/platform/agentHost/node/shared/agentMergeServerTools` (43 条)
- `vs/sessions/contrib/automations/browser/automationTools` (42 条)
- `vs/sessions/contrib/sessions/browser/views/automationsAccessibility` (40 条)
- `vs/workbench/contrib/chat/browser/widget/chatPetWidget` (38 条)
- `vs/platform/agentHost/common/streamingToolCallDisplay` (36 条)
- `vs/platform/agentHost/node/shared/worktreeIsolation` (36 条)
- `vs/workbench/contrib/chat/browser/sessionChatPillOptions` (36 条)
- `vs/workbench/contrib/chat/browser/agentSessions/agentHost/agentHostSessionInputPills` (36 条)
- `vs/sessions/contrib/providers/remoteAgentHost/browser/connectionDiagnosticsReport` (35 条)
- `vs/sessions/contrib/chat/browser/externalSessionBanner` (33 条)
- `vs/sessions/contrib/sessionInputBanners/browser/sessionWorktreeCleanupEditor` (33 条)
- `vs/platform/agentHost/node/copilot/copilotFusionProgress` (31 条)
- `vs/workbench/common/agentsColors` (30 条)
- `vs/workbench/contrib/github/browser/githubResourceHover` (29 条)
- `vs/workbench/contrib/chat/browser/aiCustomization/customizationMarketplaceInstallService` (29 条)

## 7. 内置扩展的贡献点（Devin 家族）

| 扩展 | 命令数 | 硬编码英文 title | 目录内 package.nls* |
|---|---:|---:|---|
| `windsurf` | 26 | 0 | package.nls.zh-cn.json、package.nls.json |
| `windsurf-dev-containers` | 11 | 0 | package.nls.zh-cn.json、package.nls.json |
| `windsurf-remote-devin` | 1 | 0 | package.nls.zh-cn.json、package.nls.json |
| `windsurf-remote-openssh` | 13 | 0 | package.nls.zh-cn.json、package.nls.json |
| `windsurf-remote-wsl` | 14 | 0 | package.nls.zh-cn.json、package.nls.json |

结论: 这些扩展的命令标题、菜单、配置项说明全部硬编码英文，**官方语言包机制无法覆盖**；
本插件的做法是写 `package.nls.json` / `package.nls.zh-cn.json` 并把 package.json 里的字符串换成 `%key%`
（见 `tools/build_manifest_plan.py` 与 `extension.js` 的第 2 层）。
