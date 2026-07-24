/* ============================================================
   知丁 PRD 项目模版 · app.js
   数据层 + 渲染层 + 交互层
   ============================================================ */

/* ============ 1. 阶段数据 ============ */
const STAGES = [
  {
    id: 'background', num: '01', icon: '🎯',
    title: '业务背景', subtitle: '搞清楚为什么做',
    gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#6366f1',
    output: '项目背景简报 · 需求初稿',
    steps: [
      {
        title: '识别需求来源',
        desc: '需求是从哪里冒出来的？要分清"老板决策型"、"客户反馈型"、"数据驱动型"、"竞品倒逼型"四种类型。不同来源决定了你后续访谈的优先级和角度。搞错了来源，后面全是白费力气。',
        tips: ['反复追问"为什么要做"，至少追3层，直到挖出真实业务目标',
               '当心"功能清单式需求"——背后往往缺对流程的理解',
               '需求来自老板≠需求正确，依然要做背景调查'],
        substeps: ['确认需求发起方', '追溯触发事件', '评估业务优先级'],
        cases: [
          { project: '米哈游', tag: 'WMS仓配项目', color: '#6366f1',
            content: '米哈游电商部原始需求是「帮我们上一套WMS」。追了三轮才挖出真实目标：618大促时仓库靠Excel管库存，上午发的单下午还在「待出库」，客诉率12%。真实目标是大促前完成系统化，把单日出库能力从800单提升到3000单——而不是「用上WMS」本身。需求来源判断：战略决策型+客户主动推动型。' }
        ]
      },
      {
        title: '约关键干系人访谈',
        desc: '一个需求会涉及多个角色：业务方（提需求的人）、运营方（使用产品的人）、技术方（实现需求的人）、商家/客户（最终受益的人）。缺少任何一个视角都可能导致需求偏差，后期返工成本极高。',
        tips: ['访谈前准备问题清单，用引导式提问，不要让对方自由发散',
               '一定要约到真实"操作者"，不光是"决策者"——操作者才知道真正的痛',
               '跨部门需求建议分批单独访谈，避免立场干扰'],
        substeps: ['梳理干系人列表', '分批约访谈时间', '准备访谈问题清单', '整理访谈纪要']
      },
      {
        title: '梳理业务痛点并量化',
        desc: '痛点要量化，不能只说"很慢"——要说"处理一张单据平均5分钟，日处理量3000单，每天浪费250小时人力"。量化的痛点才能支撑立项理由，也让后续效果评估有标准。',
        tips: ['痛点分级：必须解决 / 应该解决 / 可以解决',
               '痛点要有数据支撑，访谈前先看看相关数据大盘',
               '留意"用户说的痛点"和"用户真正的痛点"之间的差距——后者更重要'],
        substeps: ['现状流程梳理', '痛点收集汇总', '痛点量化评估'],
        cases: [
          { project: '森马', tag: 'RFID入库项目', color: '#10b981',
            content: '访谈前以为痛点是「入库速度慢」。实际访谈仓库主管后发现：RFID标签贴在商品上但系统不支持批量读取，操作员逐件手扫，日均额外消耗6小时人力；更严重的是高峰期积压导致次日出库单拿不到库存，直接影响发货时效。入库速度是表象，库存实时准确性才是P0本质痛点。' }
        ]
      },
      {
        title: '确认项目边界',
        desc: '做什么、不做什么、谁来做——这三个问题必须在项目启动时对齐清楚。边界不清楚，后面会无休止地扯皮，而且每次扯皮PM都在"输"，因为你没有书面依据。',
        tips: ['"不做什么"和"做什么"同等重要，要明确写出来',
               '跨系统需求（OMS+WMS+TMS）要明确各系统的职责边界',
               '确认项目Owner，避免多头管理导致无人真正负责'],
        substeps: ['定义项目范围', '明确不纳入范围', '确认各方职责', '形成背景文档']
      }
    ],
    checklist: [
      '已完成业务负责人1on1访谈', '了解当前业务规模（单量/GMV/商家数）',
      '明确项目触发原因和业务目标', '收集了现有流程的操作截图或视频',
      '获取关键数据指标（异常率/处理时长等）', '确认项目优先级和大致时间节点',
      '输出项目背景文档初稿', '背景文档已与业务方对齐确认'
    ]
  },

  {
    id: 'competitive', num: '02', icon: '🔍',
    title: '竞品分析', subtitle: '站在巨人的肩膀上',
    gradient: 'linear-gradient(135deg,#0891b2,#06b6d4)', color: '#06b6d4',
    output: '竞品对比矩阵 · 差异化判断',
    steps: [
      {
        title: '确定竞品范围',
        desc: '先分清：直接竞品（做同样事情的）、间接竞品（满足同一需求的不同方案）、参考产品（不是竞品但有好的设计可以借鉴）。不要试图分析所有竞品，选3-5个最典型的深挖。',
        tips: ['菜鸟WMS竞品参考：京东WMS、顺丰仓、品牌自研仓（海澜之家/安踏）、云仓SaaS（蛙跑等）',
               '菜鸟OMS竞品参考：旺店通、聚水潭、ERP系统（金蝶/用友）',
               '参考产品不限行业，体验好就值得借鉴'],
        substeps: ['列出直接竞品清单', '列出参考产品清单', '确定重点分析3-5家']
      },
      {
        title: '建立结构化分析维度',
        desc: '随意分析等于没分析。要有结构化的分析框架，保证不同竞品之间的可比性，结果才有说服力。维度通常包括：功能覆盖度、操作路径、系统稳定性、扩展能力、定价模式。',
        tips: ['核心功能覆盖：有没有、好不好、做深没有',
               '用户体验：操作路径长短、容错性、新手引导质量',
               '扩展能力：API开放度、多仓支持、定制化空间'],
        substeps: ['确定分析维度清单', '建立评分标准（1-5分）', '制作对比矩阵模板']
      },
      {
        title: '深挖核心功能差异',
        desc: '竞品比你好在哪里？比你差在哪里？这是竞品分析最核心的价值所在。不要做表面功夫，要找到可以直接影响产品决策的洞察。亲自操作，不要只看截图和文档。',
        tips: ['亲自操作竞品，不要只看截图——很多设计细节截图体现不出来',
               '关注竞品的"隐藏功能"——不在宣传材料里但实际很常用的',
               '访谈用过竞品的商家，了解他们的真实感受和弃用原因'],
        substeps: ['亲自体验竞品核心流程', '收集竞品真实用户反馈', '标注核心功能差异点']
      },
      {
        title: '形成可操作的结论',
        desc: '竞品分析不是目的，结论才是。要明确：哪些功能要借鉴？哪些要做差异化？哪些是竞品的坑要规避？结论要能直接指导产品决策，不能只有描述没有判断。',
        tips: ['结论要可操作：不能只说"竞品A体验好"，要说"竞品A的快速扫描节省30%步骤，我们也应该做"',
               '注意竞品的"外强中干"：前端好看但后端能力弱的情况很常见',
               '竞品分析结论要在需求评审会上作为立论依据'],
        substeps: ['汇总分析结论', '标注借鉴/差异化/规避点', '输出竞品分析报告']
      }
    ],
    checklist: [
      '已确定分析竞品3-5家', '建立了结构化的分析维度',
      '亲自体验了核心竞品', '收集了竞品的用户评价',
      '完成功能对比矩阵', '明确了可借鉴的功能点',
      '明确了差异化方向', '竞品报告已与团队分享'
    ]
  },

  {
    id: 'scenario', num: '03', icon: '🗺️',
    title: '场景分析', subtitle: '搞清楚给谁用、怎么用',
    gradient: 'linear-gradient(135deg,#059669,#10b981)', color: '#10b981',
    output: '场景分析报告 · 核心流程图',
    steps: [
      {
        title: '判断业务模式',
        desc: '菜鸟供应链的业务模式很多，不同模式对OMS/WMS的要求天差地别。要先搞清楚是哪种模式，再讨论产品方案，否则会南辕北辙。',
        tips: ['2C（直接面向消费者）：高时效、小批量多频次、逆向占比高、体验要求高',
               '2B（面向企业客户）：批量发货、按排期交付、对账复杂、更看重稳定性',
               'BC一体（同时服务B/C）：最复杂，需要能力复用和隔离并存，系统架构挑战最大'],
        substeps: ['识别业务方向（2C/2B/BC一体）', '确认仓储模式（菜鸟仓/商家仓）', '确认发货模式（平台发/商家自发）'],
        cases: [
          { project: '米哈游', tag: '纯2C · 高客单价', color: '#6366f1',
            content: '天猫+自营商城，消费者直接下单。商品以手办/限定周边为主，单价200-2000元，SN序列号和订单强绑定，退货率约8%，逆向链路复杂。核心诉求是时效和准确，不是成本。判断依据：不涉及B端对接、无批量发货需求、高价值商品需序列号管控。' },
          { project: '森马', tag: 'BC一体 · 同仓双模式', color: '#10b981',
            content: '同一个仓既发天猫2C散单（单次1-3件），又发门店补货2B批发单（单次500+件）。两种业务的拣选方式、打包规则、出库复核逻辑完全不同，但库存共用。最大挑战是两套逻辑在同一套系统里并存且互不干扰——这是BC一体最难的地方。' }
        ]
      },
      {
        title: '分析仓配关系',
        desc: '仓是谁的？配是谁送的？这决定了系统对接的复杂度。菜鸟的特殊性在于：仓、配、OMS/WMS可以由不同主体提供，组合灵活但对接复杂，要逐一梳理清楚。',
        tips: ['菜鸟仓+菜鸟配：最标准，全自研，但要做好SLA承诺',
               '菜鸟仓+第三方配：需要面单集成，注意运单号回传时序',
               '商家自有仓+菜鸟配：WMS是外部系统，靠奇门/API对接，注意字段映射'],
        substeps: ['梳理仓的归属', '梳理配送网络', '识别系统对接点', '确认数据回传链路']
      },
      {
        title: '识别关键链路节点',
        desc: '从一笔订单下达到最终收货，经过哪些系统、哪些节点？每个节点数据是什么？这是PRD的核心骨架，必须梳理清楚才能开始写方案。',
        tips: ['正向链路：OMS接单→履约处理→WMS出库→TMS配送→消费者签收',
               '逆向链路：退货申请→物流揽收→WMS收货→OMS处理退款',
               '异常链路：拦截、换配、客服处理、超时未送达',
               '每个节点明确：触发条件、处理逻辑、数据格式、异常处理'],
        substeps: ['绘制正向流程图', '绘制逆向流程图', '梳理异常分支', '标注系统交互点']
      },
      {
        title: '绘制场景全景地图',
        desc: '把所有场景整理成一张大图：横轴是时间线，纵轴是不同角色（消费者/商家/仓操作员/客服）。这是跟各方对齐需求最直观的工具，评审会上用这张图说话。',
        tips: ['场景地图分层：战略层（为什么）→业务层（做什么）→系统层（怎么做）',
               '优先梳理高频场景，长尾场景放到第二期',
               '场景地图必须拉着业务方一起过，确保没有遗漏'],
        substeps: ['整理用户角色列表', '绘制场景全景图', '标注高频/低频/异常场景', '与业务方对齐确认']
      }
    ],
    checklist: [
      '明确了业务模式（2C/2B/BC一体）', '确认了仓配归属关系',
      '梳理了OMS→WMS→TMS完整链路', '绘制了正向流程图',
      '梳理了逆向流程', '列出了主要异常场景',
      '场景地图已与业务方对齐', '输出了场景分析报告'
    ]
  },

  {
    id: 'capability', num: '04', icon: '⚖️',
    title: '能力对比', subtitle: '哪些能复用，哪些要新做',
    gradient: 'linear-gradient(135deg,#b45309,#f59e0b)', color: '#f59e0b',
    output: '能力 Gap 矩阵 · 需求优先级清单',
    steps: [
      {
        title: '梳理 OMS 现有能力',
        desc: '菜鸟OMS已有哪些核心能力？先把家底摸清楚，才知道要补什么、改什么。重点梳理：订单接入能力、履约规则配置、预处理拦截、逆向管理。',
        tips: ['OMS核心能力：订单接入(平台/奇门/API)、审核、履约计划、出库预处理、拦截换配、逆向',
               '区分"平台标准能力"和"项目定制能力"，后者不一定能直接复用',
               '查看配置项——很多"需求"其实已经有开关可以解决，零成本'],
        substeps: ['梳理OMS功能模块清单', '标注每个模块的能力边界', '识别配置化能力', '输出OMS能力地图']
      },
      {
        title: '梳理 WMS 现有能力',
        desc: '菜鸟WMS的能力体系更深：从入库、库存管理、拣选、打包、出库复核到发运，每个环节都有很多子能力。做需求前必须摸清，避免重复造轮子。',
        tips: ['WMS核心能力：入库(收货/上架/质检)、库存(盘点/类型管理)、出库(拣选/播种/打包/复核)',
               '特别注意：RFID能力、SN序列号采集、2B/2C差异处理、容器管理',
               '问清楚：哪些是"产品能力"，哪些是"配置能力"——配置的比新开发便宜得多'],
        substeps: ['梳理WMS功能模块清单', '标注入库/库存/出库能力边界', '识别现有约束条件', '输出WMS能力地图']
      },
      {
        title: '建立 Gap 矩阵',
        desc: '把需求清单和现有能力对比，找出Gap。Gap分三类：完全缺失（要新建）、有但不足（要增强）、有但未配置/开放（成本极低）。矩阵要逐项过，不能凭感觉。',
        tips: ['Gap矩阵格式：需求项 | 现有能力 | Gap程度 | 解决方案（新建/增强/配置）',
               '优先级排序：P0核心链路缺失 > P1功能增强 > P2优化锦上添花',
               '每个Gap都要评估：实现成本、影响范围、紧急程度，三项都要有'],
        substeps: ['建立Gap矩阵模板', '逐项评估能力差距', '标注P0/P1/P2优先级', '确认技术实现方向'],
        cases: [
          { project: '米哈游', tag: 'ERP关单 Gap', color: '#f59e0b',
            content: '关键Gap发现：ERP（金蝶）会主动关闭入库计划单，但WMS不感知这个动作。真实场景：WMS已开始收货作业，ERP因采购变更把计划单关掉，结果货已物理入库但单据状态异常，库存账实不符。现有WMS能力：完全缺失（Gap等级P0）。解决方向：新建「ERP主动关单协同」能力——WMS感知关单指令后，根据收货进度决定是否允许继续操作，并触发库存还原或确认逻辑。' }
        ]
      },
      {
        title: '决策新建 or 复用',
        desc: '这一步是和技术对齐的关键。每个需求项要明确：是新建功能？复用现有能力配置解决？还是通过API集成？不同方案的成本和风险差异巨大，这个决策会影响整个排期。',
        tips: ['优先复用：成本低、稳定高、不引入新风险——这是最优解',
               '谨慎新建：新功能意味着新的维护成本、测试成本、后续迭代成本',
               '配置化最理想：零开发成本，但要确认配置后的边界条件和异常情况',
               'API集成：适合跨系统复用，注意接口稳定性和版本管理'],
        substeps: ['每个Gap确认解决方式', '评估各方案工作量', '与架构师/技术负责人对齐', '形成最终需求清单']
      }
    ],
    checklist: [
      '梳理了OMS现有功能模块', '梳理了WMS现有功能模块',
      '建立了Gap矩阵', '每个Gap都有优先级标注',
      '确认了哪些能力可配置化解决', '与技术负责人对齐了解决方向',
      '输出了最终需求清单（含优先级）', '需求清单已与业务方确认',
      '评估了整体工作量', '确认了哪些是V1必做哪些是V2迭代'
    ]
  },

  {
    id: 'design', num: '05', icon: '📐',
    title: '方案设计', subtitle: '把需求变成可实现的方案',
    gradient: 'linear-gradient(135deg,#7c3aed,#a855f7)', color: '#a855f7',
    output: 'PRD 文档 · 流程图 · 接口需求说明',
    steps: [
      {
        title: '功能结构拆解',
        desc: '把需求清单变成有层级的功能结构树：一级是模块，二级是功能，三级是具体操作/配置项。结构清晰了，PRD才能清晰，开发才能按模块拆分任务，估工作量才准确。',
        tips: ['按角色拆分：仓操作员的视角、商家的视角、系统自动处理的逻辑',
               '按场景拆分：正常流程功能、异常处理、管理后台配置',
               '功能结构要和技术架构对应，否则开发难以分工'],
        substeps: ['绘制功能结构树', '按角色/场景分类', '标注必须有/可选', '与技术确认合理性']
      },
      {
        title: '核心流程设计',
        desc: '主干流程要画清楚：正常情况下从A到B经过哪些步骤、判断条件、数据变更。每个节点说清楚：做什么、谁来做、产生什么结果。流程图用泳道区分系统和人工操作。',
        tips: ['流程图工具：draw.io（免费好用）、Figma、ProcessOn都可以',
               '用泳道区分：系统自动处理 vs 人工操作 vs 第三方系统',
               '每个判断节点都要有"是/否"两条完整路径，不能有单向箭头',
               '不要在流程图写"处理xxx"——要写具体的处理逻辑是什么'],
        substeps: ['绘制主干业务流程图', '标注系统/人工操作节点', '确认数据状态变更', '评审流程图合理性']
      },
      {
        title: '异常分支设计',
        desc: '异常场景是PRD最难写、最容易遗漏的部分，也是bug最多的地方。一个好的PM要比开发更早想到各种边界情况，并给出处理方案，而不是让开发自己"随便处理"。',
        tips: ['常见异常类型：数据缺失、操作超时、重复提交、状态不一致、第三方接口失败',
               '每个异常说明：怎么发现？怎么提示用户？怎么处理？能否自动恢复？',
               '异常提示文案要和UX设计师一起定，用用户看得懂的语言',
               '影响主链路的异常P0，先设计这些'],
        substeps: ['列出所有异常类型（不少于10个）', '为每个异常设计处理方案', '确认异常提示文案', '与客服运营对齐'],
        cases: [
          { project: '森马', tag: 'RFID SN 原子性阻塞', color: '#10b981',
            content: '关键异常场景：一个SKU下有多个RFID标签，中途设备断电或网络超时会造成「部分SN写入」——系统认为这批货已入库，实际只入了60%，库存虚增。方案设计：同一SKU的SN采集未全部完成前，提交按钮禁用，界面实时显示「已采集N个/共M个」，强制操作员采集完整后才允许提交。这个原子性阻塞机制是整个RFID方案最核心的安全防线，缺少它会导致系统性的库存数据污染。' }
        ]
      },
      {
        title: '接口协议约定',
        desc: '跨系统需求（OMS→WMS→TMS）必须明确接口协议：谁调谁、传什么字段、什么时候传、失败怎么处理。这个约定越早越好，晚了联调阶段会有大量返工。',
        tips: ['接口文档包含：请求参数、响应参数、状态码说明、异常处理、幂等性设计',
               '菜鸟内部推荐奇门协议标准，注意字段版本号',
               'PM不需要写代码，但要能看懂接口文档并发现逻辑漏洞',
               '字段命名要有业务含义，不要用缩写或拼音'],
        substeps: ['梳理跨系统交互点', '输出接口需求说明', '与技术对齐接口设计', '确认接口验收标准']
      }
    ],
    checklist: [
      '完成功能结构树', '绘制了主干流程图（含泳道）',
      '枚举了主要异常场景（不少于10个）', '每个异常都有处理方案',
      '与技术对齐了跨系统接口', 'PRD文档已完成初稿',
      'PRD包含：背景/目标/功能说明/流程图/异常/非功能需求', 'UI设计稿与PRD关联',
      'PRD已通过自检', '已与主要干系人预审'
    ]
  },

  {
    id: 'schedule', num: '06', icon: '📅',
    title: '排期评审', subtitle: '对齐时间，对齐预期',
    gradient: 'linear-gradient(135deg,#0e7490,#06b6d4)', color: '#06b6d4',
    output: '项目排期表 · 评审结论',
    steps: [
      {
        title: '工作量拆解与估点',
        desc: '把PRD里的功能拆解成可以估算的任务单元，然后和开发、测试一起估点。不要自己估——要让执行者估，PM的工作是提供清晰的需求，不是替开发算工时。',
        tips: ['任务粒度：一个任务不超过2天工作量，太大就继续拆',
               '按模块拆分：前端/后端/测试/联调分别估，不要混在一起',
               '留20-30%的Buffer：需求变更、环境问题、联调时间一定会用到',
               '依赖关系要标注清楚：A做完才能做B，否则关键路径算不对'],
        substeps: ['将功能拆解成任务', '组织开发测试估点', '标注任务依赖关系', '计算关键路径']
      },
      {
        title: '需求优先级排序',
        desc: '不是所有功能都要在V1上线。用P0/P1/P2分级，把"必须有的"和"最好有的"区分开来，主动砍掉V1不必要的范围，换取按时上线和质量保证。',
        tips: ['P0：没有这个功能，业务完全跑不通——必须做',
               'P1：缺少这个功能，体验很差但可以临时绕过——应该做',
               'P2：有了更好没有也行——V2迭代',
               '记住：每次推迟发布的背后，都有一个被低估的P2需求在作怪'],
        substeps: ['按P0/P1/P2对需求分级', '与业务方确认优先级', '确定V1发布范围', '输出V2/V3迭代计划']
      },
      {
        title: '准备评审材料',
        desc: '评审会不是讨论会，是确认会。材料要提前发给所有参与者，让大家有时间思考，评审时聚焦在"有争议的点"上，高效讨论，会后快速推进。',
        tips: ['评审材料：PRD文档、设计稿、排期表、遗留问题清单',
               '提前24小时发出，不要在会议开始时才共享——太不尊重人',
               '提前功课：预判对方会提什么问题，准备好应对方案',
               '遗留问题标注：必须在评审会解决 vs 会后异步解决'],
        substeps: ['整理PRD最终版', '确认设计稿完成', '整理遗留问题清单', '提前发送材料（24h前）']
      },
      {
        title: '组织并主持评审会',
        desc: '评审会目标：对齐理解、发现风险、确定方案。高效的评审会不超过2小时，不逐字读PRD，聚焦有争议的点。每个结论有Owner和Deadline，会后发纪要。',
        tips: ['邀请人：PM（主讲）、开发负责人、测试负责人、业务方代表',
               '会议结构：5min背景→20min方案讲解→聚焦讨论争议点→确认结论行动项',
               '不要在评审会上现场改方案，记下来会后讨论',
               '评审会后24小时内发会议纪要，确认所有行动项的Owner和时间'],
        substeps: ['发送评审邀请（含材料）', '主持评审会议', '记录决策和行动项', '24h内发会议纪要']
      }
    ],
    checklist: [
      '功能已按P0/P1/P2分级', 'V1发布范围已与业务方确认',
      '开发工作量已估点', '测试工作量已估点',
      '排期表已输出（含缓冲期）', '评审材料提前24h发出',
      '评审会已完成', '所有遗留问题有Owner',
      '会议纪要已发送', '项目Kickoff已完成'
    ]
  },

  {
    id: 'launch', num: '07', icon: '🎉',
    title: '发布落地', subtitle: '稳稳地上线',
    gradient: 'linear-gradient(135deg,#be185d,#ec4899)', color: '#ec4899',
    output: '上线验收报告 · 监控大盘',
    steps: [
      {
        title: 'PM 亲自做功能验收',
        desc: 'PM要亲自做一遍完整的功能验收，不能只看测试报告。站在用户视角走一遍核心流程，找到测试用例里没有覆盖到的问题。测试是QA的工作，但验收是PM的责任。',
        tips: ['验收环境用类生产数据，不要只用测试数据——边界情况只有真实数据才会暴露',
               '重点验收：P0核心流程 × 全场景路径 × 跨系统联调',
               '性能验收：大批量下单/出库时的响应时间是否符合SLA',
               '验收完出具验收报告，记录发现的问题和处理结果'],
        substeps: ['准备验收用例', '完成核心功能验收', '完成跨系统联调验收', '输出验收报告']
      },
      {
        title: '制定灰度发布策略',
        desc: '不要一次性全量上线。先选择小范围商家/仓库开放，观察3-7天数据，没问题再扩大范围。灰度可以把线上事故的影响控制在最小范围，这是负责任的PM必备素养。',
        tips: ['灰度维度：按仓库（先1个仓）、按商家（先内部测试商家）、按流量比例（先5%）',
               '灰度期3-7天，根据功能复杂度和风险程度调整',
               '灰度期间必须有人盯：每天看数据，快速响应反馈',
               '必须准备回滚方案：灰度出问题时怎么快速回滚，谁来执行'],
        substeps: ['确定灰度范围和策略', '准备回滚方案（必须）', '执行灰度发布', '监控灰度期数据']
      },
      {
        title: '配置上线监控',
        desc: '上线不是终点，是一个新的起点。上线后要盯着关键指标，确认功能按预期工作，用户没有出现预料之外的问题。前3天是最关键的窗口期。',
        tips: ['监控指标：错误率、接口响应时间、功能使用率、客服工单量',
               '告警设置：关键指标超出阈值要自动报警，不能靠人工盯',
               '上线第一周不要排新需求，专心盯线上——出了问题要能立刻响应',
               '每日看板review：上线后前7天每天看一次数据'],
        substeps: ['配置监控大盘', '设置关键指标告警', '建立反馈收集渠道', '每日看板review机制']
      },
      {
        title: '业务培训与上线沟通',
        desc: '功能上线了但用户不会用，等于没上线。要及时做培训，产出操作手册，帮助各角色快速上手。重要功能变更要提前预告，不要让用户猝不及防。',
        tips: ['培训对象：仓库操作员、商家对接人、运营、客服——每个角色培训重点不同',
               '培训方式：视频+文字说明 >> 纯文字文档——操作员不爱看长文',
               '准备FAQ文档，减少重复咨询，提升用户自助解决率',
               '上线公告要简洁：说清楚改了什么、怎么用，不要写成新闻稿'],
        substeps: ['输出操作手册', '组织分角色培训', '发布更新公告', '建立问题反馈渠道']
      }
    ],
    checklist: [
      'PM完成核心功能验收', '跨系统联调验收通过',
      '性能测试通过', '确定了灰度发布策略',
      '回滚方案已准备', '监控大盘已配置',
      '关键指标告警已设置', '操作手册已输出',
      '业务培训已完成', '上线公告已发布'
    ]
  },

  {
    id: 'review', num: '08', icon: '🔄',
    title: '复盘迭代', subtitle: '让每次项目都比上次更好',
    gradient: 'linear-gradient(135deg,#064e3b,#10b981)', color: '#10b981',
    output: '复盘报告 · 下一迭代计划',
    steps: [
      {
        title: '收集上线后数据',
        desc: '上线2-4周后，收集足够的数据做分析。数字会告诉你：哪些功能被高频使用、哪些几乎没人用、哪些功能引发了大量异常工单。数据不会说谎，感觉会。',
        tips: ['对比上线前后核心指标：处理时长、错误率、用户完成率',
               '收集用户反馈：客服工单、操作员口头反馈、商家投诉',
               '注意"沉默的问题"：用户不投诉但在绕路的情况更危险',
               '数据要分层：整体数据 vs 不同类型商家/仓库的差异'],
        substeps: ['收集上线后运营数据', '整理用户反馈', '对比核心指标', '识别异常数据点']
      },
      {
        title: '目标达成评估',
        desc: '回到项目启动时定的目标：实现了吗？没实现的原因是什么？是需求做错了、实现有偏差，还是目标设定本身就有问题？诚实面对，不要粉饰。',
        tips: ['目标要量化评估：不能说"提升了效率"，要说"处理时长从5分钟降到2分钟，达成目标"',
               '未达成的目标要有原因分析：什么阻碍了？是产品问题还是运营问题',
               '超预期的成果也要记录，下次可以作为经验复用',
               '和业务方一起做评估，保持对齐，不要单方面下结论'],
        substeps: ['对比项目目标和实际结果', '分析未达成原因', '记录超预期成果', '输出目标达成报告']
      },
      {
        title: '经验沉淀',
        desc: '把这个项目的经验变成可以复用的知识。哪些方法有效？哪些踩了坑？记录下来，下个项目不要重蹈覆辙，也让团队其他人受益。',
        tips: ['经验沉淀格式：场景 + 方法 + 结果——三要素缺一不可',
               '踩坑记录要包含：如何避免——不只是描述现象',
               '好的经验要分享给团队，不要藏着——分享者受益最多',
               '知识库要持续更新，写了不用等于没写'],
        substeps: ['整理踩坑清单', '整理成功经验', '输出可复用方法论', '分享给团队']
      },
      {
        title: '规划下一迭代',
        desc: '基于这次的数据和反馈，规划下一个版本的优化方向。迭代是产品进化的节奏，每次小步快跑比大版本憋大招更安全，风险更可控。',
        tips: ['迭代优先级：用户反馈强烈的问题 > 数据显示的瓶颈 > 技术债务清理 > 新功能',
               '下一迭代目标要更清晰——因为你有数据支撑了，不再是瞎猜',
               '迭代计划要与业务方对齐，确保产品和业务的优先级一致',
               '建立定期复盘节奏：每季度一次大复盘，每次上线后小复盘'],
        substeps: ['收集下一迭代需求池', '按优先级排序', '输出迭代计划', '与团队对齐下一步']
      }
    ],
    checklist: [
      '收集了上线后2-4周的数据', '整理了用户反馈和客服工单',
      '对比了核心目标达成情况', '记录了项目踩坑',
      '记录了成功经验', '经验分享给了团队',
      '完成复盘报告', '下一迭代计划已输出',
      '迭代计划与业务方对齐', '复盘会议已完成'
    ]
  }
];

/* ============ 2. GitHub 部署指南数据 ============ */
const DEPLOY_STEPS = [
  {
    num: '01', title: '注册 GitHub 账号',
    desc: '打开 github.com，点击右上角 "Sign up"，填写邮箱、用户名、密码完成注册。注册后邮箱会收到验证邮件，点击确认即可。用户名建议用你的英文名，因为它会出现在网址里。',
    link: 'https://github.com/signup', linkText: '👉 点这里去注册 →',
    note: '如果已经有账号，直接登录就好，跳到下一步'
  },
  {
    num: '02', title: '新建一个代码仓库',
    desc: '登录后点击右上角的 "+" → "New repository"。仓库名填写 zhiding-prd，选择 Public（公开），勾选 "Add a README file"，然后点击绿色的 "Create repository" 按钮。',
    link: null, linkText: null,
    note: '仓库名会出现在你的网址里，比如：你的用户名.github.io/zhiding-prd'
  },
  {
    num: '03', title: '上传你的三个网页文件',
    desc: '进入刚创建的仓库，点击 "Add file" → "Upload files"。把本地的 index.html、style.css、app.js 三个文件拖进去，底部填写一下提交说明（比如"第一次上传"），然后点击 "Commit changes"。',
    link: null, linkText: null,
    note: 'index.html 必须是这个名字——它是网站的入口，GitHub Pages 会自动识别'
  },
  {
    num: '04', title: '开启 GitHub Pages',
    desc: '进入仓库页面，点击上方 "Settings"（设置）→ 左侧菜单 "Pages"。在 "Source" 下面选择 "Deploy from a branch"，Branch 选 main，文件夹选 /(root)，然后点击 Save 保存。',
    link: null, linkText: null,
    note: '等待 1-3 分钟，GitHub 在帮你自动发布，页面会刷新显示网址'
  },
  {
    num: '05', title: '你的网页上线了！🎉',
    desc: '回到 Settings → Pages 页面，你会看到一个绿色框框里的网址，类似：https://你的用户名.github.io/zhiding-prd/，点击就能访问！把链接分享给任何人，全球都能访问。',
    link: null, linkText: null,
    note: '以后每次修改文件，重新上传覆盖，网站会在几分钟内自动更新'
  }
];

/* ============ 3. 案例数据 ============ */
const CASE_STUDIES = [
  {
    id: 'mihoyo',
    name: '米哈游仓配项目',
    subtitle: '仓配一体 · 商品资料 · 虚拟出入库 · 库存对账 · 结算闭环',
    tag: '游戏周边 / 仓配一体化',
    color: '#8b5cf6',
    glow: 'rgba(139,92,246,.35)',
    icon: '🎮',
    metrics: ['日均纯配单量1W+', '仓配双主体结算', 'T+0库存差异邮件'],
    summary: '严格按钉钉 PRD 正文整理：米哈游不是单一出库优化，而是从原纯配合作升级为仓配一体项目。方案覆盖奇门出入库履约、商品 IP 与三级类目透传、新品认证数据回写、虚拟出入库自动关单、发货优先级下沉、逻辑仓库存快照对账，以及仓配两套合同主体下的结算字段加工。',
    sections: [
      { title: '项目背景', icon: '🌌', text: '<p>米哈游项目原先已中标纯配标的，货主为 2220222369459，日均纯配单量 1W+，并已对接班牛系统及中通、圆通发货链路。后续又中标仓项目，需要全量接入仓配履约，上游推单统一使用仓货主，但仓配在商务上仍区分两套合同和两个主体进行结算。</p><p>因此，这个项目的核心不是单个页面增强，而是把上游 ERP、CNAP、货品、库存、出库、CNI 对账、结算等多个域串成可落地的仓配一体链路。</p>' },
      { title: '业务价值', icon: '💎', text: '<ul><li>收入侧：在纯配标的基础上新增仓标的，从单一配送升级为仓配一体服务，提升客户合作深度和生命周期价值。</li><li>运营侧：用一个物理仓加多个库存类型映射上游多个逻辑仓，让正品、残次及细分残次类型可以精细化管理。</li><li>履约侧：将商家个性化发货优先级透传到汇单和智能波次，支持急、高、中、低不同时效订单差异化履约。</li><li>协同侧：商品 IP、三级类目、新品认证数据、库存对账结果都能在系统间闭环，减少人工沟通和线下表格。</li></ul>' },
      { title: '核心需求', icon: '🧩', text: '<ul><li>商品资料：将上游奇门商品接口的 brandName 映射到货品品牌/IP，并在库存查询展示和导出。</li><li>类目拆解：将 categoryName 按间隔符拆成一级、二级、三级货品类别，应用到库存管理查询。</li><li>新品认证：货品新品认证后的长宽高、重量、体积、箱规等数据批量回写商家 ERP。</li><li>虚拟出入库：识别上游出入库单上的 platform_code 标记，由 AP mock 关单，内部库存不变且免计费。</li><li>发货优先级：把 shippingPriority 映射为急、高、中、低，并应用于波次汇总、智能波次、订单生产筛选。</li><li>逻辑仓信息：入库单 warehouseName 透传到备注，便于仓内和商家沟通。</li><li>库存对账：接收上游每日凌晨 2 点库存快照，CNI 清洗后与菜鸟库存比对，每天上午 9 点邮件发送差异。</li><li>结算加工：基于包裹拣选类型、拣选单号、拣选单包裹数等字段加工结算元数据，支撑仓配两主体合同报价。</li></ul>' },
      { title: '方案设计', icon: '🛠️', text: '<p>整体采用“标准奇门协议 + CNAP 个性化映射 + 各业务域承接”的方案。出入库主链路继续复用 taobao.qimen.entryorder.create、stockout.create、entryorder.confirm、stockout.confirm 等协议，个性化部分通过 CNAP 做字段映射和 mock 关单。</p><p>库存对账上，AP 接收上游多个逻辑仓库存快照，依据仓库对照映射表清洗为菜鸟物理仓和库存类型，再由 CNI 按 SKU 维度对比 OMS 库存量和菜鸟库存数，仅输出有差异的数据并邮件推送。出库侧则把发货优先级与拣选类型字段下沉到汇单、智能波次和包裹信息，支撑现场履约和结算。</p>' },
      { title: '落地效果', icon: '🚀', text: '<ul><li>仓配一体：从纯配服务扩展到仓内履约、配送、库存对账、结算的完整合作模式。</li><li>库存透明：上游多逻辑仓被统一映射到菜鸟物理仓和库存类型，每日 T+0 输出差异表。</li><li>作业提效：仓库可按 IP、三级类目、发货优先级等维度查询、筛选、导出，减少人工查找。</li><li>财务闭环：包裹侧补齐拣选类型、拣选单号、拣选单包裹数，为仓配分主体计费提供数据基础。</li></ul>' },
      { title: '方法论启发', icon: '🧠', text: '<p>这个案例体现的是“不要只接需求表面字段，要先识别业务合同、系统边界和数据闭环”。PRD 里每个字段都不是孤立字段，它背后分别对应履约效率、库存可信度、客户体验、财务结算和后续可复制能力。</p>' }
    ]
  },
  {
    id: 'senma',
    name: '森马 RFID 项目',
    subtitle: '入库 · 2C散单复核 · 2B组包复核 · SN流水回告',
    tag: '服饰全渠道 / RFID SN全流程',
    color: '#10b981',
    glow: 'rgba(16,185,129,.32)',
    icon: '📡',
    metrics: ['50件5-10秒采集', 'SN覆盖率目标100%', '数据准确率≥99.5%'],
    summary: '严格按钉钉 PRD 正文整理：森马 RFID 不是只做入库，而是围绕 balabala 西南仓一物一码全链路追溯，新增 RFID 设备数据采集通道，覆盖采购入、调拨入、销退入、2C 散单复核、2B 组包复核，并在出入库完成后通过 AP 网关将 SN 流水回告森马 SN 系统。',
    sections: [
      { title: '项目背景', icon: '👕', text: '<p>森马西南仓服务服饰行业 2B/2C 全渠道，balabala 品牌占比较高，在仓 SKU 约 40W+，月均出库订单 15W+。集团层面要试点 SN 全流程管控，在吊牌 RFID 芯片中存储 SKU 和 SN 信息，实现防伪防串货、渠道管控和品质溯源。</p><p>原流程依赖 RF 手持设备逐件扫描一维条码，单件约 3 秒，整箱 50-100 件完整采集要 3-5 分钟；出库复核逐件扫 SN 会直接拖慢整体出库效率。</p>' },
      { title: '业务价值', icon: '⚡', text: '<ul><li>效率：RFID 批量读取替代逐件扫码，50 件采集从 3-5 分钟缩短到 5-10 秒，采集耗时目标降低 95%+。</li><li>成本：仓运营测算约 0.13 元/件成本节省，原专职 SN 采集可转为复核员兼顾。</li><li>追溯：出入库完成后自动回告 SN 流水，让集团侧数据落库，形成一物一码全链路可追踪。</li><li>准确：通过格式校验、SKU 匹配、数量校验、库内状态校验、去重和异常阻塞，目标数据准确率 ≥99.5%。</li></ul>' },
      { title: '核心需求', icon: '🎯', text: '<ul><li>设备接入：WMS 前端对接智链通本地 HTTP API，支持 /api/start、/api/stop、/api/readtagsandsku。</li><li>入库采集：采购入、调拨入、销退入支持 RFID 批量读取，多 SKU 混读后按 SKU 自动聚合。</li><li>出库采集：2C 散单复核和 2B 组包复核支持 RFID 批量采集，不再逐件扫 SN。</li><li>多次累加：同一 SKU 多件商品可分批投放，多次读取结果自动累加去重，支持删除和重置。</li><li>流水回告：出入库完成后通过 taobao.qimen.order.sn.report 或商家接口协议回告森马 SN 系统。</li><li>灰度开关：按仓 + 货主维度控制 RFID_COLLECT_ENABLE，按 RFID_COLLECT_MODE 在方案 A 和方案 B 间切换。</li></ul>' },
      { title: '方案设计', icon: '🧱', text: '<p>推荐方案 B：WMS 前端主动调用本地 HTTP API。进入 SN 采集状态时调用 /api/start 清空历史 EPC，操作员点击“读取 RFID”后调用 /api/readtagsandsku，入参 readTimes=1000、isDistinct=true，设备返回 epc、uniqueCode、rfidCode、sku、lastReadTime 等结构化数据，确认或离开页面时调用 /api/stop。</p><p>入库侧从“定位 SKU 后单 SKU 读取”升级为“定位入库单后批量投放多 SKU 商品”，系统按 SKU 聚合并对比计划数、已收数和差异数。出库侧覆盖散单复核和组包复核，读取后自动勾选匹配 SN、更新进度条，并在确认提交后落库。</p>' },
      { title: '异常与风控', icon: '🛡️', text: '<ul><li>入库：SN 格式错误、计划外 SKU、重复入库、多读、解析失败、设备超时等场景按 SKU 维度阻塞；任一 SN 异常，则该 SKU 本次读取整批不写入。</li><li>出库：SN 非库内、SN 与订单 SKU 不匹配、超量复核、跨订单串读、设备超时等场景拒绝写入，避免错发和库存污染。</li><li>去重：设备层 isDistinct=true 加前端双重去重，重复扫码不重复录入。</li><li>降级：方案 B 设备 HTTP 服务异常时，可切换方案 A 模拟键盘输入；必要时关闭 RFID_COLLECT_ENABLE 回到 RF 扫码模式。</li></ul>' },
      { title: '回告与灰度', icon: '🔁', text: '<p>SN 流水回告关注入库单和发货单两个方向：入库 sourceCode 固定 semir；出库 2C targetCode 固定 XFZ、targetName 为消费者，2B 反查 erpShopCode 和 customerName，查不到兜底 semir/森马。灰度分三阶段：先西南仓 + balabala 入库，第二阶段扩到入库 + 出库全场景，第三阶段再推广到其他仓和其他 RFID 货主。</p>' },
      { title: '落地效果', icon: '📈', text: '<ul><li>入库：支持正向入库和销退入库批量 SN 采集，多 SKU 混读后自动聚合校验。</li><li>出库：支持 2C 散单复核和 2B 组包复核 RFID 采集，分批读取、累计采集、确认提交。</li><li>系统：WMS-IB、WMS-OB、通用校验服务、CNAP AP 网关共同形成出入库 SN 全链路。</li><li>经营：从“人工逐件扫码”升级为“设备批量读取 + 系统自动校验 + SN 自动回告”，支撑森马集团的一物一码追溯试点。</li></ul>' }
    ]
  }
];

/* ============ 4. 渲染函数 ============ */

function renderSidebarNav() {
  const nav = document.getElementById('sb-nav');
  const items = [
    { id: 'home', icon: '⌂', label: '返回首页', special: true, action: 'backHome()' },
    { id: 'sec-pipeline', icon: '🗺️', label: '方法论阐述', special: true },
    { id: 'sec-cases', icon: '✨', label: '案例说明', special: true },
    ...STAGES.map(s => ({ id: `sec-${s.id}`, icon: s.icon, label: s.title, num: s.num, color: s.color }))
  ];

  nav.innerHTML = items.map(item => {
    const numHtml = item.num
      ? `<span class="nav-num">${item.num}</span>`
      : `<span class="nav-num" style="${item.amber ? 'background:rgba(245,158,11,.18);color:#f59e0b' : 'background:rgba(99,102,241,.15);color:#6366f1'}">${item.icon}</span>`;
    return `<a class="nav-item" data-target="${item.id}" onclick="${item.action || `goTo('${item.id}')`}">${numHtml}<span>${item.label}</span></a>`;
  }).join('') + '<div class="nav-sep"></div>';
}

function renderPipeline() {
  const container = document.getElementById('pipeline');
  container.innerHTML = STAGES.map((s, i) => `
    <div class="pipe-node" onclick="goTo('sec-${s.id}')">
      <div class="pipe-card" style="--pipe-color:${s.color}">
        <div class="pipe-num">${s.num}</div>
        <div class="pipe-icon">${s.icon}</div>
        <div class="pipe-label">${s.title}</div>
      </div>
    </div>
    ${i < STAGES.length - 1 ? '<div class="pipe-arrow">›</div>' : ''}
  `).join('');
}

function renderCaseStudies() {
  const cards = document.getElementById('case-cards');
  const detail = document.getElementById('case-detail');
  if (!cards || !detail) return;

  cards.innerHTML = CASE_STUDIES.map((c, i) => `
    <article class="floating-case-card ${c.id}" data-case="${c.id}" onclick="if(this.dataset.skipClick!=='1')openCaseDetail('${c.id}')" style="--case-color:${c.color};--case-glow:${c.glow};--float-delay:${i * 1.7}s">
      <div class="case-card-shine"></div>
      <div class="case-card-top">
        <div class="case-card-icon">${c.icon}</div>
        <div>
          <div class="case-card-tag">${c.tag}</div>
          <h3>${c.name}</h3>
          <p>${c.subtitle}</p>
        </div>
      </div>
      <div class="case-card-summary">${c.summary}</div>
      <div class="case-metrics">
        ${c.metrics.map(m => `<span>${m}</span>`).join('')}
      </div>
      <button class="case-open-btn" onclick="event.stopPropagation();openCaseDetail('${c.id}')">查看项目说明 →</button>
    </article>
  `).join('');

  detail.innerHTML = `<div class="case-empty">点击上方任一项目卡片，查看完整项目说明</div>`;
  setupCaseDrag();
}

function openCaseDetail(caseId) {
  const c = CASE_STUDIES.find(item => item.id === caseId);
  const detail = document.getElementById('case-detail');
  if (!c || !detail) return;

  detail.innerHTML = `
    <div class="case-detail-card" style="--case-color:${c.color};--case-glow:${c.glow}">
      <div class="case-detail-head">
        <div class="case-detail-icon">${c.icon}</div>
        <div>
          <div class="case-detail-tag">${c.tag}</div>
          <h2>${c.name}</h2>
          <p>${c.subtitle}</p>
        </div>
      </div>
      <div class="case-detail-summary">${c.summary}</div>
      <div class="case-detail-grid">
        ${c.sections.map(s => `
          <div class="case-info-block">
            <div class="case-info-title"><span>${s.icon}</span>${s.title}</div>
            <div class="case-info-text">${s.text}</div>
          </div>
        `).join('')}
      </div>
    </div>`;

  document.querySelectorAll('.floating-case-card').forEach(card => {
    card.classList.toggle('active', card.dataset.case === caseId);
  });
  detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderSections() {
  const container = document.getElementById('sections');
  container.innerHTML = STAGES.map(s => `
    <section id="sec-${s.id}" class="section" style="--sec-accent:${s.gradient}">
      <div class="sec-head">
        <div class="sec-icon" style="background:${s.gradient}">${s.icon}</div>
        <div>
          <div class="sec-num">阶段 ${s.num}</div>
          <div class="sec-title">${s.title}</div>
          <div class="sec-sub">${s.subtitle}</div>
        </div>
      </div>
      <div class="steps-grid">
        ${s.steps.map((step, si) => renderStep(step, si, s)).join('')}
      </div>
      <div class="checklist-wrap">
        <div class="checklist-label">✅ 阶段验收清单</div>
        <div class="checklist-grid">
          ${s.checklist.map((item, ci) => `
            <div class="check-item" id="chk-${s.id}-${ci}" onclick="toggleCheck('${s.id}',${ci})">
              <div class="check-box"></div>
              <div class="check-label">${item}</div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="output-wrap">
        <div class="output-badge">${s.output}</div>
      </div>
    </section>
  `).join('');

  STAGES.forEach(s => {
    s.checklist.forEach((_, ci) => {
      if (localStorage.getItem(`chk-${s.id}-${ci}`) === '1') {
        document.getElementById(`chk-${s.id}-${ci}`)?.classList.add('done');
      }
    });
  });
}

function renderStep(step, index, stage) {
  const tipHtml = step.tips.length ? `
    <div class="step-tips">
      ${step.tips.map(t => `<div class="step-tip"><span class="step-tip-icon">💡</span><span>${t}</span></div>`).join('')}
    </div>` : '';
  const substepHtml = step.substeps?.length ? `
    <div class="substep-list">
      ${step.substeps.map(ss => `<div class="substep"><span class="substep-dot" style="background:${stage.color}"></span><span>${ss}</span></div>`).join('')}
    </div>` : '';
  const caseHtml = step.cases?.length ? `
    <div class="case-list">
      ${step.cases.map(c => `
        <div class="case-block" style="border-left-color:${c.color}">
          <div class="case-tag" style="background:${c.color}22;color:${c.color};border-color:${c.color}55">📌 ${c.project} · ${c.tag}</div>
          <div class="case-content">${c.content}</div>
        </div>`).join('')}
    </div>` : '';
  return `
    <div class="step-card" onclick="toggleStep(this)">
      <div class="step-header">
        <div class="step-num" style="background:${stage.color}22;color:${stage.color}">S${index + 1}</div>
        <div class="step-title">${step.title}</div>
        <div class="step-arr">▾</div>
      </div>
      <div class="step-body">
        <div class="step-desc">${step.desc}</div>
        ${tipHtml}
        ${substepHtml}
        ${caseHtml}
      </div>
    </div>`;
}

function renderDeploySection() {
  document.getElementById('deploy-content').innerHTML = `
    <div class="deploy-intro">
      <strong>这个网页本身就是用 GitHub Pages 发布的！</strong>你不需要买服务器、不需要买域名。
      只要有 GitHub 账号，5步就能让全世界访问你的知丁 PRD 模版，完全免费。<br>
      <strong>文件已经在你的电脑上了</strong>，直接按下面步骤上传就好 👇
    </div>
    <div class="deploy-steps">
      ${DEPLOY_STEPS.map(s => `
        <div class="deploy-step">
          <div class="ds-num">${s.num}</div>
          <div>
            <div class="ds-title">${s.title}</div>
            <div class="ds-desc">${s.desc}</div>
            ${s.link ? `<a class="ds-link" href="${s.link}" target="_blank">${s.linkText}</a>` : ''}
            ${s.note ? `<div class="ds-note">💡 ${s.note}</div>` : ''}
          </div>
        </div>`).join('')}
    </div>`;
}

/* ============ 4. 交互处理 ============ */

function enterMethodology() {
  document.getElementById('welcome')?.classList.add('hidden');
  document.getElementById('back-home')?.classList.add('show');
  setTimeout(() => goTo('sec-pipeline'), 80);
}

function enterCases() {
  document.getElementById('welcome')?.classList.add('hidden');
  document.getElementById('back-home')?.classList.add('show');
  setTimeout(() => goTo('sec-cases'), 80);
}

function backHome() {
  document.getElementById('welcome')?.classList.remove('hidden');
  document.getElementById('back-home')?.classList.remove('show');
  document.getElementById('sidebar')?.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupCaseDrag() {
  const arena = document.getElementById('case-arena');
  if (!arena) return;
  document.querySelectorAll('.floating-case-card').forEach(card => {
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let originX = 0;
    let originY = 0;

    card.addEventListener('pointerdown', (event) => {
      if (event.target.closest('.case-open-btn')) return;
      dragging = true;
      moved = false;
      card.classList.add('dragging');
      card.setPointerCapture(event.pointerId);
      const rect = card.getBoundingClientRect();
      const arenaRect = arena.getBoundingClientRect();
      startX = event.clientX;
      startY = event.clientY;
      originX = rect.left - arenaRect.left;
      originY = rect.top - arenaRect.top;
    });

    card.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      const nextX = originX + event.clientX - startX;
      const nextY = originY + event.clientY - startY;
      if (Math.abs(event.clientX - startX) + Math.abs(event.clientY - startY) > 8) moved = true;
      card.style.left = `${Math.max(10, Math.min(nextX, arena.clientWidth - card.offsetWidth - 10))}px`;
      card.style.top = `${Math.max(10, Math.min(nextY, arena.clientHeight - card.offsetHeight - 10))}px`;
      card.style.transform = 'none';
    });

    card.addEventListener('pointerup', () => {
      if (moved) {
        card.dataset.skipClick = '1';
        setTimeout(() => delete card.dataset.skipClick, 80);
      }
      dragging = false;
      card.classList.remove('dragging');
    });
  });
}

function toggleStep(card) {
}

function toggleCheck(stageId, idx) {
  const el = document.getElementById(`chk-${stageId}-${idx}`);
  const isDone = el.classList.toggle('done');
  localStorage.setItem(`chk-${stageId}-${idx}`, isDone ? '1' : '0');
}

function goTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (window.innerWidth < 768) {
    document.getElementById('sidebar').classList.remove('open');
  }
}

function setupScrollSpy() {
  const targets = document.querySelectorAll('section[id], .hero[id]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-item').forEach(item => {
          item.classList.toggle('active', item.dataset.target === entry.target.id);
        });
      }
    });
  }, { threshold: 0.15, rootMargin: '-80px 0px -50% 0px' });
  targets.forEach(el => observer.observe(el));
}

function setupBackTop() {
  const btn = document.getElementById('back-top');
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 500));
  btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupWelcome() {
  document.getElementById('enter-btn').onclick = enterMethodology;
  document.getElementById('case-entry-btn').onclick = enterCases;
}

/* ============ 5. 初始化 ============ */
document.addEventListener('DOMContentLoaded', () => {
  renderSidebarNav();
  renderPipeline();
  renderSections();
  renderCaseStudies();
  setupWelcome();
  setupScrollSpy();
  setupBackTop();
});
