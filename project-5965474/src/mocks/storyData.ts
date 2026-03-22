
export const mockStoryline = {
  title: "神奇森林大冒险",
  chapters: [
    {
      id: 1,
      title: "第一章：神秘发现",
      content: "从前，在一个小村庄里，一个叫小月的好奇女孩在奶奶的阁楼里发现了一张神秘的发光地图。地图上显示着一条通往神奇森林的路，那是一片从未有人见过的森林。"
    },
    {
      id: 2,
      title: "第二章：冒险启程",
      content: "小月在背包里装上零食和她最喜欢的书，然后踏上了冒险之旅。当她穿过草地时，五彩缤纷的蝴蝶引导着她走向森林入口。"
    },
    {
      id: 3,
      title: "第三章：结识新朋友",
      content: "在森林里，小月遇到了一只会说话的兔子奥利弗和一只聪明的老猫头鹰智者。他们告诉她关于森林的魔法，并愿意帮助她完成旅程。"
    },
    {
      id: 4,
      title: "第四章：智慧挑战",
      content: "要解开森林最大的宝藏，小月必须解开三个谜语。在新朋友的帮助下，她用自己的聪明才智和善良找到了答案。"
    },
    {
      id: 5,
      title: "第五章：珍贵宝藏",
      content: "宝藏不是金银珠宝，而是一颗神奇的种子，它可以在任何地方种下友谊和幸福。小月回到家，准备与村民们分享这份魔法。"
    }
  ]
};

export const mockShots = [
  {
    id: 1,
    chapterId: 1,
    shotNumber: 1,
    description: "温馨阁楼的全景，堆满了旧箱子和落满灰尘的书籍。温暖的阳光从小窗户照进来。一个扎着马尾辫的小女孩在宝物中发现了一张发光的金色地图。",
    duration: 5
  },
  {
    id: 2,
    chapterId: 1,
    shotNumber: 2,
    description: "神奇地图的特写，散发着柔和的金色光芒，上面画着穿过树林和山脉通往闪闪发光森林的路径。边框上装饰着古老的符号。",
    duration: 4
  },
  {
    id: 3,
    chapterId: 2,
    shotNumber: 3,
    description: "小月穿过开满野花的阳光草地的中景。她背着小背包，手里拿着地图。五彩缤纷的蝴蝶在她周围翩翩起舞。",
    duration: 5
  },
  {
    id: 4,
    chapterId: 2,
    shotNumber: 4,
    description: "森林入口的全景，高大古老的树木形成天然的拱门。空气中飘浮着柔和的魔法光点。小月站在门槛前，满脸兴奋和好奇。",
    duration: 4
  },
  {
    id: 5,
    chapterId: 3,
    shotNumber: 5,
    description: "小月与穿着小背心、眼睛明亮聪慧的兔子奥利弗相遇的中景。他们在被蘑菇和蕨类植物环绕的空地上握手。",
    duration: 5
  },
  {
    id: 6,
    chapterId: 3,
    shotNumber: 6,
    description: "智者猫头鹰栖息在树枝上的特写，金色的眼睛充满智慧，羽毛上有斑点。魔法光点环绕着它，树皮上隐约发光着古老的符文。",
    duration: 4
  },
  {
    id: 7,
    chapterId: 4,
    shotNumber: 7,
    description: "小月、奥利弗和智者站在三根发光石柱前的全景，每根石柱上都刻着一个谜语。周围的森林充满了发光植物，营造出神秘的氛围。",
    duration: 5
  },
  {
    id: 8,
    chapterId: 4,
    shotNumber: 8,
    description: "小月沉思的中景，手指放在下巴上，奥利弗和智者在旁边鼓励地看着。当她解开每个谜语时，魔法符号在周围飘浮。",
    duration: 4
  },
  {
    id: 9,
    chapterId: 5,
    shotNumber: 9,
    description: "小月双手捧着一颗美丽发光种子的特写，种子闪烁着彩虹色的光芒。种子散发着温暖和幸福，周围有小小的光点在跳舞。",
    duration: 5
  },
  {
    id: 10,
    chapterId: 5,
    shotNumber: 10,
    description: "小月在森林边缘向森林朋友们挥手告别的全景。夕阳西下，洒下金色的光芒。她小心翼翼地捧着神奇种子踏上回家的路。",
    duration: 5
  }
];

export const mockFrames = [
  {
    id: 1,
    shotId: 1,
    imageUrl: "https://readdy.ai/api/search-image?query=Cozy%20attic%20interior%20with%20warm%20sunlight%20streaming%20through%20small%20window%2C%20young%20girl%20with%20brown%20ponytail%20discovering%20glowing%20golden%20map%20among%20old%20trunks%20and%20dusty%20books%2C%20magical%20atmosphere%2C%20children%20book%20illustration%20style%2C%20soft%20colors%2C%20whimsical%20detailed%20art&width=1920&height=1080&seq=frame001&orientation=landscape",
    script: "从前，在一个小村庄里，一个叫小月的好奇女孩在奶奶的阁楼里发现了一张神秘的发光地图。"
  },
  {
    id: 2,
    shotId: 2,
    imageUrl: "https://readdy.ai/api/search-image?query=Close%20up%20view%20of%20magical%20glowing%20golden%20map%20with%20illustrated%20path%20through%20trees%20and%20mountains%20leading%20to%20sparkling%20forest%2C%20ancient%20symbols%20on%20borders%2C%20warm%20golden%20light%20emanating%2C%20children%20book%20illustration%20style%2C%20detailed%20fantasy%20art&width=1920&height=1080&seq=frame002&orientation=landscape",
    script: "地图上显示着一条通往神奇森林的路，那是一片从未有人见过的森林。"
  },
  {
    id: 3,
    shotId: 3,
    imageUrl: "https://readdy.ai/api/search-image?query=Young%20girl%20Luna%20walking%20through%20sunny%20meadow%20filled%20with%20colorful%20wildflowers%2C%20wearing%20small%20backpack%20holding%20map%2C%20magical%20colorful%20butterflies%20dancing%20around%20her%2C%20bright%20cheerful%20atmosphere%2C%20children%20book%20illustration%20style%2C%20vibrant%20colors%2C%20whimsical%20art&width=1920&height=1080&seq=frame003&orientation=landscape",
    script: "小月背上背包踏上了冒险之旅。五彩缤纷的蝴蝶引导着她走向森林入口。"
  },
  {
    id: 4,
    shotId: 4,
    imageUrl: "https://readdy.ai/api/search-image?query=Magical%20forest%20entrance%20with%20tall%20ancient%20trees%20forming%20natural%20archway%2C%20soft%20sparkles%20floating%20in%20air%2C%20young%20girl%20standing%20at%20threshold%20looking%20excited%2C%20mystical%20atmosphere%2C%20children%20book%20illustration%20style%2C%20enchanting%20colors%2C%20detailed%20fantasy%20art&width=1920&height=1080&seq=frame004&orientation=landscape",
    script: "她来到了神奇森林的入口，古老的大树欢迎着她的到来。"
  },
  {
    id: 5,
    shotId: 5,
    imageUrl: "https://readdy.ai/api/search-image?query=Young%20girl%20Luna%20meeting%20talking%20rabbit%20Oliver%20wearing%20tiny%20vest%20with%20bright%20intelligent%20eyes%2C%20shaking%20hands%20in%20forest%20clearing%20surrounded%20by%20mushrooms%20and%20ferns%2C%20friendly%20magical%20atmosphere%2C%20children%20book%20illustration%20style%2C%20warm%20colors%2C%20whimsical%20detailed%20art&width=1920&height=1080&seq=frame005&orientation=landscape",
    script: "在森林里，小月遇到了一只会说话的兔子奥利弗，他愿意帮助她完成旅程。"
  },
  {
    id: 6,
    shotId: 6,
    imageUrl: "https://readdy.ai/api/search-image?query=Wise%20old%20owl%20Sage%20perched%20on%20branch%20with%20golden%20eyes%20and%20speckled%20feathers%2C%20magical%20sparkles%20surrounding%2C%20ancient%20glowing%20runes%20on%20tree%20bark%2C%20mystical%20forest%20background%2C%20children%20book%20illustration%20style%2C%20magical%20atmosphere%2C%20detailed%20fantasy%20art&width=1920&height=1080&seq=frame006&orientation=landscape",
    script: "她还遇到了智者，一只知道神奇森林所有秘密的聪明老猫头鹰。"
  },
  {
    id: 7,
    shotId: 7,
    imageUrl: "https://readdy.ai/api/search-image?query=Luna%20with%20rabbit%20and%20owl%20standing%20before%20three%20glowing%20stone%20pillars%20carved%20with%20riddles%2C%20bioluminescent%20plants%20creating%20mystical%20atmosphere%2C%20magical%20forest%20setting%2C%20children%20book%20illustration%20style%2C%20enchanting%20colors%2C%20detailed%20whimsical%20art&width=1920&height=1080&seq=frame007&orientation=landscape",
    script: "要解开森林最大的宝藏，小月必须解开三个神奇的谜语。"
  },
  {
    id: 8,
    shotId: 8,
    imageUrl: "https://readdy.ai/api/search-image?query=Young%20girl%20Luna%20thinking%20deeply%20with%20finger%20on%20chin%2C%20rabbit%20and%20owl%20looking%20encouraging%2C%20magical%20symbols%20floating%20around%20them%2C%20warm%20supportive%20atmosphere%2C%20children%20book%20illustration%20style%2C%20bright%20colors%2C%20whimsical%20detailed%20art&width=1920&height=1080&seq=frame008&orientation=landscape",
    script: "在新朋友的帮助下，她用自己的聪明才智和善良找到了答案。"
  },
  {
    id: 9,
    shotId: 9,
    imageUrl: "https://readdy.ai/api/search-image?query=Close%20up%20of%20hands%20holding%20beautiful%20glowing%20seed%20pulsing%20with%20rainbow%20colors%2C%20emanating%20warmth%20and%20happiness%2C%20tiny%20sparkles%20dancing%20around%2C%20magical%20atmosphere%2C%20children%20book%20illustration%20style%2C%20vibrant%20colors%2C%20detailed%20fantasy%20art&width=1920&height=1080&seq=frame009&orientation=landscape",
    script: "宝藏是一颗神奇的种子，它可以在任何地方种下友谊和幸福。"
  },
  {
    id: 10,
    shotId: 10,
    imageUrl: "https://readdy.ai/api/search-image?query=Young%20girl%20Luna%20waving%20goodbye%20to%20rabbit%20and%20owl%20friends%20at%20forest%20edge%2C%20golden%20sunset%20light%2C%20holding%20magical%20seed%20carefully%20heading%20home%2C%20heartwarming%20farewell%20scene%2C%20children%20book%20illustration%20style%2C%20warm%20colors%2C%20whimsical%20detailed%20art&width=1920&height=1080&seq=frame010&orientation=landscape",
    script: "小月回到家，准备与村民们分享这份魔法。故事结束。"
  }
];
