import type { ImageMetadata } from "astro";

import emaoCard from "../assets/images/emao-card.webp";
import emaoDetail from "../assets/images/emao-detail.webp";
import gonggangCard from "../assets/images/mama-card.webp";
import gonggangDetail from "../assets/images/mama-detail.webp";
import milk1200 from "../assets/images/milk-1200.webp";
import milk1800 from "../assets/images/milk-1800.webp";
import staysafeCard from "../assets/images/staysafe-card-1200.webp";
import staysafeDetail from "../assets/images/staysafe-detail-1800.webp";
import xiaoeCard from "../assets/images/xiaoe-card.webp";
import xiaoeDetail from "../assets/images/xiaoe-detail.webp";
import xiaoxiaoCard from "../assets/images/xiaoxiao-card.webp";
import xiaoxiaoDetail from "../assets/images/xiaoxiao-detail.webp";
import yeyeCard from "../assets/images/yeye-card.webp";
import yeyeDetail from "../assets/images/yeye-detail.webp";

/**
 * 咕嘎毕业档案
 * 想加一只新的咕嘎，复制一份对象，改掉字段即可。
 *
 * 校对规则：只收入已确认停更的 B站咕嘎。
 * 仍在更新的账号不放进档案，等真正停更后再补。
 */
export type StatusKey = "stopped" | "finished" | "away";

export interface Guga {
  /** 用于 /guga/<id>/，不能重复 */
  id: string;
  name: string;
  handle: string;
  uid: string;
  spaceUrl: string;
  statusKey: StatusKey;
  statusLabel: string;
  date: string;
  dateLabel: string;
  dateHuman: string;
  traits: string[];
  description: string;
  image: ImageMetadata;
  imageLarge: ImageMetadata;
  imageAlt: string;
  detailAlt?: string;
  /** 详情页图片比例，横图建议 4 / 3，竖图默认 4 / 5 */
  detailAspect?: string;
  imagePosition?: string;
  credit: string;
  farewellTitle: string;
  farewellUrl: string;
  bvid: string;
  quote?: string;
  quoteSource?: string;
  note: string;
  statusNote: string;
}

export const gugas: Guga[] = [
  {
    id: "yeye",
    name: "也野小企鹅",
    handle: "爱睡觉的也野",
    uid: "3546831902477235",
    spaceUrl: "https://space.bilibili.com/3546831902477235",
    statusKey: "stopped",
    statusLabel: "停更",
    date: "2026-06-30",
    dateLabel: "2026.06.30",
    dateHuman: "2026 年 6 月 30 日",
    traits: ["小企鹅与Doro", "幼稚园", "温柔日常"],
    description:
      "把咕嘎和doro放进幼稚园、厨房和旅途里的一只。会为烫伤的手心疼，也会在收衣服、午睡和最后一个布丁这些小事情上停下来。2026 年 6 月 30 日，UP主发布停更通知：咕嘎系列的新故事不再在 B站更新。",
    image: yeyeCard,
    imageLarge: yeyeDetail,
    imageAlt: "咕嘎西行录海报里，小咕嘎和佩丽卡站在山水前",
    detailAspect: "16 / 9",
    imagePosition: "50% 50%",
    credit: "视频封面来自 B站 @爱睡觉的也野",
    farewellTitle: "咕嘎西行录·初遇美鹅王",
    farewellUrl: "https://www.bilibili.com/video/BV1gSTg6NE3N/",
    bvid: "BV1gSTg6NE3N",
    quote: "因为签约了隔壁独家合作，按照协议要求，咕嘎系列的新故事，以后没办法再在 B站更新了。",
    quoteSource: "UP主在停更通知里写",
    note: "停更通知发布在 2026 年 6 月 30 日，最后一条咕嘎视频停在 6 月 28 日。",
    statusNote: "UP主宣布咕嘎系列停止在 B站更新，账号可能转向其他 AI 内容。"
  },
  {
    id: "xiaoe",
    name: "小企鹅咕嘎",
    handle: "咕嘎_小企鹅",
    uid: "2035222731",
    spaceUrl: "https://space.bilibili.com/2035222731",
    statusKey: "stopped",
    statusLabel: "停更",
    date: "2026-06-30",
    dateLabel: "2026.06.30",
    dateHuman: "2026 年 6 月 30 日",
    traits: ["陈千语", "蛮荒时代", "AI小剧场"],
    description:
      "经常和陈千语一起出镜的一只咕嘎，也拍过《蛮荒时代》和端午节的小故事。视频大多是几十秒的 AI 小剧场，节奏轻快，偶尔也会为盗视频的事认真生气。2026 年 6 月 30 日，UP主写下长文告别，说以后所有新内容都会转移到其他平台，B站账号不再产出新作。",
    image: xiaoeCard,
    imageLarge: xiaoeDetail,
    imageAlt: "陈千语端着饭盒，小企鹅咕嘎站在旁边",
    detailAspect: "16 / 9",
    imagePosition: "50% 50%",
    credit: "视频封面来自 B站 @咕嘎_小企鹅",
    farewellTitle: "盗我视频还贴脸开大？",
    farewellUrl: "https://www.bilibili.com/video/BV1fYKS6sE6W/",
    bvid: "BV1fYKS6sE6W",
    quote: "这边账号不会再产出新作，只会偶尔留存旧内容当做纪念。",
    quoteSource: "UP主在告别长文里写",
    note: "告别长文发布在 2026 年 6 月 30 日，最后一条视频停在 6 月 29 日。",
    statusNote: "UP主宣布新内容转移到其他平台，B站不再更新。"
  },
  {
    id: "gonggang",
    name: "工钢咕嘎",
    handle: "妈妈的kiss",
    uid: "10245587",
    spaceUrl: "https://space.bilibili.com/10245587",
    statusKey: "stopped",
    statusLabel: "停更",
    date: "2026-07-02",
    dateLabel: "2026.07.02",
    dateHuman: "2026 年 7 月 2 日",
    traits: ["黄色安全帽", "钢梁", "土木梗"],
    description:
      "把咕嘎放进工地和钢架之间的一只。视频大多只有十几秒，讲的是土木、搬砖和日常小段子，黄色安全帽和一根钢梁成了它最有辨识度的造型。2026 年 7 月 2 日之后，账号没有再更新，简介里只留下一句「累了，停更」。",
    image: gonggangCard,
    imageLarge: gonggangDetail,
    imageAlt: "工钢咕嘎戴着黄色安全帽，抱着一根钢梁",
    detailAspect: "16 / 9",
    imagePosition: "50% 45%",
    credit: "视频封面来自 B站 @妈妈的kiss",
    farewellTitle: "起床，我们走",
    farewellUrl: "https://www.bilibili.com/video/BV1uHTq6uETQ/",
    bvid: "BV1uHTq6uETQ",
    quote: "累了，停更",
    quoteSource: "UP主在账号简介里写",
    note: "简介改为「累了，停更」，最后一条更新停在 2026 年 7 月 2 日。",
    statusNote: "UP主在简介写明停更，最后一条更新后再未发布新作。"
  },
  {
    id: "xiaoxiao",
    name: "潇潇小咕嘎",
    handle: "潇潇-咕咕嘎嘎",
    uid: "3546800237578685",
    spaceUrl: "https://space.bilibili.com/3546800237578685",
    statusKey: "stopped",
    statusLabel: "停更",
    date: "2026-07-23",
    dateLabel: "2026.07.23",
    dateHuman: "2026 年 7 月 23 日",
    traits: ["咕嘎餐厅", "doro搭子", "好好吃饭"],
    description:
      "开着一家小餐厅的咕嘎，和doro一起研究猪脚饭、炸酱面和蛋包饭。镜头里多半是吃饭、囤粮和出门冒险的日常，偶尔也去史前或时间邮局转一圈。2026 年 7 月 23 日，UP主用一条《我毕业了（告别视频）》结束了这段陪伴。",
    image: xiaoxiaoCard,
    imageLarge: xiaoxiaoDetail,
    imageAlt: "潇潇的小咕嘎和doro在夕阳下挥手告别",
    detailAspect: "16 / 9",
    imagePosition: "50% 50%",
    credit: "视频封面来自 B站 @潇潇-咕咕嘎嘎",
    farewellTitle: "我毕业了（告别视频）",
    farewellUrl: "https://www.bilibili.com/video/BV1jUg26pEHW/",
    bvid: "BV1jUg26pEHW",
    quote: "感谢大家一路陪伴，我毕业了",
    quoteSource: "UP主在告别视频简介里写",
    note: "告别视频发布在 2026 年 7 月 23 日。",
    statusNote: "UP主发布毕业告别视频，之后未再更新。"
  },
  {
    id: "emao",
    name: "咕嘎先生",
    handle: "咕咕嘎嘎的鹅毛",
    uid: "3706954010593410",
    spaceUrl: "https://space.bilibili.com/3706954010593410",
    statusKey: "stopped",
    statusLabel: "停更",
    date: "2026-07-24",
    dateLabel: "2026.07.24",
    dateHuman: "2026 年 7 月 24 日",
    traits: ["咕嘎先生", "港式僵尸", "长篇小剧场"],
    description:
      "把咕嘎拍成《咕嘎先生》的一只，穿道袍、抓僵尸、讲港片梗，前后做了十五集。2026 年 7 月 24 日，UP主发布「停更搬家通知」：正片不再在 B站更新，之后只在抖音更新，B站偶尔留一些花絮。",
    image: emaoCard,
    imageLarge: emaoDetail,
    imageAlt: "咕嘎先生提着灯笼，和伙伴们在月夜城堡前",
    detailAspect: "16 / 9",
    imagePosition: "50% 45%",
    credit: "视频封面来自 B站 @咕咕嘎嘎的鹅毛",
    farewellTitle: "咕嘎先生第十五集：猫跳僵尸身，佛也怕三分~",
    farewellUrl: "https://www.bilibili.com/video/BV1mXg66sEx6/",
    bvid: "BV1mXg66sEx6",
    quote: "以后《咕嘎先生》的正片，只会在隔壁抖更新了。",
    quoteSource: "UP主在停更搬家通知里写",
    note: "停更搬家通知发布在 2026 年 7 月 24 日，最后一条正片停在 7 月 22 日。",
    statusNote: "UP主宣布正片转移到抖音，B站只保留花絮和碎碎念。"
  },
  {
    id: "milk",
    name: "奶瓶小咕嘎",
    handle: "我的猫叫缘缘",
    uid: "2061750064",
    spaceUrl: "https://space.bilibili.com/2061750064",
    statusKey: "stopped",
    statusLabel: "停更",
    date: "2026-09-04",
    dateLabel: "2026.09.04",
    dateHuman: "2026 年 9 月 4 日",
    traits: ["奶瓶不离手", "眯眼笑", "养成系"],
    description:
      "从《养成系小咕嘎》开始被镜头看着长大的一只。最常出现的动作是抱着奶瓶，喝到开心时会眯起眼睛。停更通知没有配长文，只有一段安安静静的日常回放。",
    image: milk1200,
    imageLarge: milk1800,
    imageAlt: "奶瓶小咕嘎抱着奶瓶喝奶的近景",
    detailAspect: "4 / 3",
    imagePosition: "50% 48%",
    credit: "视频封面来自 B站 @我的猫叫缘缘",
    farewellTitle: "由于个人原因，咕嘎要跟大家说再见了（停更）",
    farewellUrl: "https://www.bilibili.com/video/BV1y5ti62EVh/",
    bvid: "BV1y5ti62EVh",
    note: "停更说明发布在 2026 年 9 月 4 日。",
    statusNote: "UP主以一条停更说明告别，没有说明复更时间。"
  },
  {
    id: "staysafe",
    name: "咕嘎师傅",
    handle: "StaySafeForever",
    uid: "485520855",
    spaceUrl: "https://space.bilibili.com/485520855",
    statusKey: "stopped",
    statusLabel: "停更",
    date: "2026-10-23",
    dateLabel: "2026.10.23",
    dateHuman: "2026 年 10 月 23 日",
    traits: ["掌心大小", "咕嘎师傅", "星星告别"],
    description:
      "掌心大小的一只咕嘎师傅，戴着小企鹅帽子和黄围巾，被好好捧在手里。Ta和宝宝一起出现，最后一条更新里，两只小企鹅牵着手，走上了一条发光的星梯。UP主在简介里说，从咕咕嘎嘎创作毕业了。",
    image: staysafeCard,
    imageLarge: staysafeDetail,
    imageAlt: "掌心大小的咕嘎师傅戴着企鹅帽子和黄围巾",
    detailAlt: "两只小企鹅牵着手，走上发光的星梯",
    detailAspect: "4 / 3",
    imagePosition: "50% 50%",
    credit: "视频封面来自 B站 @StaySafeForever",
    farewellTitle: "永别啦！再也不见啦咕咕嘎嘎！",
    farewellUrl: "https://www.bilibili.com/video/BV1dSny6uExs/",
    bvid: "BV1dSny6uExs",
    quote: "从咕咕嘎嘎创作毕业了！",
    quoteSource: "UP主在告别视频简介里写",
    note: "这次是真的毕业了。",
    statusNote: "UP主在告别视频里明确表示不再创作咕咕嘎嘎视频，账号目前停更。"
  }
];

export function getGuga(id: string): Guga | undefined {
  return gugas.find((guga) => guga.id === id);
}

export function getGugaNeighbors(id: string): { prev: Guga; next: Guga } | undefined {
  const index = gugas.findIndex((guga) => guga.id === id);

  if (index === -1) {
    return undefined;
  }

  return {
    prev: gugas[(index - 1 + gugas.length) % gugas.length],
    next: gugas[(index + 1) % gugas.length]
  };
}
