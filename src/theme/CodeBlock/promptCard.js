/**
 * 提示词卡片的上下文：src/theme/Tabs 把 groupId="prompt-lang" 的标签页包成一张卡片，
 * 卡片自己画外框、表头（English / 中文 切换）和复制按钮；里面的代码块读到这个值后
 * 不再画自己的外框、表头和按钮。
 */
import {createContext, useContext} from 'react';

export const PromptCardContext = createContext(false);

export function useInPromptCard() {
  return useContext(PromptCardContext);
}
