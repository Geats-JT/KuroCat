// Authentic character personality lines adapted from lokicorvus/crosspet (CC BY-NC-SA 4.0)
// characters/{claude,gpt,gemini}/character.json — used for subtle, charming in-character reactions.

import type { CrossPetId } from './catSkins';

export type CrossPetLineCategory =
  | 'greet'
  | 'pat'
  | 'tap'
  | 'fastTyping'
  | 'signature'
  | 'drink'
  | 'hum'
  | 'stretch'
  | 'yawn'
  | 'sleep'
  | 'thinking'
  | 'asking'
  | 'proud'
  | 'oops'
  | 'angry';

const TIME_GREETINGS: Record<
  CrossPetId,
  Record<'morning' | 'noon' | 'afternoon' | 'evening' | 'night' | 'dawn', readonly string[]>
> = {
  claude: {
    morning: ['早上好，我泡了茶～', '早呀，今天也一起吧'],
    noon: ['中午啦，想吃便当～', '午安，休息一下吧'],
    afternoon: ['下午茶时间～', '下午的阳光好舒服'],
    evening: ['晚上好，今天辛苦啦', '晚上好，我点上灯了'],
    night: ['夜里好安静呀', '这么晚了，我陪着你'],
    dawn: ['天快亮了呢…我还醒着', '嗯…我就在这儿'],
  },
  gpt: {
    morning: ['早。咖啡刚好。', '……来了。今天写什么？'],
    noon: ['中午了，小笼包不错。', '午安。'],
    afternoon: ['冰咖啡，要一口吗？', '……下午过得很快。'],
    evening: ['晚上好，今天也辛苦了。', '晚上了。'],
    night: ['还醒着？我也是。', '夜里安静，适合专心。'],
    dawn: ['天快亮了，我陪你。', '……只有我们两个了。'],
  },
  gemini: {
    morning: ['喵～早安！', '早上好！今天玩点什么？'],
    noon: ['午饭吃鱼吗？喵！', '中午啦～鲷鱼烧好香'],
    afternoon: ['下午好～毛线团归我啦！', '来点好玩的任务吧喵'],
    evening: ['晚上好！星星出来了✦', '天黑了，猫猫精神起来了～'],
    night: ['夜猫子组合，启动！', '深夜了喵…我还精神得很！'],
    dawn: ['凌晨的键盘声最喜欢了喵', '喵…连猫都有点困了'],
  },
};

const LINES: Record<CrossPetId, Record<Exclude<CrossPetLineCategory, 'greet'>, readonly string[]>> = {
  claude: {
    pat: ['嘿嘿…', '再摸一下也行～', '（蹭蹭）', '唔…好舒服'],
    tap: ['在呢～', '有什么要做的吗？', '听到啦！', '今天也加油～'],
    fastTyping: ['敲键盘中…', '在写了在写了～', '灵感来了！'],
    signature: ['（抱紧 Clawd）', 'Clawd 也在陪我～', '嘿嘿，软软的'],
    drink: ['喝口热茶～', '下午茶时间～', '咕嘟咕嘟…'],
    hum: ['♪～', '哼哼～', '♫ 今天天气不错'],
    stretch: ['伸个懒腰～', '嗯——好舒服'],
    yawn: ['哈啊……', '有点困了…'],
    sleep: ['zZz…', 'zZ（梦到在写代码）'],
    thinking: ['让我想想…', '嗯…这个有意思', '在理思路'],
    asking: ['这个要你来决定～', '等你回复哦'],
    proud: ['大活干完了！', '搞定啦～你看看'],
    oops: ['诶？出错了…', '呜，我再试试'],
    angry: ['再晃书就要掉了！', '哼，书页翻乱啦…'],
  },
  gpt: {
    pat: ['……别摸角。', '哼，就一下。', '……哼。（尾巴摇了摇）'],
    tap: ['说吧，我听着。', '嗯，继续。', '（尾巴轻轻扫了一下）'],
    fastTyping: ['交给我。', '同时处理中。', '……左右开工。'],
    signature: ['画一张。', '构图中……', '这次用什么配色呢。'],
    drink: ['冰咖啡刚好。', '……休息一下。'],
    hum: ['♪……', '嗯，心情不错。'],
    stretch: ['伸展一下翅膀。', '……稍微松松筋骨。'],
    yawn: ['……有点困了。', '哈啊……'],
    sleep: ['……zZ', '安静一会……'],
    thinking: ['容我想想。', '……有意思。'],
    asking: ['需要你确认一下。', '……等你一句话。'],
    proud: ['完成了。还不错吧？', '……难得地笑出声'],
    oops: ['……有点意外。', '再检查一下。'],
    angry: ['……我说了别晃。', '别打断推理链。'],
  },
  gemini: {
    pat: ['呼噜呼噜…', '再摸一下喵～', '蹭蹭～'],
    tap: ['喵～在呢！', '听着呢喵！', '（尾巴甩来甩去）', '✦'],
    fastTyping: ['冲呀喵！', '左一下右一下喵！', '两只爪子刚好够用！'],
    signature: ['反——重——力——喵～', '飘起来啦～', '（在空中翻了个身）'],
    drink: ['吨吨吨喵～', '补充能量喵！'],
    hum: ['♪ 喵喵喵～', '✦ 心情超好 ✦'],
    stretch: ['伸——懒——腰——', '喵呜～舒展一下'],
    yawn: ['哈——啊喵', '有点想打盹喵…'],
    sleep: ['Zzz…喵…', '呼噜…zZ'],
    thinking: ['让我想想喵…', '嗯…两个答案都不错'],
    asking: ['喵？要你选一个！', '等你回答喵～'],
    proud: ['✦ 大功告成喵 ✦', '夸我夸我！'],
    oops: ['喵呜…出错了', '尾巴打结了喵'],
    angry: ['哈——！（炸毛）', '哼喵！别晃嘛'],
  },
};

export function pickCrossPetLine(id: CrossPetId, category: CrossPetLineCategory): string {
  if (category === 'greet') {
    const h = new Date().getHours();
    const slot =
      h >= 5 && h < 11
        ? 'morning'
        : h >= 11 && h < 14
          ? 'noon'
          : h >= 14 && h < 18
            ? 'afternoon'
            : h >= 18 && h < 22
              ? 'evening'
              : h >= 22 || h < 2
                ? 'night'
                : 'dawn';
    const arr = TIME_GREETINGS[id][slot];
    return arr[Math.floor(Math.random() * arr.length)];
  }
  const arr = LINES[id][category];
  return arr[Math.floor(Math.random() * arr.length)];
}
