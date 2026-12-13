(function (root) {
  "use strict";

  const GROUPS = [
    {
      id: "melancholy",
      label: "忧郁",
      aliases: ["忧郁", "忧伤", "忧愁", "悲伤", "悲愁", "伤感", "惆怅", "寂寞", "孤独", "失落", "压抑", "苦闷", "哀怨", "凄凉", "难过", "伤心", "愁", "melancholy", "sad", "sadness"]
    },
    {
      id: "blue",
      label: "蓝色",
      aliases: ["蓝色", "蓝", "碧蓝", "湛蓝", "青蓝", "青色", "青", "碧", "海", "海洋", "天空", "冷色", "澄澈", "blue", "ocean", "sky"]
    },
    {
      id: "sky",
      label: "天空",
      aliases: ["天空", "碧空", "晴空", "天穹", "青天", "天光", "sky"]
    },
    {
      id: "eye",
      label: "眼睛",
      aliases: ["眼睛", "眼", "眼眸", "眸", "瞳", "目光", "眼神", "相看", "凝望", "凝噎", "泪眼", "eye", "eyes", "gaze"]
    },
    {
      id: "bamboo",
      label: "竹子",
      aliases: ["竹子", "竹", "竹林", "幽篁", "修竹", "竹枝", "竹杖", "青竹", "bamboo"]
    },
    {
      id: "moon",
      label: "月亮",
      aliases: ["月", "月光", "月亮", "明月", "残月", "月色", "新月", "冷月", "月明", "婵娟", "moon", "moonlight"]
    },
    {
      id: "rain",
      label: "雨",
      aliases: ["雨", "细雨", "春雨", "夜雨", "秋雨", "梅雨", "骤雨", "烟雨", "风雨", "小雨", "rain", "rainy"]
    },
    {
      id: "snow",
      label: "雪",
      aliases: ["雪", "白雪", "积雪", "寒雪", "小雪", "大雪", "霜雪", "snow", "snowy"]
    },
    {
      id: "wind",
      label: "风",
      aliases: ["风", "春风", "秋风", "西风", "东风", "微风", "狂风", "冷风", "wind", "breeze"]
    },
    {
      id: "spring",
      label: "春天",
      aliases: ["春天", "春日", "春", "暮春", "早春", "spring", "springtime"]
    },
    {
      id: "summer",
      label: "夏天",
      aliases: ["夏天", "夏日", "夏", "盛夏", "初夏", "六月", "summer"]
    },
    {
      id: "autumn",
      label: "秋天",
      aliases: ["秋天", "秋日", "秋", "深秋", "清秋", "晚秋", "autumn", "fall"]
    },
    {
      id: "winter",
      label: "冬天",
      aliases: ["冬天", "冬日", "冬", "寒冬", "winter", "cold"]
    },
    {
      id: "lonely",
      label: "孤独",
      aliases: ["孤独", "孤单", "寂寞", "寂寥", "孑然", "独自", "一人", "孤身", "孤舟", "lonely", "alone", "solitude"]
    },
    {
      id: "love",
      label: "爱情",
      aliases: ["爱情", "爱", "爱人", "喜欢", "心动", "恋人", "恋爱", "心上人", "情人", "淑女", "君子好逑", "新娘", "love", "romance"]
    },
    {
      id: "longing",
      label: "思念",
      aliases: ["思念", "想念", "相思", "惦记", "怀念", "思乡", "故园情", "longing", "miss"]
    },
    {
      id: "joy",
      label: "快乐",
      aliases: ["快乐", "开心", "喜悦", "欢愉", "欣喜", "轻快", "舒畅", "欢畅", "快乐", "happy", "joy", "joyful"]
    },
    {
      id: "calm",
      label: "平静",
      aliases: ["平静", "安静", "宁静", "平和", "静谧", "淡然", "从容", "闲适", "清净", "calm", "peace", "quiet"]
    },
    {
      id: "hope",
      label: "希望",
      aliases: ["希望", "盼望", "期待", "新生", "明天", "未来", "阳光", "hope", "hopeful"]
    },
    {
      id: "courage",
      label: "勇气",
      aliases: ["勇气", "勇敢", "坚强", "坚定", "不屈", "毅力", "坚持", "courage", "brave", "strong"]
    },
    {
      id: "night",
      label: "夜色",
      aliases: ["夜", "夜晚", "夜色", "深夜", "夜半", "黑夜", "夜里", "暮夜", "night", "nighttime"]
    },
    {
      id: "dawn",
      label: "清晨",
      aliases: ["清晨", "早晨", "黎明", "拂晓", "破晓", "朝", "晓", "morning", "dawn"]
    },
    {
      id: "dusk",
      label: "黄昏",
      aliases: ["黄昏", "傍晚", "日暮", "暮色", "夕阳", "落日", "残阳", "斜阳", "dusk", "sunset", "twilight"]
    },
    {
      id: "sea",
      label: "海",
      aliases: ["海", "海洋", "海边", "大海", "沧海", "海面", "sea", "ocean"]
    },
    {
      id: "mountain",
      label: "山",
      aliases: ["山", "群山", "青山", "空山", "深山", "山峦", "mountain", "hills"]
    },
    {
      id: "river",
      label: "河流",
      aliases: ["江", "河", "江流", "河流", "江水", "河水", "长江", "溪", "水", "river", "stream"]
    },
    {
      id: "flower",
      label: "花",
      aliases: ["花", "野花", "花朵", "花开", "落花", "桃花", "杏花", "菊花", "梅花", "荷花", "莲花", "桂花", "芙蓉", "flower", "blossom"]
    },
    {
      id: "forest",
      label: "森林",
      aliases: ["森林", "树林", "山林", "深林", "林中", "林间", "树", "树木", "松林", "forest", "woods", "trees"]
    },
    {
      id: "bird",
      label: "飞鸟",
      aliases: ["鸟", "飞鸟", "孤鸟", "白鹭", "黄鹂", "燕子", "大雁", "雁", "乌鸦", "鸟鸣", "bird", "birds"]
    },
    {
      id: "travel",
      label: "旅途",
      aliases: ["旅途", "旅行", "远行", "路上", "天涯", "客舟", "客船", "古道", "行程", "travel", "journey"]
    },
    {
      id: "home",
      label: "故乡",
      aliases: ["故乡", "家乡", "故园", "故国", "归乡", "思乡", "home", "hometown"]
    },
    {
      id: "friend",
      label: "朋友",
      aliases: ["朋友", "故人", "友人", "知己", "友情", "友", "friend", "friendship"]
    },
    {
      id: "farewell",
      label: "告别",
      aliases: ["告别", "离别", "送别", "分别", "离开", "珍重", "farewell", "goodbye", "parting"]
    },
    {
      id: "war",
      label: "战争",
      aliases: ["战争", "征战", "沙场", "烽火", "战事", "军旅", "war", "battle"]
    },
    {
      id: "history",
      label: "历史",
      aliases: ["历史", "古今", "千年", "往事", "兴亡", "古来", "英雄", "history", "past"]
    },
    {
      id: "freedom",
      label: "自由",
      aliases: ["自由", "逍遥", "无拘", "随风", "随心", "free", "freedom"]
    },
    {
      id: "time",
      label: "时间",
      aliases: ["时间", "岁月", "时光", "流年", "光阴", "永恒", "衰老", "变老", "time", "eternity"]
    },
    {
      id: "life",
      label: "人生",
      aliases: ["人生", "生命", "生活", "命运", "世界", "生死", "成长", "life", "world"]
    },
    {
      id: "warmth",
      label: "温暖",
      aliases: ["温暖", "温柔", "暖和", "暖", "炉火", "warm", "warmth", "gentle"]
    },
    {
      id: "beauty",
      label: "美丽",
      aliases: ["美丽", "漂亮", "美", "美景", "美颜", "beauty", "beautiful"]
    },
    {
      id: "red",
      label: "红色",
      aliases: ["红色", "红", "赤", "red"]
    },
    {
      id: "yellow",
      label: "黄色",
      aliases: ["黄色", "黄", "gold", "yellow"]
    },
    {
      id: "green",
      label: "绿色",
      aliases: ["绿色", "绿", "青", "翠", "碧", "green"]
    },
    {
      id: "white",
      label: "白色",
      aliases: ["白色", "白", "雪白", "银白", "white", "silver"]
    },
    {
      id: "star",
      label: "星星",
      aliases: ["星", "星星", "星辰", "星光", "星辉", "群星", "银河", "star", "stars", "galaxy"]
    },
    {
      id: "wine",
      label: "酒",
      aliases: ["酒", "饮酒", "把酒", "浊酒", "美酒", "酒家", "wine", "drink"]
    },
    {
      id: "music",
      label: "声音",
      aliases: ["声音", "歌声", "琴声", "笛声", "钟声", "音乐", "长啸", "music", "sound", "song"]
    },
    {
      id: "bronze",
      label: "铜器",
      aliases: ["铜器", "青铜器", "青铜", "铜", "黄铜", "赤铜", "铜色", "古铜色", "铜锈", "铜绿", "绿锈", "铜镜", "铜剑", "铜鼎", "鼎彝", "钟鼎", "铜钟", "铜壶", "铜盘", "铜灯", "铜爵", "铜炉", "金属光泽", "锈蚀", "斑驳", "亚洲铜", "bronze", "copper", "patina"]
    },
    {
      id: "ceramic",
      label: "陶瓷",
      aliases: ["陶瓷", "瓷器", "陶器", "青瓷", "白瓷", "瓷", "陶", "釉", "窑", "瓷瓶", "陶罐", "ceramic", "porcelain"]
    },
    {
      id: "jade",
      label: "玉石",
      aliases: ["玉石", "玉器", "玉", "翡翠", "碧玉", "白玉", "琼", "瑶", "玉佩", "玉簪", "jade"]
    },
    {
      id: "silk",
      label: "丝绸",
      aliases: ["丝绸", "丝织物", "罗绮", "锦缎", "丝", "绸", "锦", "罗", "纱", "绢", "绫", "刺绣", "silk", "brocade"]
    },
    {
      id: "metal",
      label: "金属",
      aliases: ["金属", "铁器", "钢铁", "铁", "银器", "锡器", "金银", "刀剑", "锻造", "熔炉", "metal", "iron", "steel"]
    },
    {
      id: "texture",
      label: "质感",
      aliases: ["质感", "纹理", "肌理", "光泽", "色泽", "斑驳", "锈迹", "裂痕", "粗糙", "光滑", "texture", "patina"]
    },
    {
      id: "relic",
      label: "古物",
      aliases: ["古物", "文物", "古董", "遗迹", "遗址", "碑刻", "废墟", "旧物", "古器", "青铜时代", "relic", "antiquity"]
    },
    {
      id: "vessel",
      label: "器物",
      aliases: ["器物", "器皿", "杯", "盏", "壶", "鼎", "镜", "剑", "钟", "钵", "缸", "炉", "碗", "盘", "vessel", "utensil"]
    },
    {
      id: "city",
      label: "城市",
      aliases: ["城市", "都市", "街区", "街道", "霓虹", "地铁", "广场", "车站", "码头", "高楼", "路灯", "city", "urban"]
    },
    {
      id: "architecture",
      label: "建筑",
      aliases: ["建筑", "屋檐", "庭院", "城墙", "窗棂", "屋脊", "门廊", "石阶", "楼台", "宫殿", "庙宇", "architecture"]
    },
    {
      id: "industry",
      label: "工业",
      aliases: ["工业", "工厂", "机器", "铁路", "烟囱", "齿轮", "汽笛", "车间", "机械", "industry", "machine"]
    },
    {
      id: "paper",
      label: "纸页",
      aliases: ["纸页", "书页", "稿纸", "手稿", "墨迹", "页码", "翻阅", "合上", "翻开", "书本", "paper", "page"]
    },
    {
      id: "painting",
      label: "绘画",
      aliases: ["绘画", "丹青", "水墨", "颜料", "画卷", "笔触", "素描", "画布", "颜色", "色彩", "painting", "color"]
    },
    {
      id: "tea",
      label: "茶",
      aliases: ["茶", "茶汤", "茶香", "煮茶", "饮茶", "清茗", "茶盏", "tea"]
    },
    {
      id: "fragrance",
      label: "香气",
      aliases: ["香气", "芬芳", "清香", "暗香", "幽香", "香味", "馨香", "fragrance", "scent"]
    },
    {
      id: "insect",
      label: "昆虫",
      aliases: ["蝴蝶", "蜻蜓", "萤火虫", "蝉", "蟋蟀", "蜜蜂", "蛾", "昆虫", "insect", "butterfly"]
    },
    {
      id: "cosmos",
      label: "宇宙",
      aliases: ["宇宙", "太空", "星球", "天体", "星河", "星际", "银河", "cosmos", "universe"]
    },
    {
      id: "childhood",
      label: "童年",
      aliases: ["童年", "儿时", "小时候", "儿童", "校园", "课桌", "操场", "少年时代", "childhood"]
    },
    {
      id: "family",
      label: "亲情",
      aliases: ["亲情", "母亲", "父亲", "妈妈", "爸爸", "祖母", "祖父", "外婆", "外公", "家人", "家庭", "family"]
    },
    {
      id: "shijing",
      label: "诗经",
      aliases: ["诗经", "诗三百", "风雅颂", "国风", "四言诗", "shijing"]
    },
    {
      id: "yuefu",
      label: "乐府",
      aliases: ["乐府", "乐府诗", "歌行", "古乐府", "yuefu"]
    },
    {
      id: "ci-form",
      label: "词",
      aliases: ["宋词", "词牌", "词作", "小令", "中调", "长调", "词", "ci"]
    },
    {
      id: "short-poem",
      label: "短诗",
      aliases: ["短诗", "小诗", "短篇", "篇幅短", "寥寥数行", "短制", "short poem"]
    },
    {
      id: "long-poem",
      label: "长诗",
      aliases: ["长诗", "长篇", "长制", "长歌", "篇幅长", "long poem"]
    },
    {
      id: "quatrain",
      label: "绝句",
      aliases: ["绝句", "五绝", "七绝", "五言绝句", "七言绝句", "quatrain"]
    },
    {
      id: "regulated",
      label: "律诗",
      aliases: ["律诗", "五律", "七律", "五言律诗", "七言律诗", "近体诗", "regulated-verse"]
    },
    {
      id: "four-character",
      label: "四言诗",
      aliases: ["四言", "四言诗", "four-character"]
    },
    {
      id: "five-character",
      label: "五言",
      aliases: ["五言", "五言诗", "五言古诗", "五言绝句", "五言律诗", "five-character"]
    },
    {
      id: "seven-character",
      label: "七言",
      aliases: ["七言", "七言诗", "七言古诗", "七言绝句", "七言律诗", "seven-character"]
    },
    {
      id: "gu-ti",
      label: "古体诗",
      aliases: ["古体", "古体诗", "古风", "古诗", "歌行", "gutishi"]
    },
    {
      id: "pre-qin",
      label: "先秦",
      aliases: ["先秦", "春秋", "战国", "pre-qin"]
    },
    {
      id: "tang",
      label: "唐诗",
      aliases: ["唐诗", "唐代", "唐朝", "唐", "tang"]
    },
    {
      id: "song",
      label: "宋代",
      aliases: ["宋代", "宋朝", "宋诗", "宋", "song-dynasty"]
    },
    {
      id: "five-dynasties",
      label: "五代",
      aliases: ["五代", "南唐", "花间集", "five-dynasties"]
    },
    {
      id: "yuan",
      label: "元代",
      aliases: ["元代", "元朝", "元曲", "元", "yuan-dynasty"]
    },
    {
      id: "ming",
      label: "明代",
      aliases: ["明代", "明朝", "明", "ming-dynasty"]
    },
    {
      id: "qing",
      label: "清代",
      aliases: ["清代", "清朝", "清", "纳兰词", "纳兰性德", "qing-dynasty"]
    },
    {
      id: "ancient",
      label: "古诗词",
      aliases: ["古诗词", "古诗", "古典", "古代", "诗词", "ancient", "classical"]
    },
    {
      id: "modern",
      label: "现代诗",
      aliases: ["现代诗", "当代诗", "中国当代诗", "当代", "现代", "新诗", "自由诗", "白话诗", "modern", "contemporary"]
    },
    {
      id: "foreign",
      label: "外国诗",
      aliases: ["外国诗", "外国", "国外", "外文", "foreign", "world"]
    }
  ];

  const TAXONOMY_IDS = new Set([
    "shijing",
    "yuefu",
    "ci-form",
    "short-poem",
    "long-poem",
    "quatrain",
    "regulated",
    "four-character",
    "five-character",
    "seven-character",
    "gu-ti",
    "pre-qin",
    "tang",
    "song",
    "five-dynasties",
    "yuan",
    "ming",
    "qing",
    "ancient",
    "modern",
    "foreign"
  ]);

  const GROUP_BY_ALIAS = new Map();
  const GROUP_BY_LABEL = new Map();
  const PHRASES = [];
  const FIELD_CACHE = new WeakMap();
  const META_CACHE = new WeakMap();
  let CORPORA_INDEX = null;
  const PREFERRED_ALIAS_GROUPS = {
    "忧郁": "melancholy",
    "孤独": "lonely",
    "寂寞": "lonely",
    "海": "sea",
    "海洋": "sea",
    "天空": "sky",
    "青": "green",
    "绿色": "green",
    "红色": "red",
    "黄色": "yellow",
    "白色": "white",
    "宋词": "ci-form",
    "律诗": "regulated",
    "绝句": "quatrain",
    "古诗": "gu-ti",
    "铜器": "bronze",
    "铜色": "bronze",
    "铜锈": "bronze",
    "铜绿": "bronze",
    "青铜": "bronze"
  };

  GROUPS.forEach((group) => {
    group.aliases.forEach((alias) => {
      const normalized = normalize(alias);
      if (
        PREFERRED_ALIAS_GROUPS[normalized] &&
        PREFERRED_ALIAS_GROUPS[normalized] !== group.id
      ) {
        return;
      }
      if (!GROUP_BY_ALIAS.has(normalized)) {
        GROUP_BY_ALIAS.set(normalized, group);
      }
      PHRASES.push({ phrase: normalized, group });
    });
    GROUP_BY_LABEL.set(normalize(group.label), group);
  });

  PHRASES.sort((a, b) => b.phrase.length - a.phrase.length);

  const NOISE_WORDS = [
    "我想找一首", "我想要一首", "帮我找一首", "给我找一首", "来一首",
    "关于", "有关", "一首",
    "可以", "推荐", "请", "找", "搜索", "感觉", "觉得", "有点", "一些",
    "一个", "一种", "那种", "这种", "的", "和", "与", "或", "是", "很"
  ];

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/\s+/g, "")
      .trim();
  }

  function cleanToken(token) {
    let result = normalize(token);
    NOISE_WORDS.forEach((word) => {
      result = result.replaceAll(word, "");
    });
    return result.trim();
  }

  function parseConcepts(input) {
    const segments = String(input || "")
      .replace(/[，,、；;。！!？?：:／/|()[\]{}【】《》]/g, " ")
      .split(/\s+/)
      .map(cleanToken)
      .filter(Boolean);

    const concepts = [];

    function addConcept(group, directTerm) {
      const existing = concepts.find((concept) => concept.id === group.id);
      if (existing) {
        if (!existing.directTerms.includes(directTerm)) {
          existing.directTerms.push(directTerm);
        }
        return;
      }
      concepts.push({
        id: group.id,
        label: group.label,
        aliases: group.aliases,
        directTerms: [directTerm]
      });
    }

    segments.forEach((segment) => {
      const exactGroup = GROUP_BY_ALIAS.get(segment);
      if (exactGroup) {
        addConcept(exactGroup, segment);
        return;
      }

      const foundGroups = [];
      PHRASES.forEach(({ phrase, group }) => {
        if (
          phrase.length >= 2 &&
          segment.includes(phrase) &&
          !foundGroups.some((candidate) => candidate.id === group.id)
        ) {
          foundGroups.push({ id: group.id, label: group.label, aliases: group.aliases });
        }
      });

      if (foundGroups.length) {
        foundGroups.forEach((group) => {
          addConcept(group, segment);
        });
      } else {
        const singleCharacterGroups = [];
        PHRASES.forEach(({ phrase, group }) => {
          if (
            phrase.length === 1 &&
            segment.includes(phrase) &&
            !singleCharacterGroups.some((candidate) => candidate.id === group.id)
          ) {
            singleCharacterGroups.push({
              id: group.id,
              label: group.label,
              aliases: group.aliases
            });
          }
        });

        if (singleCharacterGroups.length) {
          singleCharacterGroups.forEach((group) => {
            addConcept(group, segment);
          });
        } else if (segment.length <= 12) {
          addConcept({
            id: "custom:" + segment,
            label: segment,
            aliases: [segment]
          }, segment);
        }
      }
    });

    return concepts.slice(0, 8);
  }

  function searchableFields(poem) {
    if (FIELD_CACHE.has(poem)) return FIELD_CACHE.get(poem);

    const fields = {
      ...metaFields(poem),
      meta: normalize(
        [
          poem.era,
          poem.category,
          poem.kind,
          poem.source,
          poem.country,
          poem.translator
        ]
          .filter(Boolean)
          .join(" ")
      ),
      tags: poem.tags.map(normalize),
      body: normalize(poem.body.join(" "))
    };
    FIELD_CACHE.set(poem, fields);
    return fields;
  }

  function metaFields(poem) {
    if (META_CACHE.has(poem)) return META_CACHE.get(poem);
    const fields = {
      title: normalize(poem.title),
      author: normalize(poem.author),
      category: normalize(poem.category),
      era: normalize(poem.era),
      kind: normalize(poem.kind),
      source: normalize(poem.source),
      charCount: (poem.body.join("").match(/[\u3400-\u9fff]/g) || []).length
    };
    META_CACHE.set(poem, fields);
    return fields;
  }

  function prepareIndex(poems) {
    const byGroup = new Map();
    const byAuthor = new Map();

    poems.forEach((poem, index) => {
      const groups = Array.isArray(poem.matchGroups)
        ? poem.matchGroups
        : poem.tags
            .map((tag) => GROUP_BY_LABEL.get(normalize(tag))?.id)
            .filter(Boolean);
      new Set(groups).forEach((groupId) => {
        if (!byGroup.has(groupId)) byGroup.set(groupId, []);
        byGroup.get(groupId).push(index);
      });

      const author = normalize(poem.author);
      if (author) {
        if (!byAuthor.has(author)) byAuthor.set(author, []);
        byAuthor.get(author).push(index);
      }
    });

    CORPORA_INDEX = { poems, byGroup, byAuthor };
    return CORPORA_INDEX;
  }

  function matchesTaxonomy(concept, fields) {
    const terms = (concept.directTerms || [concept.label]).map(normalize);
    const asksForSongCi = terms.some((term) => term === "宋词");

    switch (concept.id) {
      case "shijing":
        return fields.source.includes("诗经");
      case "yuefu":
        return fields.kind.includes("乐府") || fields.source.includes("乐府");
      case "ci-form":
        return asksForSongCi
          ? fields.source.includes("宋词") || (fields.era === "宋" && fields.kind.includes("词"))
          : fields.kind.includes("词") || fields.source.includes("词");
      case "short-poem":
        return fields.charCount > 0 && fields.charCount <= 72;
      case "long-poem":
        return fields.charCount >= 220;
      case "quatrain": {
        if (terms.some((term) => term.includes("五言"))) {
          return fields.kind.includes("五言绝句");
        }
        if (terms.some((term) => term.includes("七言"))) {
          return fields.kind.includes("七言绝句");
        }
        return fields.kind.includes("绝句");
      }
      case "regulated": {
        if (terms.some((term) => term.includes("五言"))) {
          return fields.kind.includes("五言律诗");
        }
        if (terms.some((term) => term.includes("七言"))) {
          return fields.kind.includes("七言律诗");
        }
        return fields.kind.includes("律诗") || fields.kind.includes("近体");
      }
      case "four-character":
        return fields.kind.includes("四言");
      case "five-character":
        return fields.kind.includes("五言");
      case "seven-character":
        return fields.kind.includes("七言");
      case "gu-ti":
        return /古诗|古体|歌行|乐府|赋/.test(fields.kind);
      case "pre-qin":
        return fields.era === "先秦";
      case "tang":
        return fields.era === "唐" || fields.source.includes("唐诗");
      case "song":
        return fields.era === "宋" || fields.source.includes("宋");
      case "five-dynasties":
        return fields.era === "五代";
      case "yuan":
        return fields.era === "元";
      case "ming":
        return fields.era === "明";
      case "qing":
        return fields.era === "清";
      case "ancient":
        return fields.category.includes("古典");
      case "modern":
        return fields.category.includes("现代");
      case "foreign":
        return fields.category.includes("外国");
      default:
        return true;
    }
  }

  function scorePoem(poem, concepts, fields) {
    let matchedCount = 0;
    let directMatchedCount = 0;
    let semanticScore = 0;
    const matchedLabels = [];

    concepts.forEach((concept) => {
      if (TAXONOMY_IDS.has(concept.id)) {
        if (matchesTaxonomy(concept, fields)) {
          matchedCount += 1;
          directMatchedCount += 1;
          semanticScore += 100;
          matchedLabels.push(concept.label);
        }
        return;
      }

      let best = 0;
      let directBest = 0;
      const directTerms = (concept.directTerms || [concept.label]).map(normalize);

      directTerms.forEach((term) => {
        if (!term) return;
        if (fields.title.includes(term)) directBest = Math.max(directBest, 100);
        if (fields.body.includes(term)) directBest = Math.max(directBest, 56);
        if (fields.author.includes(term)) directBest = Math.max(directBest, 66);
        if (
          fields.source.includes(term) ||
          fields.kind.includes(term) ||
          fields.era === term ||
          fields.category.includes(term)
        ) {
          directBest = Math.max(directBest, 74);
        }
      });

      concept.aliases.forEach((rawAlias) => {
        const alias = normalize(rawAlias);
        if (!alias) return;
        const isDirect = directTerms.includes(alias);
        const titleWeight = isDirect ? 100 : 72;
        const tagWeight = isDirect ? 78 : 44;
        const tagPartialWeight = isDirect ? 62 : 36;
        const bodyWeight = isDirect ? 56 : 26;
        const taxonomyWeight = isDirect ? 74 : 46;
        const authorWeight = isDirect ? 66 : 38;

        if (fields.title.includes(alias)) {
          best = Math.max(best, titleWeight);
        }
        if (fields.tags.some((tag) => tag === alias)) {
          best = Math.max(best, tagWeight);
        }
        else if (alias.length >= 2 && fields.tags.some((tag) => tag.includes(alias))) {
          best = Math.max(best, tagPartialWeight);
        }
        if (fields.body.includes(alias)) {
          best = Math.max(best, bodyWeight);
        }
        if (
          fields.source.includes(alias) ||
          fields.kind.includes(alias) ||
          fields.era === alias ||
          fields.category.includes(alias)
        ) {
          best = Math.max(best, taxonomyWeight);
        }
        if (fields.author.includes(alias) || fields.meta.includes(alias)) {
          best = Math.max(best, authorWeight);
        }
      });

      if (best > 0) {
        matchedCount += 1;
        if (directBest > 0) directMatchedCount += 1;
        semanticScore += best;
        matchedLabels.push(concept.label);

        if (concept.aliases.some((alias) => fields.tags.includes(normalize(alias)))) {
          semanticScore += 3;
        }
      }
    });

    const coverage = concepts.length ? matchedCount / concepts.length : 0;
    const coverageBoost = matchedCount * 10000 + Math.round(coverage * 1000);
    const featuredBoost = poem.featured && matchedCount > 0 ? 40 : 0;
    return {
      score: coverageBoost + semanticScore + featuredBoost,
      matchedCount,
      directMatchedCount,
      coverage,
      matchedLabels
    };
  }

  function stableTieBreak(poem, query) {
    const source = query + "|" + poem.id;
    let hash = 2166136261;
    for (let index = 0; index < source.length; index += 1) {
      hash ^= source.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function rankPoems(poems, input) {
    const concepts = parseConcepts(input);
    const query = cleanToken(input);
    const taxonomyConcepts = concepts.filter((concept) =>
      TAXONOMY_IDS.has(concept.id)
    );
    const index = CORPORA_INDEX && CORPORA_INDEX.poems === poems
      ? CORPORA_INDEX
      : null;
    const taxonomyAllowed = new Set();

    poems.forEach((poem, poemIndex) => {
      const fields = metaFields(poem);
      if (taxonomyConcepts.every((concept) => matchesTaxonomy(concept, fields))) {
        taxonomyAllowed.add(poemIndex);
      }
    });

    const candidateIndexes = new Set();
    const conceptIndexSets = [];
    let needsFullScan = !index;
    const contentConcepts = concepts.filter(
      (concept) => !TAXONOMY_IDS.has(concept.id)
    );

    contentConcepts
      .forEach((concept) => {
        const groupIndexes = index?.byGroup.get(concept.id);
        if (groupIndexes && groupIndexes.length) {
          conceptIndexSets.push(new Set(groupIndexes));
          groupIndexes.forEach((poemIndex) => candidateIndexes.add(poemIndex));
          return;
        }

        const directTerm = normalize(concept.directTerms?.[0] || "");
        const authorIndexes = index?.byAuthor.get(directTerm);
        if (authorIndexes && authorIndexes.length) {
          conceptIndexSets.push(new Set(authorIndexes));
          authorIndexes.forEach((poemIndex) => candidateIndexes.add(poemIndex));
          return;
        }
        needsFullScan = true;
      });

    let searchableIndexes;
    if (needsFullScan) {
      searchableIndexes = Array.from(
        { length: poems.length },
        (_, poemIndex) => poemIndex
      );
    } else if (candidateIndexes.size) {
      searchableIndexes = [...candidateIndexes];
      if (contentConcepts.length > 1 && conceptIndexSets.length === contentConcepts.length) {
        const matchCounts = new Map();
        conceptIndexSets.forEach((indexSet) => {
          indexSet.forEach((poemIndex) => {
            matchCounts.set(poemIndex, (matchCounts.get(poemIndex) || 0) + 1);
          });
        });
        searchableIndexes = [...matchCounts.entries()]
          .sort((a, b) => b[1] - a[1])
          .slice(0, 180)
          .map(([poemIndex]) => poemIndex);
      }
    } else {
      searchableIndexes = Array.from(
        { length: poems.length },
        (_, poemIndex) => poemIndex
      );
    }

    const scopedIndexes = taxonomyConcepts.length
      ? searchableIndexes.filter((poemIndex) => taxonomyAllowed.has(poemIndex))
      : searchableIndexes;

    const ranked = scopedIndexes.map((poemIndex) => {
      const poem = poems[poemIndex];
      if (!contentConcepts.length) {
        return {
          poem,
          score: concepts.length * 10000 + (poem.featured ? 1000 : 0),
          matchedCount: concepts.length,
          directMatchedCount: concepts.length,
          coverage: 1,
          matchedLabels: concepts.map((concept) => concept.label),
          tieBreak: stableTieBreak(poem, query)
        };
      }
      const fields = searchableFields(poem);
      const score = scorePoem(poem, concepts, fields);
      return {
        poem,
        ...score,
        tieBreak: stableTieBreak(poem, query)
      };
    });

    ranked.sort((a, b) => {
      if (b.matchedCount !== a.matchedCount) return b.matchedCount - a.matchedCount;
      if (b.directMatchedCount !== a.directMatchedCount) {
        return b.directMatchedCount - a.directMatchedCount;
      }
      if (b.score !== a.score) return b.score - a.score;
      return a.tieBreak - b.tieBreak;
    });

    const strongMatches = ranked.filter((entry) => entry.matchedCount > 0);
    const hasDirectMatch = strongMatches.length > 0;
    const candidates = hasDirectMatch
      ? strongMatches.slice(0, 30)
      : ranked.slice(0, 16);

    return {
      concepts,
      candidates,
      hasDirectMatch
    };
  }

  const api = {
    GROUPS,
    normalize,
    parseConcepts,
    prepareIndex,
    rankPoems
  };

  root.XunshiSearch = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
