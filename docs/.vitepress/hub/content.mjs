export const topics=[
 {id:'office',name:'办公协作',desc:'文档、会议、邮件与日常交付',icon:'办'},
 {id:'writing',name:'写作与翻译',desc:'起草、修改、翻译与表达',icon:'文'},
 {id:'coding',name:'编程开发',desc:'写代码、排错、审查与部署',icon:'码'},
 {id:'image',name:'图像设计',desc:'配图、海报、修图与节点工作流',icon:'图'},
 {id:'video',name:'视频制作',desc:'分镜、生成、剪辑与数字人',icon:'影'},
 {id:'audio',name:'音频语音',desc:'转写、配音、声音处理',icon:'音'},
 {id:'research',name:'学习研究',desc:'资料阅读、学习与证据整理',icon:'研'},
 {id:'data',name:'数据分析',desc:'表格清洗、统计与可视化',icon:'数'},
 {id:'automation',name:'自动化与 Agent',desc:'多步骤任务、连接器与技能',icon:'智'},
 {id:'marketing',name:'运营营销',desc:'选题、内容计划与效果复盘',icon:'营'},
 {id:'life',name:'生活创作',desc:'旅行计划、兴趣创作与个人整理',icon:'创'}
];
const r=(id,title,topic,url,desc,fit,limit)=>({id,title,topic,url,desc,fit,limit,kind:'tool'});
export const tools=[
 r('workbuddy','WorkBuddy','office','https://www.workbuddy.ai/','面向办公任务的 AI 工作台。','适合从对话出发整理文件、文档和办公交付。','本地文件权限和具体能力以官方文档与客户端为准。'),
 r('traework','TraeWork','office','https://docs.trae.cn/work_what-is-trae-work','提供办公任务协作与多端工作台的文档入口。','适合先了解工作台、任务与协作方式。','示例中不要直接上传未经授权的内部资料。'),
 r('cursor','Cursor','coding','https://cursor.com/','围绕代码编辑与 Agent 协作的开发工具。','适合在代码库中查看、修改和审查代码。','运行命令和改动前应检查权限与变更。'),
 r('claude-code','Claude Code','coding','https://code.claude.com/docs/en/overview','面向代码库任务的命令行 Agent 文档。','适合终端中的代码分析、修改与测试。','具体功能与账号权限以官方文档为准。'),
 r('firefly','Adobe Firefly','image','https://www.adobe.com/products/firefly.html','Adobe 的生成式图像与创意工具入口。','适合探索图像生成和设计素材编辑。','商业使用条件与额度需查看当前产品条款。'),
 r('comfyui','ComfyUI','image','https://github.com/Comfy-Org/ComfyUI','以节点组织生成式图像工作流的开源项目。','适合希望控制模型、采样与处理步骤的开发者。','本地运行需要自行准备模型和环境，检查模型许可。'),
 r('runway','Runway','video','https://runway.com/','面向生成式媒体创作的平台。','适合探索图像到视频和视频创作流程。','生成结果需要逐镜检查一致性与授权。'),
 r('heygen','HeyGen','video','https://www.heygen.com/','提供 AI 视频与数字人创作入口。','适合需要人物讲解形式的演示视频。','使用真实人物形象和声音前先确认授权。'),
 r('elevenlabs','ElevenLabs','audio','https://elevenlabs.io/docs/overview/intro/','提供语音合成、识别等开发文档。','适合研究语音功能和 API 接入。','声音克隆需取得许可；调用成本需看当前说明。'),
 r('whisper','Whisper','audio','https://github.com/openai/whisper','开源语音识别模型与使用代码。','适合把录音转写成文本。','转写仍需人工校对专名、数字和时间。'),
 r('notebook','Gemini Notebook','research','https://notebooklm.google/','围绕资料建立笔记本并进行问答的工具。','适合基于所选资料整理学习和研究笔记。','回答应回到原始材料核对，不代替专业判断。'),
 r('perplexity','Perplexity','research','https://www.perplexity.ai/','提供带来源的搜索与问答入口。','适合探索公开信息与定位进一步阅读的来源。','引用链接不保证支持结论，须打开原文核查。'),
 r('julius','Julius AI','data','https://julius.ai/home/ai-for-data-analysis','面向表格与数据分析的 AI 工具。','适合探索表格分析、图表与数据清理任务。','上传前检查数据权限，结果需与原表核对。'),
 r('chatgpt-data','ChatGPT 数据分析','data','https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt','ChatGPT 处理文件和数据的官方说明。','适合查阅上传表格和分析能力的使用说明。','能力依账号与当前产品设置而异，不要上传敏感信息。'),
 r('n8n','n8n 工作流目录','automation','https://n8n.io/workflows/','工作流自动化模板目录。','适合寻找可参考的自动化流程结构。','第三方模板可能需要凭据，检查节点与权限后再运行。'),
 r('mcp-servers','MCP 参考服务','automation','https://github.com/modelcontextprotocol/servers','MCP 参考服务与相关资源仓库。','适合了解 Agent 连接外部工具的实现示例。','安装前审查服务权限、依赖和来源。'),
 r('notion-ai','Notion AI','writing','https://www.notion.com/product/ai','工作空间内的 AI 写作与知识协作入口。','适合在已有文档环境中整理和修改文字。','企业资料是否可接入需符合组织的权限设置。'),
 r('prompt-guide','OpenAI 提示词工程指南','writing','https://platform.openai.com/docs/guides/prompt-engineering','OpenAI 开发文档中的提示词工程指南。','适合需要结构化编写提示和评估输出的开发者。','API 指南不等于所有聊天界面的功能说明。'),
 r('chatgpt','ChatGPT','life','https://chatgpt.com/','通用对话与创作助手。','适合起草个人计划、整理想法与练习创作。','涉及事实、价格或专业意见时应另行核对。'),
 r('gemini','Gemini','life','https://gemini.google.com/','Google 的通用 AI 助手入口。','适合以对话方式探索创意与个人规划。','不同地区和账号可用功能可能不同。'),
 r('descript','Descript','video','https://www.descript.com/','以文本为入口的视频与音频编辑工具。','适合需要编辑口播或采访材料的内容团队。','成片需检查字幕、素材版权与音画同步。'),
 r('skills-directory','Skills.sh','automation','https://www.skills.sh/','Agent Skills 的检索与目录入口。','适合发现不同来源的技能及安装说明。','目录收录不代表安全审计通过，安装前检查代码。'),
 r('hf-models','Hugging Face Models','image','https://huggingface.co/models','可检索模型与模型卡的资源目录。','适合查找模型、许可和使用说明。','不同模型的许可与资源要求各不相同。')
].map(x=>['chatgpt-data','prompt-guide','n8n','mcp-servers','skills-directory','hf-models'].includes(x.id)?{...x,kind:'resource'}:x);
export const skills=[
 {id:'anthropic-skills',title:'Anthropic Agent Skills',topic:'automation',url:'https://github.com/anthropics/skills',desc:'官方技能示例仓库与文档。',fit:'需要查看技能目录结构和示例的开发者。',limit:'逐个检查技能的许可及运行条件。'},
 {id:'codex-skills',title:'Codex Skills Catalog',topic:'coding',url:'https://github.com/openai/skills',desc:'Codex 技能目录。',fit:'希望探索 Codex 可用技能的开发者。',limit:'先核对目录说明、依赖及适用版本。'},
 {id:'pstack',title:'pstack',topic:'coding',url:'https://github.com/cursor/plugins/tree/main/pstack',desc:'面向代码质量与工程流程的插件。',fit:'希望使用分场景工程工作流的开发者。',limit:'以仓库当前说明为准，不默认兼容所有 Agent。'},
 {id:'skill-spec',title:'Agent Skills 格式说明',topic:'automation',url:'https://agentskills.io/home',desc:'技能格式与结构的规范入口，不是可直接运行的单一技能。',fit:'准备编写或检查技能包的人。',limit:'格式兼容不等于运行环境与权限兼容。'}
].map(x=>({...x,kind:'skill'}));
export const legacy=[
 {title:'WorkBuddy Skill 安装使用教程',url:'https://aiworkagent.org/workbuddy/05-skills/',topic:'office',desc:'了解 WorkBuddy 中技能加载、关闭和管理。'},
 {title:'WorkBuddy 皮肤工坊',url:'https://aiworkagent.org/workbuddy/skins/',topic:'office',desc:'浏览原站的皮肤与导入说明。'},
 {title:'豆包工作：知识库变成 Skill',url:'https://aiworkagent.org/doubaowork/case-wiki-to-skill',topic:'automation',desc:'原站案例：把重复处理经验整理成技能草稿。'},
 {title:'千问办公蓝皮书导览',url:'https://aiworkagent.org/qwenwork/',topic:'office',desc:'从任务交付协议到团队治理与案例。'},
 {title:'TraeWork 中文教程中心',url:'https://aiworkagent.org/traework/',topic:'office',desc:'三端协同、办公助理与定时自动化。'},
 {title:'QoderWork 中文教程中心',url:'https://aiworkagent.org/qoderwork/',topic:'office',desc:'本地文件、浏览器自动化与 IM 远程指挥。'},
 {title:'TraeWork 入门路径',url:'https://aiworkagent.org/en/traework/',topic:'office',desc:'原站英文入门与任务路径。'}
];
const w=(id,title,topic,desc,input,steps,check,prompt)=>({id,title,topic,desc,input,steps,check,prompt,kind:'workflow'});
export const workflows=[
 w('meeting-actions','会议纪要转行动清单','office','从会议记录提取已决定事项和待确认项。','周会记录：运营组周五前整理复盘。设计组负责新版封面，时间待定。',['区分已决定事项和讨论意见。','提取任务、负责人、期限及原文依据。','把缺失期限标为待确认，不自动发送通知。'],'逐项核对责任人、期限和原文。','请根据以下会议记录生成行动清单，列出任务、负责人、期限、原文依据；缺失信息写待确认，不要自行补全。'),
 w('review-code','代码审查与复现清单','coding','围绕改动整理可验证的问题，而非泛泛点评。','示例改动：为订单列表添加分页；测试覆盖第一页与空列表。',['阅读变更范围并列出关键假设。','检查边界条件和已有测试。','输出按严重性排序的问题与复现步骤。'],'每条问题应能指向代码证据或明确标为假设。','请审查以下代码变更，优先指出可复现的缺陷；给出位置、触发条件和测试建议，无法确认的内容标为假设。'),
 w('image-brief','海报配图需求拆解','image','把模糊设计想法变成可审阅的画面说明。','活动：周末读书会；用途：手机海报；希望安静、清晰。',['确定用途、尺寸与受众。','拆分主体、场景、色彩和文字区域。','生成两种原创构图说明供选择。'],'检查文字留白、素材授权和品牌规范。','请把下面的海报需求整理成两套画面方案，分别写主体、构图、色彩、文字留白和需确认的问题。'),
 w('video-storyboard','短视频分镜草稿','video','从脚本整理镜头、字幕和素材清单。','脚本：用 30 秒演示如何整理桌面文件，包含前后对比。',['标出开场、过程和结尾。','逐镜写画面、时长、字幕与素材。','检查时长和素材来源。'],'各镜头时长之和符合目标，素材可用且有授权。','请将脚本拆成带时长的分镜表，包含画面、旁白、字幕、素材来源；不要编造事实。'),
 w('audio-transcript','录音转写校对','audio','把转写稿整理成可追溯的文字记录。','转写片段：项目在周四复核；预算数字听不清。',['保留时间点和说话人标记。','标出听不清的部分。','对照原录音复核数字和专名。'],'不把听不清的内容猜成确定事实。','请整理这份转写稿，保留时间点，对不确定的专名和数字标注待核对。'),
 w('evidence-notes','多资料研究笔记','research','整理观点、证据来源与不确定性。','材料 A：试点访谈 12 人；材料 B：8 人提到导入步骤复杂。',['为每份材料编号。','区分事实、推断和待查问题。','输出观点与证据对应表。'],'核查数字、出处和上下文，避免把相关性写成因果。','请根据所给材料整理研究笔记，用来源编号标记每条事实，把推断和待查问题单列。'),
 w('weekly-data','表格周报与数据核对','data','计算汇总、标记异常并生成可核查的周报。','部门,完成,计划\n运营,18,20\n客服,27,30\n产品,12,15',['检查列名、缺失值与重复行。','分别汇总完成数与计划数。','生成周报并列出异常。'],'示例合计为 57/65，完成率约 87.7%；计划为零时不计算比率。','请核对表格列名和数值，计算各行及合计完成率，输出计算过程和异常清单。'),
 w('automation-plan','自动化任务设计','automation','把重复任务拆成触发、处理、审核和失败处理。','需求：每周一汇总公开数据，先生成草稿，人工确认后再发送。',['明确触发条件和输入权限。','定义每步输出、重试及去重。','设置人工确认与失败告警。'],'验证重跑不会重复发送，异常时不会静默失败。','请把以下重复任务设计成自动化流程，列出触发、输入、步骤、权限、失败处理和人工确认点。'),
 w('content-plan','内容选题与排期','marketing','从受众问题生成可验证的选题计划。','受众：刚开始使用 AI 的职场新人；主题：会议记录。',['列出受众的具体问题。','为每个问题写选题与可验证素材。','安排发布节奏并写下验证指标。'],'不要杜撰案例、用户评价或传播数据。','请围绕目标受众与主题提出五个选题，每项包含问题、标题、所需证据和验证指标。'),
 w('writing-edit','文章改写与事实核查','writing','围绕目标读者改写文字，保留可核查事实。','原稿：产品试点收集 12 份反馈；其中 8 份提到导入步骤复杂。',['确认读者和目标语气。','保留数字与原始依据，整理段落。','对照原文检查新增事实。'],'不改变 12 和 8 的含义，不虚构用户评价。','请面向目标读者改写以下文字，保留事实和来源，不添加未验证的数字或案例。'),
 w('personal-plan','旅行计划约束清单','life','先整理旅行限制，再形成可调整的计划。','示例：周末两天；预算 800 元；希望步行少；出发地待补充。',['列出已知条件与缺失信息。','把行程按时间段和交通连接。','将价格和开放时间列为待核实。'],'具体交通、营业时间和价格需另行查证。','请根据这些约束制定旅行计划草稿，标出需要我补充的信息，不要虚构实时价格或营业时间。')
];
const g=(id,title,topic,desc,steps)=>({id,title,topic,desc,steps,kind:'guide'});
export const guides=[
 g('choose-tool','如何为一个任务挑选 AI 工具','office','从任务、材料、权限和验收四项出发，避免只看排行榜。',['写下输入材料和希望得到的交付物。','检查候选工具是否支持文件类型、预算和数据权限。','用同一份非敏感样例跑一遍，记录成功与失败。','按结果选择工具，并保留人工复核步骤。']),
 g('skill-vs-prompt','Prompt、Skill 和工作流有什么区别','automation','用可复用程度和执行边界理解三类资源。',['一次性要求可先写成提示词。','重复任务可整理成技能说明，写清触发条件和输出。','涉及多步工具调用时补上权限、失败处理和人工验收。','在目标平台核对支持的格式和依赖。']),
 g('source-check','怎样核对 AI 生成内容的来源','research','把事实、推断和待确认信息分开，降低引用错误。',['标记回答中的数字、日期和可核查断言。','打开原始来源，检查它是否真的支持该断言。','无法核实时改为待确认，不补写不存在的出处。']),
 g('private-data','使用 AI 前如何处理敏感材料','office','用最小必要数据和清晰授权减少意外暴露。',['先检查组织的保密和外部工具使用规则。','尽量使用去标识化的样例或字段摘要。','确认工具需要哪些权限，不授予多余访问。','输出后检查是否包含不应公开的数据。'])
];
export const collections=[
 {id:'research-to-report',title:'从资料到研究报告',desc:'组合资料整理、来源核查与报告写作，适合研究和选题。',items:['notebook','perplexity','evidence-notes','source-check'],steps:['先确定问题并收集有来源的材料。','用笔记工具整理观点，再核查原文与数字。','把结论、证据和待查问题分别写入报告。']},
 {id:'creative-media',title:'图像到短视频的创作链',desc:'从画面需求、配图到分镜和视频制作的资源入口。',items:['image-brief','firefly','runway','video-storyboard'],steps:['先写画面目标和授权边界。','准备视觉素材并核对构图。','编排分镜，逐镜检查一致性与时长。']},
 {id:'agent-workbench',title:'Agent 的工具与技能入门',desc:'区分技能、连接工具和自动化流程，按需选择入口。',items:['skill-vs-prompt','anthropic-skills','mcp-servers','automation-plan','n8n'],steps:['先确定要重复执行的任务。','检查技能与连接器的权限和运行条件。','设计人工验收与失败处理，再决定是否自动执行。']},
 {id:'office-delivery',title:'办公材料到可验收交付',desc:'从会议记录和表格整理出待办、周报与汇报。',items:['workbuddy','meeting-actions','weekly-data','choose-tool'],steps:['准备去标识化的会议记录或数据表。','按任务执行整理与核算。','人工核对数字、负责人和待确认项。']}
];
