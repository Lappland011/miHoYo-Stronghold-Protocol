// Keep Chinese strings on the wire for existing clients and translate at display time.
import { N_, t, tName } from './i18n.js';

export const rosterText = {
  invite: N_('羁绊聘请书'),
  equipmentBox: N_('简易装备箱'),
  special: N_('特殊悬赏'),
  train: N_('列车改装组件'),
  trainNote: N_('已累计，等待列车改装系统接入。'),
  miracle: N_('欢愉神迹特殊刷新'),
  miracleNote: N_('已累计，等待神迹商品池接入。'),
  equipment: N_('下场追加1名小首领，完美作战获得随机一阶装备。'),
  atk: N_('下场追加1名小首领，完美作战获得全队本局攻击力 +5%。'),
  hp: N_('下场追加1名小首领，完美作战获得全队本局生命值 +5%。'),
};

const texts = new Set(Object.values(rosterText));
export const rosterDescription = (desc) => (texts.has(desc) ? t(desc) : desc);
const prefix = rosterText.special + ' · ';
export const specialBountyName = (name) => prefix + name;
export function rosterName(name) {
  if (name?.startsWith?.(prefix)) return t('特殊悬赏 · {name}', { name: tName(name.slice(prefix.length)) });
  return texts.has(name) ? t(name) : tName(name);
}
