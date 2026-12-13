import { strictContentGateEnabled } from "./content-policy";
import { PLAN_OFFER } from "./plan-offer";

export const FREE_PRACTICE_LIMIT = `全資格共通で1日${PLAN_OFFER.freeDaily}問まで無料`;
export const FREE_PRACTICE_DESCRIPTION =
  `個別問題の閲覧・連続演習・復習は、${strictContentGateEnabled() ? "" : "ログインなしでも"}${FREE_PRACTICE_LIMIT}です。` +
  "同じ日に同じ問題を再度取得しても、追加では数えません。無料枠は日本時間0時に更新します。";
