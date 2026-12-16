// Bagha pictures.
export const IMAGES = {
  back: require("../assets/img/back.webp"),
  c_squint: require("../assets/img/c_squint.webp"),
  cheer: require("../assets/img/cheer.webp"),
  cute: require("../assets/img/cute.webp"),
  face: require("../assets/img/face.webp"),
  happy: require("../assets/img/happy.webp"),
  p_smile1: require("../assets/img/p_smile1.webp"),
  p_smile2: require("../assets/img/p_smile2.webp"),
  ready: require("../assets/img/ready.webp"),
  sad: require("../assets/img/sad.webp"),
  sleepy: require("../assets/img/sleepy.webp"),
  t_talk1: require("../assets/img/t_talk1.webp"),
  t_talk2: require("../assets/img/t_talk2.webp"),
  t_talk4: require("../assets/img/t_talk4.webp"),
  t_talk5: require("../assets/img/t_talk5.webp"),
  talk: require("../assets/img/talk.webp"),
  tears: require("../assets/img/tears.webp"),
  w_wait2: require("../assets/img/w_wait2.webp"),
  waiting: require("../assets/img/waiting.webp"),
  wink: require("../assets/img/wink.webp"),
} as const;
export type ImgName = keyof typeof IMAGES;
