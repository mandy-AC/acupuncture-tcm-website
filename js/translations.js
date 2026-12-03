/**
 * 太和堂针灸诊所 · Taihe Hall Acupuncture & TCM
 * ★ 集中管理中英文双语内容与诊所基础信息：修改下方 SITE_CONFIG 即可替换真实诊所地址、电话、交通指南与服务价格。
 */

window.SITE_CONFIG = {
  clinicNameZh: "太和堂针灸中医诊所",
  clinicNameEn: "Taihe Hall Acupuncture & TCM",
  phone: "(415) 555-0188",
  email: "care@taiheacupuncture.com",
  addressZh: "加州旧金山日落区欧文街 1828 号 202 室",
  addressEn: "1828 Irving Street, Suite 202, San Francisco, CA 94122",
  hoursZh: "周二至周六 09:00 – 18:30（周日、周一休诊）",
  hoursEn: "Tue – Sat: 9:00 AM – 6:30 PM (Closed Sun & Mon)",
  parkingZh: "诊所大楼后方设有免费患者专用车位，周边街道亦提供 2 小时免费限时泊车。",
  parkingEn: "Complimentary patient parking behind the building, plus 2-hour street parking along Irving St.",
  transitZh: "Muni N-Judah 轻轨（19th Ave 站步行 2 分钟）；公交 28 / 29 路直达诊所街口。",
  transitEn: "2-minute walk from Muni N-Judah (19th Ave stop); direct access via Bus 28 & 29.",
  mapsUrl: "https://maps.google.com/?q=1828+Irving+Street,+San+Francisco,+CA+94122"
};

window.TRANSLATIONS = {
  zh: {
    meta: {
      title: "太和堂针灸中医诊所 | Taihe Hall Acupuncture & TCM",
      description: "承袭传统中医经络学说，结合现代临床循证调理。提供传统体针、艾灸、火罐、中药方剂与痛症、失眠、妇科及亚健康调理。"
    },
    nav: {
      brand: "太和堂针灸",
      subtitle: "TAIHE HALL · TCM CLINIC",
      philosophy: "医道传承",
      therapies: "服务内容",
      conditions: "主治范围",
      practitioners: "坐诊医师",
      location: "地址交通",
      faq: "常见问答",
      contact: "预约联系",
      bookBtn: "预约问诊",
      langLabel: "EN"
    },
    hero: {
      seal: "太和堂印",
      verticalLine: "致中和 · 疏经络 · 调阴阳",
      eyebrow: "传统中医 · 循证针灸 · 全人调理",
      title: "以针通经络，<br />以和养身心。",
      subtitle: "承古法而不泥古。太和堂秉持《黄帝内经》整体观念与辨证论治精髓，为现代都市人群提供安静、温润、精准的针灸与中药调理方案，从根源恢复气血平衡。",
      ctaPrimary: "立即预约初诊",
      ctaSecondary: "了解特色疗法",
      badges: [
        "加州执照针灸师 · NCCAOM 认证",
        "中英双语细致问诊",
        "一次性无菌毫针 · 一医一室",
        "支持主流医疗保险核查"
      ],
      stats: [
        { num: "18+", label: "年临床针药经验" },
        { num: "6,800+", label: "累计服务人次" },
        { num: "60'", label: "充裕初诊评估与施治" }
      ],
      imageCaption: "晨光木棂 · 一盏清茶 · 静谧施针空间"
    },
    philosophy: {
      label: "医道传承 · PHILOSOPHY",
      title: "治病求本，顺应四时气血生发",
      lead: "中医认为“不通则痛，不荣则痛”。疼痛、失眠与亚健康往往是身体发出的失衡信号。我们不局限于局部止痛，而是通过脉诊、舌诊与体质辨识，为您梳理脏腑与经络的深层联系。",
      quote: "“阴阳者，天地之道也，万物之纲纪，变化之父母。”",
      quoteAuthor: "——《黄帝内经·素问》",
      pillars: [
        {
          char: "辨",
          title: "望闻问切 · 辨证论治",
          desc: "结合传统脉象舌象与现代生活方式评估，一人一方，拒绝千人一面的标准化流水线施治。"
        },
        {
          char: "通",
          title: "疏通经络 · 调畅气血",
          desc: "精准取穴配合轻柔进针手法，激发人体自愈潜能，温和舒缓神经紧绷与慢性炎症。"
        },
        {
          char: "和",
          title: "治未病 · 身心同调",
          desc: "针灸、艾灸与食疗作息指导并重，帮助您在快节奏生活中重建稳固的内在节律。"
        }
      ]
    },
    therapies: {
      label: "服务内容 · SERVICES & THERAPIES",
      title: "专业中医服务项目与古法调理",
      subtitle: "依据您的体质寒热虚实，医师将灵活搭配以下疗法，让每一次调理都安全、舒适且富有成效。",
      bookServiceBtn: "预约此项服务 →",
      items: [
        {
          tag: "核心疗法",
          duration: "50–60 分钟",
          serviceIndex: 0,
          title: "传统体针与经络调理",
          enTitle: "Traditional Acupuncture",
          desc: "选用超细一次性无菌银针/毫针，轻柔得气，有效缓解急慢性痛症、调节植物神经并改善睡眠质量。",
          points: ["轻柔无痛进针手法", "精准辨证配穴", "独立静谧调理室"]
        },
        {
          tag: "温阳祛寒",
          duration: "30–45 分钟",
          serviceIndex: 2,
          title: "陈年艾灸与温通疗法",
          enTitle: "Moxibustion Therapy",
          desc: "精选三年以上蕲艾，借纯阳之火温煦经络、散寒除湿，尤其适合手脚冰凉、宫寒痛经及脾胃虚寒体质。",
          points: ["温经散寒", "扶正固本", "无烟环保控温可选"]
        },
        {
          tag: "舒筋活络",
          duration: "30 分钟",
          serviceIndex: 1,
          title: "玻璃火罐与经络刮痧",
          enTitle: "Fire Cupping & Gua Sha",
          desc: "深层松解肩颈腰背筋膜粘连，促进局部微循环与代谢排出，快速释放运动劳损与久坐僵硬。",
          points: ["缓解肌筋膜紧张", "改善气滞血瘀", "常与针灸协同增效"]
        },
        {
          tag: "内调固本",
          duration: "按疗程定制",
          serviceIndex: 3,
          title: "一人一方 · 定制中药",
          enTitle: "Custom Herbal Formulas",
          desc: "严选道地药材与浓缩免煎颗粒，针对慢性疲劳、消化失调、皮肤及内分泌问题提供温和持久的内调支持。",
          points: ["重金属及农残检测合规", "免煎颗粒冲服便捷", "随复诊动态加减方"]
        },
        {
          tag: "深层镇痛",
          duration: "45 分钟",
          serviceIndex: 1,
          title: "现代电针与运动康复",
          enTitle: "Electro-Acupuncture",
          desc: "在传统得气基础上施加微弱可控脉冲电流，精准刺激深层肌群与神经节段，助力运动损伤及坐骨神经痛恢复。",
          points: ["加速组织修复", "舒缓神经放射痛", "频率柔和可随时调节"]
        },
        {
          tag: "养颜抗衰",
          duration: "60 分钟",
          serviceIndex: 5,
          title: "中医面部针灸与气血驻颜",
          enTitle: "Facial Rejuvenation",
          desc: "以微针激活面部胶原循环，并配合体穴调理脾胃气血，改善浮肿、暗沉、法令纹与下颌线松弛，自然焕亮肤色。",
          points: ["温和提拉紧致", "内外兼调改善气色", "零恢复期自然焕肤"]
        }
      ],
      menuTitle: "就诊服务明细与参考收费",
      menuSubtitle: "明码标价，支持医疗保险 PPO 院外报销及 HSA / FSA 支付；复诊与疗程卡享有专属优惠。",
      menuItems: [
        {
          name: "初诊四诊评估 + 首次针灸调理",
          duration: "75 分钟",
          detail: "含望闻问切、脉诊舌诊、体质辨识方案与首次施针（必要时含局部拔罐）",
          price: "$145",
          serviceIndex: 0
        },
        {
          name: "复诊常规针灸调理",
          duration: "50 分钟",
          detail: "追踪症状改善情况，动态调整穴位配伍并巩固气血运行",
          price: "$110",
          serviceIndex: 0
        },
        {
          name: "痛症精调（电针 + 火罐 / 刮痧）",
          duration: "60 分钟",
          detail: "针对急性扭伤、坐骨神经痛、顽固肩颈腰椎粘连的复合深层松解",
          price: "$130",
          serviceIndex: 1
        },
        {
          name: "独立中医草药问诊",
          duration: "30 分钟",
          detail: "专为体质调理、备孕、失眠或皮肤免疫开具一人一方（药费另计）",
          price: "$65",
          serviceIndex: 3
        },
        {
          name: "中医面部微针驻颜护理",
          duration: "60 分钟",
          detail: "面部精细穴位提拉配合体穴气血调理与玉石舒缓拨筋",
          price: "$165",
          serviceIndex: 5
        }
      ]
    },
    conditions: {
      label: "主治与调理范围 · CONDITIONS",
      title: "常见适应症与全科中医调理",
      subtitle: "点击分类查看我们日常高频接诊与调理的健康问题。若不确定是否适合针灸，欢迎预约前免费电话简询。",
      tabs: [
        { id: "all", label: "全部适应症" },
        { id: "pain", label: "痛症与骨伤" },
        { id: "stress", label: "失眠与情志" },
        { id: "women", label: "妇科与备孕" },
        { id: "internal", label: "脾胃与免疫" }
      ],
      items: [
        {
          category: "pain",
          catLabel: "痛症与骨伤",
          title: "颈肩腰腿及神经痛",
          desc: "针对长期伏案劳损、椎间盘压迫及退行性关节不适，疏通阻滞经络并松解深层痉挛。",
          list: ["颈椎病、落枕与肩周炎", "腰肌劳损与坐骨神经痛", "偏头痛与紧张性头痛", "膝关节炎、网球肘及运动损伤"]
        },
        {
          category: "stress",
          catLabel: "失眠与情志",
          title: "睡眠障碍与压力调节",
          desc: "调和心肾相交与肝气疏泄，帮助过度紧绷的交感神经回归平静状态。",
          list: ["入睡困难、多梦易醒", "焦虑紧绷、心悸与情绪波动", "长期高压引起的慢性疲劳", "脑雾、注意力难以集中"]
        },
        {
          category: "women",
          catLabel: "妇科与备孕",
          title: "女性周期调理与助孕安胎",
          desc: "顺应月经周期四期气血变化，温和平衡冲任二脉与内分泌节律。",
          list: ["痛经、经期不调与经前综合征", "备孕调理及辅助生殖（IVF）协同", "产后气血恢复与乳腺疏通", "围绝经期潮热、盗汗与心烦"]
        },
        {
          category: "internal",
          catLabel: "脾胃与免疫",
          title: "消化系统、过敏与呼吸免疫",
          desc: "健运脾胃中焦，固护卫气，改善反复发作的季节性敏感与亚健康困扰。",
          list: ["胃胀反酸、肠易激综合征（IBS）", "季节性过敏性鼻炎与鼻窦炎", "免疫力低下、易感风寒", "湿疹、荨麻疹及体质偏颇调理"]
        }
      ]
    },
    practitioners: {
      label: "名医坐诊 · PRACTITIONERS",
      title: "专业素养与医者仁心同行",
      subtitle: "我们的医师团队兼具中美正规中医院校学术背景与十余年一线临床历练，全程中英双语耐心沟通。",
      doctors: [
        {
          seal: "林",
          name: "林清远 医学博士",
          enName: "Dr. Qingyuan Lin, DACM, L.Ac.",
          role: "创始人 · 主任针灸中医师",
          bio: "毕业于北京中医药大学及加州中医药大学（ACTCM）博士项目，专注针灸与经典经方临床十八载。擅长运用“腹针与董氏奇穴”结合传统脉诊，治疗顽固性痛症、神经系统失调及复杂内科杂症。",
          credentials: ["加州执照针灸师 (L.Ac.)", "NCCAOM 全美针灸与中药认证", "针灸与中医博士 (DACM)"],
          specialties: "擅长：慢性疼痛 · 坐骨神经痛 · 失眠焦虑 · 内科杂症"
        },
        {
          seal: "苏",
          name: "苏婉宁 硕士",
          enName: "Wanning Su, MS, L.Ac.",
          role: "联合主治针灸师 · 妇科与抗衰专科",
          bio: "拥有十一年海内外中医临床经验，师从海派中医妇科名家。手法轻柔细腻，深受初次接触针灸及敏感体质患者信赖。专注于女性全周期调理、备孕助孕配合及中医面部微针美容。",
          credentials: ["加州执照针灸师 (L.Ac.)", "NCCAOM 认证中医师", "中医妇科及面部针灸进修认证"],
          specialties: "擅长：妇科调经 · 备孕及 IVF 协同 · 艾灸调寒 · 面部美容"
        }
      ]
    },
    experience: {
      label: "就诊流程与口碑 · EXPERIENCE",
      title: "从容安静的初诊体验",
      subtitle: "在太和堂，没有匆忙的叫号与冰冷的器械感。从一杯温热草本茶开始，让您安心托付健康。",
      steps: [
        {
          step: "壹 · 01",
          title: "四诊合参 · 深入倾听",
          desc: "初诊预留 60–75 分钟，医师将详细询问您的症状史、睡眠饮食与压力状况，并结合舌诊与寸口脉诊明确体质。"
        },
        {
          step: "贰 · 02",
          title: "舒缓施治 · 静心养气",
          desc: "在温暖的独立单间内，采用极细毫针轻柔施术，辅以远红外温灸或拔罐。多数患者在留针期间即可进入深层放松睡眠。"
        },
        {
          step: "叁 · 03",
          title: "复盘规划 · 日常养护",
          desc: "治疗结束后为您讲解体质要点、建议疗程节奏，并附上个性化的药膳食疗、作息与经络保健建议。"
        }
      ],
      testimonialsTitle: "患者真实反馈",
      testimonials: [
        {
          quote: "“困扰我三年的偏头痛和颈椎僵硬，在林医师连续四次针灸加火罐调理后明显缓解。诊所环境像古典茶室一样让人瞬间放松，中英文沟通也毫无障碍。”",
          author: "陈女士 · 科技公司产品经理",
          tag: "偏头痛与肩颈痛症"
        },
        {
          quote: "“以前一直怕扎针，但苏医师的手法非常轻柔，几乎没有痛感。调理了两个多月的周期与睡眠后，整个人气色和精力都稳定了许多。”",
          author: "Emily W. · 建筑设计师",
          tag: "失眠与女性周期调理"
        },
        {
          quote: "“每逢春秋花粉季鼻炎就严重到无法工作，今年提前来太和堂配合针灸和浓缩中药调理，症状减轻了大半，终于睡了整觉。”",
          author: "张先生 · 高校研究员",
          tag: "过敏性鼻炎调理"
        }
      ]
    },
    faq: {
      label: "常见问答 · FAQ",
      title: "就诊前您可能关心的问题",
      subtitle: "若仍有其他疑问，欢迎致电诊所或在右侧预约表单中留言。",
      items: [
        {
          q: "针灸会很痛吗？第一次尝试需要注意什么？",
          a: "我们使用的无菌一次性毫针直径仅约 0.16–0.22 毫米（接近头发丝粗细），进针时通常只有轻微蚊叮感或微弱的“得气”酸麻胀重感，随后便是深层的放松。建议就诊前 1–2 小时适量进食，避免空腹或过度疲劳，并穿着宽松易于挽起袖口和裤脚的衣物。"
        },
        {
          q: "一般需要做多少次才会有明显改善？",
          a: "急性扭伤、落枕或轻微失眠通常在 1–3 次治疗后即可感到明显舒缓；而持续数年的慢性痛症、内分泌或过敏体质调理，一般建议以 6–10 次为一个系统调理周期（初期每周 1–2 次），待稳定后逐步拉长间隔巩固。"
        },
        {
          q: "诊所接受医疗保险或 HSA / FSA 吗？",
          a: "我们支持多数 PPO 商业保险的院外（Out-of-Network）针灸报销，并可直接刷 HSA / FSA 健康储蓄卡支付。您可在预约时提供保险信息，前台团队会免费为您预先核查针灸福利额度。"
        },
        {
          q: "不方便煎煮传统中药怎么办？",
          a: "除传统饮片外，我们提供经严苛质检的台湾及GMP认证浓缩中药颗粒（免煎冲剂），只需温水冲调即可服用，安全便携，非常契合现代上班族的生活节奏。"
        },
        {
          q: "全英文或纯中文就诊都可以吗？",
          a: "完全可以。我们的所有坐诊医师及前台接待均精通普通话与流利英语，您可根据自己或家人的习惯自由选择沟通语言，病历与调理建议也可提供双语版本。"
        }
      ]
    },
    location: {
      label: "诊所地址与交通 · LOCATION",
      title: "闹中取静的东方疗愈空间",
      subtitle: "诊所坐落于生活便利、绿意静谧的街区，方便自驾泊车与公共交通抵达。",
      addressLabel: "详细地址",
      hoursLabel: "应诊时间",
      phoneLabel: "问诊电话",
      parkingLabel: "泊车指引",
      transitLabel: "公共交通",
      copyBtn: "复制地址",
      copiedBtn: "已复制地址 ✓",
      mapBtn: "打开 Google 地图导航",
      mapBadge: "日落区核心地段 · 交通便利",
      mapLandmarkTitle: "周边地标与抵达参考",
      landmarks: [
        "步行 2 分钟即达 Muni N-Judah 轻轨站",
        "大楼后方提供免费患者专用泊车位",
        "无障碍电梯直达 202 室，推车与长者皆便"
      ]
    },
    booking: {
      label: "在线预约 · APPOINTMENT",
      title: "预约您的专属调理时光",
      subtitle: "提交预约意向后，我们的中英双语客服将在工作时间内 2 小时内致电或邮件与您确认具体时段。",
      infoTitle: "诊所信息 · Clinic Info",
      addressLabel: "诊所地址",
      hoursLabel: "应诊时间",
      phoneLabel: "预约专线",
      emailLabel: "电子邮箱",
      insuranceNote: "温馨提示：首次就诊请提前 10 分钟到达，诊所大楼后方提供免费患者停车位，门口亦有 Muni 轻轨站点。",
      formTitle: "填写预约意向",
      fields: {
        name: "您的姓名 *",
        namePlaceholder: "例如：李明 / Alex Li",
        phone: "联系电话 *",
        phonePlaceholder: "例如：(415) 555-0199",
        email: "电子邮箱 *",
        emailPlaceholder: "name@example.com",
        service: "意向调理项目",
        services: [
          "初诊综合评估 + 传统针灸 (60–75 分钟)",
          "痛症针灸 + 拔罐 / 刮痧",
          "陈年艾灸温阳调理",
          "中药体质调理咨询",
          "女性备孕 / 妇科周期调理",
          "中医面部微针美容"
        ],
        date: "期望就诊日期",
        time: "偏好时段",
        times: ["上午 (09:00 – 12:00)", "下午 (13:00 – 16:00)", "傍晚 (16:00 – 18:30)"],
        langPref: "问诊语言偏好",
        langs: ["中文（普通话）", "English", "中英双语皆可"],
        notes: "主要不适或想咨询的问题（选填）",
        notesPlaceholder: "请简述您的症状部位、持续时间或保险核查需求...",
        submit: "提交预约申请"
      },
      success: {
        title: "预约申请已登记",
        desc: "感谢您选择太和堂。我们已收到您的预约意向，客服人员将尽快与您联系确认最终就诊时间。",
        summaryPrefix: "预约摘要：",
        resetBtn: "继续预约其他时段"
      }
    },
    footer: {
      seal: "仁心济世",
      tagline: "承岐黄之术，守太和之气。致力于为旧金山湾区社群提供严谨、温润、值得信赖的中医针灸医疗服务。",
      linksTitle: "快速导航",
      contactTitle: "联系与地址",
      disclaimer: "免责声明：本网站所载中医养生及疗法介绍仅作健康科普参考，不能替代面诊医师的专业医疗诊断。如遇急重症，请立即前往急诊机构就医。",
      copyright: "© 2026 太和堂针灸中医诊所 Taihe Hall Acupuncture & TCM. 保留所有权利。"
    }
  },

  en: {
    meta: {
      title: "Taihe Hall Acupuncture & TCM | Holistic Chinese Medicine Clinic",
      description: "Rooted in classical Chinese meridian theory and modern evidence-based care. Offering acupuncture, moxibustion, fire cupping, and custom herbal formulas."
    },
    nav: {
      brand: "Taihe Hall",
      subtitle: "太和堂 · ACUPUNCTURE & TCM",
      philosophy: "Philosophy",
      therapies: "Services",
      conditions: "Conditions",
      practitioners: "Practitioners",
      location: "Location",
      faq: "FAQ",
      contact: "Book Visit",
      bookBtn: "Book Appointment",
      langLabel: "中文"
    },
    hero: {
      seal: "太和堂印",
      verticalLine: "Restore Harmony · Unblock Qi · Nourish Vitality",
      eyebrow: "Classical TCM · Evidence-Based Acupuncture · Bilingual Care",
      title: "Restore the Flow of Qi,<br />Return to Balance.",
      subtitle: "Honoring centuries-old East Asian medical wisdom in a serene modern sanctuary. Taihe Hall integrates classical pulse diagnosis, gentle acupuncture, and bespoke herbal medicine to address root imbalances rather than masking symptoms.",
      ctaPrimary: "Book Initial Consultation",
      ctaSecondary: "Explore Therapies",
      badges: [
        "State Licensed & NCCAOM Board Certified",
        "Fluent Bilingual Care (English & Mandarin)",
        "Single-Use Sterile Needles · Private Suites",
        "PPO Insurance & HSA / FSA Verified"
      ],
      stats: [
        { num: "18+", label: "Years Clinical Practice" },
        { num: "6,800+", label: "Patient Treatments" },
        { num: "60'", label: "Unrushed Initial Care" }
      ],
      imageCaption: "Morning light, warm tea, and a tranquil sanctuary for deep healing"
    },
    philosophy: {
      label: "OUR PHILOSOPHY · 医道传承",
      title: "Treating the Root, Guided by Natural Rhythm",
      lead: "Classical Chinese medicine teaches that pain and fatigue arise where Qi and blood stagnate or fall out of harmony. Rather than isolated symptom relief, we read your pulse, tongue, and constitution to treat the interconnected whole.",
      quote: "“Yin and Yang are the way of Heaven and Earth, the framework of all things, and the origin of transformation.”",
      quoteAuthor: "— Huangdi Neijing (The Yellow Emperor's Inner Classic)",
      pillars: [
        {
          char: "辨",
          title: "Pattern Differentiation",
          desc: "Comprehensive tongue, pulse, and lifestyle assessment ensures every acupuncture point and herbal formula is tailored exclusively to your body."
        },
        {
          char: "通",
          title: "Meridian Restoration",
          desc: "Fine, gentle needling techniques clear stagnation along meridian pathways, calming the nervous system and easing chronic inflammation."
        },
        {
          char: "和",
          title: "Preventive Harmony",
          desc: "Beyond treatment sessions, we guide seasonal nutrition, sleep rhythm, and restorative habits to sustain long-term resilience."
        }
      ]
    },
    therapies: {
      label: "SERVICES & THERAPIES · 服务内容",
      title: "Time-Honored Modalities & Clinical Services",
      subtitle: "Depending on your constitution and clinical presentation, your practitioner may combine multiple modalities for gentle, lasting relief.",
      bookServiceBtn: "Book This Service →",
      items: [
        {
          tag: "Signature Care",
          duration: "50–60 Min",
          serviceIndex: 0,
          title: "Traditional Acupuncture",
          enTitle: "传统体针与经络调理",
          desc: "Ultra-fine sterile needles placed with refined, painless technique to calm overactive pain pathways, regulate stress hormones, and restore sleep.",
          points: ["Gentle needle insertion", "Individualized point prescription", "Heated private treatment suites"]
        },
        {
          tag: "Warming Qi",
          duration: "30–45 Min",
          serviceIndex: 2,
          title: "Moxibustion Therapy",
          enTitle: "陈年艾灸与温通疗法",
          desc: "Aged mugwort herb gently warms key acupoints to dispel cold, invigorate circulation, and support digestion, immunity, and menstrual comfort.",
          points: ["Boosts microcirculation", "Relieves cold-type pain", "Low-smoke options available"]
        },
        {
          tag: "Myofascial Release",
          duration: "30 Min",
          serviceIndex: 1,
          title: "Fire Cupping & Gua Sha",
          enTitle: "玻璃火罐与经络刮痧",
          desc: "Traditional glass cupping and smooth-jade Gua Sha decompress tight fascia, clear stagnant blood, and accelerate recovery from desk posture or sports strain.",
          points: ["Decompresses deep tissue", "Eases neck & back stiffness", "Pairs seamlessly with needling"]
        },
        {
          tag: "Internal Balance",
          duration: "Custom Course",
          serviceIndex: 3,
          title: "Custom Herbal Formulas",
          enTitle: "一人一方 · 定制中药",
          desc: "Lab-tested, heavy-metal-screened concentrated herbal granules crafted specifically for your pattern—no messy boiling required.",
          points: ["cGMP & third-party tested", "Easy-to-mix concentrated granules", "Adjusted at each follow-up"]
        },
        {
          tag: "Targeted Recovery",
          duration: "45 Min",
          serviceIndex: 1,
          title: "Electro-Acupuncture",
          enTitle: "现代电针与运动康复",
          desc: "Gentle, precisely calibrated micro-currents paired with needles enhance tissue repair and provide deep relief for sciatica, joint pain, and sports injuries.",
          points: ["Calms nerve irritation", "Supports muscle recovery", "Adjustable comfort intensity"]
        },
        {
          tag: "Radiant Aging",
          duration: "60 Min",
          serviceIndex: 5,
          title: "Facial Rejuvenation",
          enTitle: "中医面部针灸与气血驻颜",
          desc: "Cosmetic micro-needling stimulates natural collagen and lymphatic drainage while body points harmonize digestion and sleep for a lit-from-within glow.",
          points: ["Softens fine lines & puffiness", "Improves natural skin tone", "Zero downtime, holistic glow"]
        }
      ],
      menuTitle: "Session Menu & Transparent Fee Guide",
      menuSubtitle: "Out-of-network PPO superbills and HSA/FSA cards accepted. Multi-session wellness packages are available in-clinic.",
      menuItems: [
        {
          name: "Initial Consultation & Acupuncture",
          duration: "75 Min",
          detail: "Comprehensive pulse & tongue assessment, tailored treatment plan, and full first acupuncture session",
          price: "$145",
          serviceIndex: 0
        },
        {
          name: "Follow-Up Acupuncture Session",
          duration: "50 Min",
          detail: "Progress review and targeted meridian treatment tailored to your ongoing recovery",
          price: "$110",
          serviceIndex: 0
        },
        {
          name: "Orthopedic Recovery (Electro-Acupuncture + Cupping)",
          duration: "60 Min",
          detail: "Focused deep myofascial & nerve relief for back pain, sciatica, or sports strain",
          price: "$130",
          serviceIndex: 1
        },
        {
          name: "Herbal Medicine Consultation (Standalone)",
          duration: "30 Min",
          detail: "Custom herbal pattern diagnosis and prescription (herbal granules billed separately)",
          price: "$65",
          serviceIndex: 3
        },
        {
          name: "Facial Rejuvenation Acupuncture",
          duration: "60 Min",
          detail: "Cosmetic micro-needling combined with constitutional body points and jade Gua Sha",
          price: "$165",
          serviceIndex: 5
        }
      ]
    },
    conditions: {
      label: "CONDITIONS TREATED · 主治范围",
      title: "Focused Care Across Every Stage of Health",
      subtitle: "Filter by category to explore common conditions we treat daily. Unsure if acupuncture fits your concern? Reach out for a brief complimentary phone check-in.",
      tabs: [
        { id: "all", label: "All Conditions" },
        { id: "pain", label: "Pain & Orthopedic" },
        { id: "stress", label: "Sleep & Stress" },
        { id: "women", label: "Women & Fertility" },
        { id: "internal", label: "Digestion & Immunity" }
      ],
      items: [
        {
          category: "pain",
          catLabel: "Pain & Orthopedic",
          title: "Spine, Joint & Nerve Pain",
          desc: "Targeted relief for acute flare-ups, repetitive strain, and chronic musculoskeletal conditions.",
          list: ["Neck stiffness, frozen shoulder & tech neck", "Lower back pain & sciatica", "Migraines & tension headaches", "Knee osteoarthritis, tennis elbow & sports injuries"]
        },
        {
          category: "stress",
          catLabel: "Sleep & Stress",
          title: "Insomnia, Anxiety & Burnout",
          desc: "Down-regulates sympathetic overdrive to help mind and body settle into restorative rest.",
          list: ["Difficulty falling or staying asleep", "Generalized anxiety, palpitations & irritability", "Chronic fatigue & burnout recovery", "Brain fog & autonomic imbalance"]
        },
        {
          category: "women",
          catLabel: "Women & Fertility",
          title: "Hormonal, Cycle & Fertility Care",
          desc: "Phase-specific acupuncture and herbal support tailored to each stage of a woman's hormonal rhythm.",
          list: ["Painful periods, irregular cycles & PMS", "Natural fertility & IVF/IUI complementary support", "Postpartum replenishment & recovery", "Perimenopausal hot flashes & night sweats"]
        },
        {
          category: "internal",
          catLabel: "Digestion & Immunity",
          title: "Gut Health, Allergies & Immunity",
          desc: "Strengthens digestive vitality (Spleen Qi) and defensive energy to calm chronic reactivity.",
          list: ["Bloating, acid reflux & IBS", "Seasonal allergic rhinitis & sinus congestion", "Frequent colds & low immune resilience", "Eczema, hives & constitutional wellness"]
        }
      ]
    },
    practitioners: {
      label: "PRACTITIONERS · 坐诊医师",
      title: "Seasoned Clinicians with Warm Presence",
      subtitle: "Our practitioners combine rigorous classical training, doctoral-level clinical expertise, and unhurried bilingual communication.",
      doctors: [
        {
          seal: "林",
          name: "Dr. Qingyuan Lin, DACM, L.Ac.",
          enName: "林清远 针灸中医博士",
          role: "Founder & Lead Acupuncturist",
          bio: "Trained at Beijing University of Chinese Medicine and the American College of Traditional Chinese Medicine (ACTCM), Dr. Lin brings 18 years of clinical experience integrating classical pulse diagnosis, Master Tung points, and orthopedic acupuncture for complex pain and neurological care.",
          credentials: ["California Licensed Acupuncturist (L.Ac.)", "NCCAOM Diplomate of Oriental Medicine", "Doctor of Acupuncture & Chinese Medicine"],
          specialties: "Focus: Chronic Pain · Sciatica · Insomnia · Internal Medicine"
        },
        {
          seal: "苏",
          name: "Wanning Su, MS, L.Ac.",
          enName: "苏婉宁 执业针灸中药师",
          role: "Senior Acupuncturist · Women's Health & Facial TCM",
          bio: "With over a decade of clinical practice in Shanghai-lineage TCM gynecology and gentle Japanese/Chinese hybrid needling, Wanning is deeply appreciated by first-time and needle-sensitive patients for fertility care, hormone harmony, and holistic facial acupuncture.",
          credentials: ["California Licensed Acupuncturist (L.Ac.)", "NCCAOM Board Certified", "Advanced Training in TCM Gynecology & Cosmetic Acupuncture"],
          specialties: "Focus: Women's Health · IVF Support · Moxibustion · Facial Rejuvenation"
        }
      ]
    },
    experience: {
      label: "YOUR VISIT · 就诊体验",
      title: "What to Expect on Your First Visit",
      subtitle: "No rushed waiting rooms or sterile hurry. From your first cup of warm herbal tea, every detail is designed to quiet the senses.",
      steps: [
        {
          step: "01 · INTAKE",
          title: "Four-Pillar Diagnostic Evaluation",
          desc: "Your 60–75 minute initial visit begins with an unhurried conversation, pulse reading, and tongue observation to uncover the root pattern behind your symptoms."
        },
        {
          step: "02 · TREATMENT",
          title: "Gentle, Restorative Session",
          desc: "In a serene, heated private room, ultra-fine sterile needles and complementary cupping or moxibustion help your nervous system drop into deep stillness."
        },
        {
          step: "03 · CARE PLAN",
          title: "Tailored Roadmap & Self-Care",
          desc: "Before you leave, we review your recommended session cadence alongside practical dietary, acupressure, and lifestyle guidance you can use at home."
        }
      ],
      testimonialsTitle: "Patient Stories",
      testimonials: [
        {
          quote: "“After three years of weekly migraines and neck tension, four sessions of acupuncture and cupping with Dr. Lin brought relief I hadn't felt in years. The clinic feels like a peaceful tea sanctuary.”",
          author: "Ms. Chen · Product Manager",
          tag: "Migraines & Neck Pain"
        },
        {
          quote: "“I was nervous about needles, yet Wanning's technique is remarkably gentle—I barely felt a thing and slept deeply on the table. My cycles and sleep stabilized within two months.”",
          author: "Emily W. · Architectural Designer",
          tag: "Insomnia & Cycle Balance"
        },
        {
          quote: "“Seasonal allergies used to wreck my spring. Combining preventive acupuncture with convenient herbal granules cut my sinus symptoms dramatically so I can finally sleep through the night.”",
          author: "Mr. Zhang · Research Fellow",
          tag: "Seasonal Allergies"
        }
      ]
    },
    faq: {
      label: "FAQ · 常见问答",
      title: "Answers Before You Arrive",
      subtitle: "Have a specific question about your condition or coverage? Call us or include a note in your appointment request.",
      items: [
        {
          q: "Does acupuncture hurt? What should I do before my first appointment?",
          a: "We use single-use sterile needles as thin as a strand of hair (0.16–0.22 mm). Most patients feel little to no pinch on insertion—only a gentle dull ache or warmth known as 'De Qi', followed by deep relaxation. Please eat a light meal 1–2 hours beforehand and wear loose, comfortable clothing."
        },
        {
          q: "How many sessions will I need to notice results?",
          a: "Acute muscle strains or mild sleep disruption often improve within 1–3 visits. Long-standing pain, hormonal imbalances, or chronic allergies typically respond best to an initial series of 6–10 sessions (1–2 times weekly), gradually spacing out as your body stabilizes."
        },
        {
          q: "Do you accept health insurance or HSA / FSA cards?",
          a: "Yes. We provide superbills and assist with out-of-network PPO reimbursement, and we gladly accept HSA and FSA cards at checkout. Share your plan details when booking and our front desk will verify your acupuncture benefits in advance."
        },
        {
          q: "Do I have to brew raw Chinese herbs at home?",
          a: "Not unless you prefer traditional decoctions. Most patients choose our third-party-tested concentrated herbal granules—simply stir into warm water like tea, making daily herbal care effortless."
        },
        {
          q: "Can my visit be conducted entirely in English or Mandarin?",
          a: "Yes! Every clinician and care coordinator at Taihe Hall is fluent in both English and Mandarin Chinese. You are welcome to conduct your consultation and receive take-home notes in either language."
        }
      ]
    },
    location: {
      label: "LOCATION & DIRECTIONS · 诊所地址",
      title: "A Calm Sanctuary, Easy to Reach",
      subtitle: "Conveniently situated in the heart of Inner Sunset with dedicated patient parking and direct transit access.",
      addressLabel: "Clinic Address",
      hoursLabel: "Hours",
      phoneLabel: "Phone",
      parkingLabel: "Parking",
      transitLabel: "Public Transit",
      copyBtn: "Copy Address",
      copiedBtn: "Address Copied ✓",
      mapBtn: "Open in Google Maps",
      mapBadge: "Inner Sunset · Easy Access",
      mapLandmarkTitle: "Arrival & Accessibility Highlights",
      landmarks: [
        "2-minute walk from Muni N-Judah (19th Ave stop)",
        "Complimentary rear-lot patient parking available",
        "Elevator access directly to Suite 202"
      ]
    },
    booking: {
      label: "APPOINTMENT · 在线预约",
      title: "Reserve Your Healing Session",
      subtitle: "Submit your preferred day and concern below. Our bilingual care team will confirm your exact appointment slot within 2 business hours.",
      infoTitle: "Clinic Details · 诊所信息",
      addressLabel: "Location",
      hoursLabel: "Clinic Hours",
      phoneLabel: "Phone",
      emailLabel: "Email",
      insuranceNote: "Arrival Note: Please arrive 10 minutes early for your initial visit. Complimentary patient parking is available behind the building, steps from the Muni stop.",
      formTitle: "Request an Appointment",
      fields: {
        name: "Full Name *",
        namePlaceholder: "e.g., Alex Li / 李明",
        phone: "Phone Number *",
        phonePlaceholder: "e.g., (415) 555-0199",
        email: "Email Address *",
        emailPlaceholder: "name@example.com",
        service: "Preferred Service",
        services: [
          "Initial Consultation + Acupuncture (60–75 Min)",
          "Pain Relief Acupuncture + Cupping / Gua Sha",
          "Moxibustion Warming Therapy",
          "Herbal Medicine Consultation",
          "Women's Health & Fertility Support",
          "Facial Rejuvenation Acupuncture"
        ],
        date: "Preferred Date",
        time: "Preferred Time",
        times: ["Morning (9:00 AM – 12:00 PM)", "Afternoon (1:00 PM – 4:00 PM)", "Late Afternoon (4:00 PM – 6:30 PM)"],
        langPref: "Consultation Language",
        langs: ["English", "Mandarin Chinese (中文)", "Either / Bilingual"],
        notes: "Primary Symptoms or Questions (Optional)",
        notesPlaceholder: "Briefly share your main concern, duration, or insurance verification request...",
        submit: "Submit Appointment Request"
      },
      success: {
        title: "Appointment Request Received",
        desc: "Thank you for choosing Taihe Hall. Our bilingual team has logged your request and will contact you shortly to finalize your visit.",
        summaryPrefix: "Request Summary:",
        resetBtn: "Submit Another Request"
      }
    },
    footer: {
      seal: "仁心济世",
      tagline: "Rooted in classical Chinese medicine, dedicated to providing serene, thoughtful, and trustworthy holistic care to the Bay Area community.",
      linksTitle: "Explore",
      contactTitle: "Visit & Contact",
      disclaimer: "Medical Disclaimer: Information on this website is for educational purposes and does not replace an in-person clinical evaluation. For medical emergencies, please call 911 or visit your nearest emergency room.",
      copyright: "© 2026 Taihe Hall Acupuncture & TCM. All rights reserved."
    }
  }
};
