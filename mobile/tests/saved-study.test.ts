import {expect,it} from "vitest";
import type {Question} from "@/lib/questions/types";
import {materialTarget, savedPool} from "../src/saved-study";

it("keeps the FP2 practical next and previous links in the downloaded edition", () => {
  const rows = [1,2,3].map(number => ({href:`/fp2/practical/202309/${number}`}));
  expect(materialTarget("https://www.kakomon-ai.jp/fp2/practical/202309/3",rows)).toBe(2);
  expect(materialTarget("/fp2/practical/202309/1",rows)).toBe(0);
  expect(materialTarget("/fp2/practical/202405/1",rows)).toBe(-1);
  expect(materialTarget("https://example.com/fp2/practical/202309/1",rows)).toBe(-1);
});
it("counts only playable questions and preserves the final question of a full sitting",()=>{
  const rows = Array.from({length:81},(_,i)=>({
    id:`ap-2024h-am-q${i+1}`, exam:"ap",type:"multiple-choice",year:2024,season:"spring",session:"am",category:"計算",
    qNumber:i+1,question:"設問",explanation:"計算の根拠",choices:{ア:"1",イ:"2"},answer:"イ",
  } as Question));
  expect(savedPool(rows,"year","2024","計算","am").at(-1)?.qNumber).toBe(81);
  expect(savedPool(rows,"year","2024","計算","pm")).toHaveLength(0);
  expect(savedPool(rows,"year","abc","","")).toHaveLength(0);
  expect(savedPool([{...rows[0],needsReview:true}],"year","","","")).toHaveLength(0);
});

it("preserves the exact plan for reconnection without accepting arbitrary redirects", async()=>{
  const {localReminderUrl,reminderDestination} = await import("../src/reminder-target");
  for (const path of ["/quiz/today?plan=a%2Fb%26c","/quiz/today","/review"]) {
    const target = new URL(localReminderUrl(path));
    expect(target.protocol).toBe("capacitor:");
    expect(target.searchParams.has("local")).toBe(true);
    expect(reminderDestination(target.search)).toBe(path);
  }
  expect(reminderDestination("?reminder=https://example.org")).toBe("/");
});

it("keeps each reader's edition and collection links local regardless of link text", async () => {
  const {isMaterialList} = await import("../src/saved-study");
  for (const [kind, href, list] of [
    ["fp1", "/fp1/applied/202405/1", "/fp1/applied/202405"],
    ["fp1-extension", "/fp1/applied/202405/2", "/fp1/applied/202405"],
    ["fp2", "/fp2/practical/202605/2", "/fp2/practical"],
    ["fp3", "/fp3/practical/202309/2", "/fp3/practical/202309"],
    ["sentaku", "/sharoushi/sentaku/2024/1", "/sharoushi/sentaku/2024"],
    ["secondary", "/denken2/secondary/2024/power-management/q1", "/denken2/secondary#2024-power-management"],
    ["native", "/denken2/2024/riron/q1", "/denken2/2024/riron"],
    ["chusho", "/chusho-secondary/2024/1/q2", "/chusho-secondary/2024/1"],
  ] as const) {
    expect(isMaterialList("https://www.kakomon-ai.jp"+list,{kind,href})).toBe(true);
    expect(isMaterialList("https://example.org"+list,{kind,href})).toBe(false);
    expect(isMaterialList("/fp1/applied/199901",{kind,href})).toBe(false);
    expect(isMaterialList("/questions/a.pdf",{kind,href})).toBe(false);
  }
});
