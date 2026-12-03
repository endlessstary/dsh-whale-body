// 鲸躯构架（dsh-whale-body）—— 她的「身」。
//
// 定位（见《鲸躯构架-契约》）：
//   心是【铸心】（dsh-whale-heart）：心情、关系、记忆、判定，不直接发平台消息；
//   身是这里：眼（看视频、读帖、逛吧）、手（评论、回复、发帖、点赞）、尾（什么时候出去、出去多久）、
//   日记（她这一天做了什么，追加写到 ~/.dsh/emotion-memory/日记/YYYY-MM-DD.jsonl，由【铸心】展示）。
//
// 现在是个**占位版本 0.0.1**：只把包名和插件入口占住，`apply` 里什么都没做。
// 真正的适配器（贴吧先接，B 站 / QQ 随后）按契约一版一版加进来。
export const name = 'whale-body'
export const inject = []

export function apply(ctx) {
  // 什么也不做 —— 眼、手、尾都还在路上。
}
