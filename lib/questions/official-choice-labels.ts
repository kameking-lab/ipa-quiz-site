// Official booklets checked for their printed choice labels. Page fragments
// identify individual questions in the same booklet.
export type OfficialChoiceStyle = "number" | "number-1-to-0" | "number-close" | "parenthesized-number" | "circled-number" | "lowercase-letter" | "kana" | "fp3-academic";

// 長野の冊子では設問ごとに語群の記号が異なる。番号はサイトでの通し番号。
export const officialChoiceStylesByQuestion: Readonly<Partial<Record<string, readonly {
  first: number;
  last: number;
  style: OfficialChoiceStyle;
}[]>>> = {
  "https://www.pref.nagano.lg.jp/kyoiku/gimukyo/jukense/documents/05_onngaku.pdf": [
    { first: 8, last: 17, style: "kana" }, // 問3(1)① a～j
  ],
  "https://www.pref.nagano.lg.jp/kyoiku/gimukyo/jukense/documents/08_gijutu.pdf": [
    { first: 21, last: 28, style: "lowercase-letter" }, // 問5 A～H
  ],
  "https://www.pref.nagano.lg.jp/kyoiku/gimukyo/jukense/documents/12_yougo.pdf": [
    { first: 1, last: 13, style: "kana" }, // 問1(1)①～⑬
  ],
  "https://www.pref.nagano.lg.jp/kyoiku/gimukyo/jukense/documents/13_eiyou.pdf": [
    { first: 12, last: 19, style: "lowercase-letter" }, // 問2-2 ①～⑧
    { first: 34, last: 43, style: "lowercase-letter" }, // 問4-1 ①～⑩
  ],
};

export const officialChoiceStyles: Readonly<Partial<Record<string, OfficialChoiceStyle>>> = {
  // biru-kan
  "https://www.jahmec.or.jp/kokka/shiken_pdf/2022/2022shiken_am.pdf": "parenthesized-number",
  "https://www.jahmec.or.jp/kokka/shiken_pdf/2022/2022shiken_pm.pdf": "parenthesized-number",
  "https://www.jahmec.or.jp/kokka/shiken_pdf/2023/2023shiken_am.pdf": "parenthesized-number",
  "https://www.jahmec.or.jp/kokka/shiken_pdf/2023/2023shiken_pm.pdf": "parenthesized-number",

  // chori-tochigi
  "https://www.pref.tochigi.lg.jp/e07/documents/20230915104617.pdf": "kana",
  "https://www.pref.tochigi.lg.jp/e07/documents/20230915105202.pdf": "kana",
  "https://www.pref.tochigi.lg.jp/e07/documents/r6chouri_mondai.pdf": "kana",
  "https://www.pref.tochigi.lg.jp/e07/documents/r7chouri_moudai.pdf": "kana",
  "https://www.pref.tochigi.lg.jp/e07/documents/r8chouri_mondai.pdf": "kana",

  // civil2
  "https://www.jctc.jp/wjctcp/wp-content/uploads/2026/06/20260608d_mondai.pdf": "parenthesized-number",

  // dekyo-charge-5
  "https://www.dekyo.or.jp/shiken/assets/files/articles/2527/files2527692638fe67579.pdf": "circled-number",

  // dekyo-chief-2
  "https://www.dekyo.or.jp/shiken/assets/files/articles/2512/files25126876e04fcfc09.pdf": "circled-number",
  "https://www.dekyo.or.jp/shiken/assets/files/articles/2543/files2543697945e97531c.pdf": "circled-number",
  "https://www.dekyo.or.jp/shiken/assets/files/articles/2577/files25776a56c41204781.pdf": "circled-number",

  // denken3
  "https://www.shiken.or.jp/chief/upload/20240818_ch_third_q02.pdf": "parenthesized-number",

  // eiken1
  "https://www.eiken.or.jp/eiken/exam/kakomon/2025-3-1ji-1kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-1-1ji-1kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-2-1ji_1kyu.pdf": "number",

  // eiken2
  "https://www.eiken.or.jp/eiken/exam/kakomon/2025-3-1ji-2kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-1-1ji-2kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-2-1ji_2kyu.pdf": "number",

  // eiken3
  "https://www.eiken.or.jp/eiken/exam/kakomon/2025-3-1ji-3kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-1-1ji-3kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-2-1ji_3kyu.pdf": "number",

  // eiken4
  "https://www.eiken.or.jp/eiken/exam/kakomon/2025-3-1ji-4kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-1-1ji-4kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-2-1ji_4kyu.pdf": "number",

  // eiken5
  "https://www.eiken.or.jp/eiken/exam/kakomon/2025-3-1ji-5kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-1-1ji-5kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-2-1ji_5kyu.pdf": "number",

  // eikenp1
  "https://www.eiken.or.jp/eiken/exam/kakomon/2025-3-1ji-p1kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-1-1ji-p1kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-2-1ji_p1kyu.pdf": "number",

  // eikenp2
  "https://www.eiken.or.jp/eiken/exam/kakomon/2025-3-1ji-p2kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-1-1ji-p2kyu.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-2-1ji_p2kyu.pdf": "number",

  // eikenp2plus
  "https://www.eiken.or.jp/eiken/exam/kakomon/2025-3-1ji-p2kyuP.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-1-1ji-p2kyup.pdf": "number",
  "https://www.eiken.or.jp/eiken/exam/kakomon/2026-2-1ji_p2kyup.pdf": "number",

  // eju
  "https://www.jasso.go.jp/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/01/28/2021_1question_science.pdf": "circled-number",

  // FP1 学科 基礎編。2024年5月・9月は冊子の保存版を照合。
  "https://products.kinzai.or.jp/wp-content/uploads/2026/11/fp01_g_kiso_202405.pdf": "number-close",
  "https://products.kinzai.or.jp/wp-content/uploads/2026/11/fp01_g_kiso_202409.pdf": "number-close",

  // fp2
  "https://web.archive.org/web/20230528150928id_/https://www.jafp.or.jp/exam/mohan/files/g2_202209_q.pdf": "number",
  "https://web.archive.org/web/20240916225815id_/https://www.jafp.or.jp/exam/mohan/files/g2_202301_q.pdf": "number",
  "https://web.archive.org/web/20251205024225id_/https://www.jafp.or.jp/exam/mohan/files/g2_202309_q.pdf": "number",
  "https://web.archive.org/web/20251205024408id_/https://www.jafp.or.jp/exam/mohan/files/g2_202305_q.pdf": "number",
  "https://www.jafp.or.jp/exam/mohan/files/g2_202405_q.pdf": "number",
  "https://www.jafp.or.jp/exam/mohan/files/g2_202409_q.pdf": "number",
  "https://www.jafp.or.jp/exam/mohan/files/g2_202501_q.pdf": "number",

  // fp3
  "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf": "fp3-academic",
  "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf": "fp3-academic",
  "https://www.jafp.or.jp/exam/mohan/files/g3_202605_qa.pdf": "fp3-academic",

  // gijutsushi1-kensetsu
  "https://www.engineer.or.jp/c_topics/009/attached/attach_9126_11.pdf": "circled-number",
  "https://www.engineer.or.jp/c_topics/009/attached/attach_9917_11.pdf": "circled-number",

  // gas-otsu
  "https://www.jia-page.or.jp/files/user/doc/exam/q_otsu_r5.pdf": "parenthesized-number",

  // gijutsushi1-kiso
  "https://www.engineer.or.jp/c_topics/010/attached/attach_10606_1.pdf": "circled-number",
  "https://www.engineer.or.jp/c_topics/011/attached/attach_11457_1.pdf": "circled-number",

  // gijutsushi1-tekisei
  "https://www.engineer.or.jp/c_topics/009/attached/attach_9126_2.pdf": "circled-number",
  "https://www.engineer.or.jp/c_topics/010/attached/attach_10606_2.pdf": "circled-number",
  "https://www.engineer.or.jp/c_topics/011/attached/attach_11457_2.pdf": "circled-number",

  // ishi
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp220421-01b_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp220421-01e_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp220502-01b_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp220502-01e_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp250428-01a_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp250428-01b_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp250428-01c_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp250428-01d_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp250428-01e_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp250428-01f_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-01a_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-01b_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-01c_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-01d_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-01e_01.pdf": "lowercase-letter",
  "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-01f_01.pdf": "lowercase-letter",

  // hoikushi
  "https://www.hoyokyo.or.jp/05AP1-1.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP1-2.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP2-1.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP2-2.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP3-1.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP3-2.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP4-1.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP4-2.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP5-1.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP5-2.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP6-1.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP6-2.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP7-1.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP7-2.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP8-1.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP9-1.pdf": "number",
  "https://www.hoyokyo.or.jp/05AP9-2.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP1-1.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP1-2.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP2-1.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP2-2.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP3-1.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP3-2.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP4-1.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP4-2.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP5-1.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP5-2.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP6-1.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP6-2.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP7-1.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP8-1.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP9-1.pdf": "number",
  "https://www.hoyokyo.or.jp/06AP9-2.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP1-1.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP1-2.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP2-1.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP2-2.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP3-1.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP3-2.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP4-1.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP4-2.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP5-1.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP5-2.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP6-1.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP6-2.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP7-1.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP7-2.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP8-1.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP8-2.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP9-1.pdf": "number",
  "https://www.hoyokyo.or.jp/07AP9-2.pdf": "number",

  "https://www.hoyokyo.or.jp/08AP1-1.pdf": "number",
  "https://www.hoyokyo.or.jp/08AP2-1.pdf": "number",
  "https://www.hoyokyo.or.jp/08AP3-1.pdf": "number",
  "https://www.hoyokyo.or.jp/08AP4-1.pdf": "number",
  "https://www.hoyokyo.or.jp/08AP5-1.pdf": "number",
  "https://www.hoyokyo.or.jp/08AP6-1.pdf": "number",
  "https://www.hoyokyo.or.jp/08AP7-1.pdf": "number",
  "https://www.hoyokyo.or.jp/08AP8-1.pdf": "number",
  "https://www.hoyokyo.or.jp/08AP9-1.pdf": "number",

  // kanri-eiyoshi, 第36〜40回 午前・午後
  "https://www.mhlw.go.jp/content/10900000/000903362.pdf": "parenthesized-number",
  "https://www.mhlw.go.jp/content/10900000/000903363.pdf": "parenthesized-number",
  "https://www.mhlw.go.jp/content/10900000/001063776.pdf": "parenthesized-number",
  "https://www.mhlw.go.jp/content/10900000/001063778.pdf": "parenthesized-number",
  "https://www.mhlw.go.jp/content/10900000/001218343.pdf": "parenthesized-number",
  "https://www.mhlw.go.jp/content/10900000/001218344.pdf": "parenthesized-number",
  "https://www.mhlw.go.jp/content/10900000/001428960.pdf": "parenthesized-number",
  "https://www.mhlw.go.jp/content/10900000/001428961.pdf": "parenthesized-number",
  "https://www.mhlw.go.jp/content/10900000/001663681.pdf": "parenthesized-number",
  "https://www.mhlw.go.jp/content/10900000/001663682.pdf": "parenthesized-number",

  // JASPA, written examinations
  "https://www.jaspa.or.jp/Portals/0/resources/jaspahp/user/mechanic/past/2021/20220320_1k.pdf": "parenthesized-number",
  "https://www.jaspa.or.jp/Portals/0/resources/jaspahp/user/mechanic/past/2021/20220320_2c.pdf": "parenthesized-number",
  "https://www.jaspa.or.jp/Portals/0/resources/jaspahp/user/mechanic/past/2021/20220320_3n.pdf": "parenthesized-number",
  "https://www.jaspa.or.jp/Portals/0/resources/jaspahp/user/mechanic/past/2021/20220320_el.pdf": "parenthesized-number",
  "https://www.jaspa.or.jp/Portals/0/resources/jaspahp/user/mechanic/past/2024/20250323_1k.pdf": "parenthesized-number",
  "https://www.jaspa.or.jp/Portals/0/resources/jaspahp/user/mechanic/past/2024/20250323_2c.pdf": "parenthesized-number",
  "https://www.jaspa.or.jp/Portals/0/resources/jaspahp/user/mechanic/past/2024/20250323_3n.pdf": "parenthesized-number",
  "https://www.jaspa.or.jp/Portals/0/resources/jaspahp/user/mechanic/past/2024/20250323_el.pdf": "parenthesized-number",
  "https://www.jaspa.or.jp/Portals/0/resources/jaspahp/user/mechanic/past/2025/20251005_2n.pdf": "parenthesized-number",
  "https://www.jaspa.or.jp/Portals/0/resources/jaspahp/user/mechanic/past/2025/20260322_1k_0.pdf": "parenthesized-number",

  // juishi
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-2.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-4.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-12.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-15.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-16.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-24.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-36.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-37.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-38.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-126.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-127.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-128.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-140.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-141.pdf": "number",
  "https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-142.pdf": "number",

  // kenchiku-setsubishi
  "https://www.jaeic.or.jp/assets/pdf/shiken/bmee/bmee-mondai/bmee-2025-1st-mondai1.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/bmee/bmee-mondai/bmee-2025-1st-mondai2.pdf": "number",

  // kenchikushi1
  "https://www.jaeic.or.jp/.assets/1k-2026-1st-gakka1_2.pdf": "number",
  "https://www.jaeic.or.jp/.assets/1k-2026-1st-gakka3.pdf": "number",
  "https://www.jaeic.or.jp/.assets/1k-2026-1st-gakka4_5.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2017-1st-gakka1_2.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2017-1st-gakka3.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2017-1st-gakka4_5.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2018-1st-gakka1_2.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2018-1st-gakka3.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2018-1st-gakka4_5.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2019-1st-gakka1_2.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2019-1st-gakka3.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2019-1st-gakka4_5.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2020-1st-gakka1_2.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2020-1st-gakka3.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2020-1st-gakka4_5.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2021-1st-gakka1_2-r.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2021-1st-gakka3.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2021-1st-gakka4_5.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2022-1st-gakka1_2.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2022-1st-gakka3.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2022-1st-gakka4_5.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2023-1st-gakka1_2.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2023-1st-gakka3.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2023-1st-gakka4_5.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2024-1st-gakka1_2.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2024-1st-gakka3.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2024-1st-gakka4_5.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2025-1st-gakka1_2.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2025-1st-gakka3.pdf": "number",
  "https://www.jaeic.or.jp/assets/pdf/shiken/1k/1k-mondai/1k-2025-1st-gakka4_5.pdf": "number",

  // kogai-06
  "https://www.jemai.or.jp/polconman/examination/dd4ht300000005fn-att/R08_06.pdf": "parenthesized-number",

  // kogai-11
  "https://www.jemai.or.jp/polconman/examination/dd4ht300000005fn-att/R08_11.pdf": "parenthesized-number",

  // kogai-14
  "https://www.jemai.or.jp/polconman/examination/dd4ht300000005fn-att/R08_14.pdf": "parenthesized-number",

  // kokka-ippan-dai
  "https://www.jinji.go.jp/content/000007504.pdf": "number",
  "https://www.jinji.go.jp/content/000007506.pdf": "number",
  "https://www.jinji.go.jp/content/000007516.pdf": "number",
  "https://www.jinji.go.jp/content/000016344.pdf": "number",
  "https://www.jinji.go.jp/content/000016347.pdf": "number",
  "https://www.jinji.go.jp/content/000016349.pdf": "number",
  "https://www.jinji.go.jp/content/000016351.pdf": "number",
  "https://www.jinji.go.jp/content/000018471.pdf": "number",

  // kyoin-kobe
  "https://www.city.kobe.lg.jp/documents/85876/02_youchien.pdf": "number-1-to-0",
  "https://www.city.kobe.lg.jp/documents/85876/17_tokushi.pdf": "number-1-to-0",

  // kokuzei-senmonkan
  "https://www.jinji.go.jp/content/000007526.pdf": "number",
  "https://www.jinji.go.jp/content/000018502.pdf": "number",

  // kounin
  "https://www.mext.go.jp/content/20240513-mxt_syogai02-mext_00002452_14eigo.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240520-mxt_syogai02-mext_000026003_14eigo.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240523-mxt_syogai02-mext_000031286_14eigo.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240617-mxt_syogai02-mext_000032680_14eigo.pdf": "circled-number",
  "https://www.mext.go.jp/content/20250410-mxt_syogai02-mext_000037385_11.pdf": "circled-number",
  "https://www.mext.go.jp/content/20250410-mxt_syogai02-mext_000038763_11.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000044185_01.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000044185_02.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000044185_03_1.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000044185_04.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000044185_08.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000044185_09.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000044185_11.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000045679_01.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000045679_06.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000045679_07.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000045679_08.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000045679_10.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000045679_11.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260828-mxt_syogai02-000051899.pdf": "circled-number",

  // kounin-civics
  "https://www.mext.go.jp/content/20250410-mxt_syogai02-mext_000037385_04.pdf": "circled-number",
  "https://www.mext.go.jp/content/20250410-mxt_syogai02-mext_000038763_04.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000045679_04.pdf": "circled-number",

  // kounin-geography
  "https://www.mext.go.jp/content/20230602-mxt_syogai02-mext_1411255_04Bchiri.pdf": "circled-number",
  "https://www.mext.go.jp/content/20230703-mxt_syogai02-mext_1411255_chiriA.pdf": "circled-number",
  "https://www.mext.go.jp/content/20230703-mxt_syogai02-mext_1411255_chiri_A.pdf": "circled-number",
  "https://www.mext.go.jp/content/20230703-mxt_syogai02-mext_1411255_chiri_B.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240513-mxt_syogai02-mext_00002452_04b_chiri.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240520-mxt_syogai02-mext_000026003_04a_chiri.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240520-mxt_syogai02-mext_000026003_04b_chiri.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240523-mxt_syogai02-mext_000031286_04a_chiri.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240523-mxt_syogai02-mext_000031286_04b_chiri.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240617-mxt_syogai02-mext_000032680_04chiria.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240617-mxt_syogai02-mext_000032680_04chirib.pdf": "circled-number",
  "https://www.mext.go.jp/content/20241125-mxt_syogai02-mext_000024523_04a_chiri.pdf": "circled-number",
  "https://www.mext.go.jp/content/20250410-mxt_syogai02-mext_000037385_02.pdf": "circled-number",
  "https://www.mext.go.jp/content/20250410-mxt_syogai02-mext_000038763_02.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000045679_02.pdf": "circled-number",

  // kounin-physics
  "https://www.mext.go.jp/content/20230426-mxt_syogai02-mext_1411255_10buturi.pdf": "circled-number",
  "https://www.mext.go.jp/content/20230427-mxt_syogai02-mext_1411255_10buturi.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240513-mxt_syogai02-mext_00002452_10buturi.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240520-mxt_syogai02-mext_000026003_10buturi.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240523-mxt_syogai02-mext_000031286_10buturi.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240617-mxt_syogai02-mext_000032680_10buturi.pdf": "circled-number",
  "https://www.mext.go.jp/content/20250410-mxt_syogai02-mext_000037385_07.pdf": "circled-number",
  "https://www.mext.go.jp/content/20250410-mxt_syogai02-mext_000038763_07.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000044185_07.pdf": "circled-number",

  // kounin-science
  "https://www.mext.go.jp/content/20230426-mxt_syogai02-mext_1411255_09kajin.pdf": "circled-number",
  "https://www.mext.go.jp/content/20230703-mxt_syogai02-mext_1411255_kajin.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240513-mxt_syogai02-mext_00002452_09kajin.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240520-mxt_syogai02-mext_000026003_09kajin.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240523-mxt_syogai02-mext_000031286_09kajin.pdf": "circled-number",
  "https://www.mext.go.jp/content/20240617-mxt_syogai02-mext_000032680_09kajin.pdf": "circled-number",
  "https://www.mext.go.jp/content/20250410-mxt_syogai02-mext_000037385_06.pdf": "circled-number",
  "https://www.mext.go.jp/content/20250410-mxt_syogai02-mext_000038763_06.pdf": "circled-number",
  "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000044185_06.pdf": "circled-number",

  // takken
  "https://www.retio.or.jp/wp-content/uploads/2024/10/H28-q_a.pdf": "number",
  "https://www.retio.or.jp/wp-content/uploads/2024/10/H29-q_a.pdf": "number",
  "https://www.retio.or.jp/wp-content/uploads/2024/10/H30-q_a.pdf": "number",
  "https://www.retio.or.jp/wp-content/uploads/2024/10/R1-q_a.pdf": "number",
  "https://www.retio.or.jp/wp-content/uploads/2024/10/R2-question.pdf": "number",
  "https://www.retio.or.jp/wp-content/uploads/2024/10/R2-question_002.pdf": "number",
  "https://www.retio.or.jp/wp-content/uploads/2024/10/R3-question.pdf": "number",
  "https://www.retio.or.jp/wp-content/uploads/2024/10/R4-q_a.pdf": "number",
  "https://www.retio.or.jp/wp-content/uploads/2024/12/R3-question_002.pdf": "number",
  "https://www.retio.or.jp/wp-content/uploads/2025/03/R5_qestion_answer%E3%80%80.pdf": "number",
  "https://www.retio.or.jp/wp-content/uploads/2025/03/R6_question_answer.pdf": "number",
  "https://www.retio.or.jp/wp-content/uploads/2025/12/R7_question_answer.pdf": "number",
  "https://goukaku.retio.or.jp/exam/pass_2026_1_L2mkgU6Vw4/2026question.pdf": "number",

  // tsushin1
  "https://dobokujira.com/wp-content/uploads/2025/10/R7_1denkitsushin_01_mondaiA.pdf": "parenthesized-number",
  "https://dobokujira.com/wp-content/uploads/2025/10/R7_1denkitsushin_01_mondaiB.pdf": "parenthesized-number",
  "https://www.jctc.jp/wjctcp/wp-content/uploads/2026/09/20260907e_mondaia.pdf": "parenthesized-number",
  "https://www.jctc.jp/wjctcp/wp-content/uploads/2026/09/20260907e_mondaib.pdf": "parenthesized-number",

  // tsushin2
  // The preserved 2025 booklet matches questionSha256 in data/questions/tsushin2/sources.
  "https://www.jctc.jp/wjctcp/wp-content/uploads/2025/11/20251117e_mondaia.pdf": "parenthesized-number",
  "https://www.jctc.jp/wjctcp/wp-content/uploads/2026/06/20260608e_mondai.pdf": "parenthesized-number",
  "https://www.jctc.jp/wjctcp/wp-content/uploads/2026/11/20261116e_mondaia.pdf": "parenthesized-number",

  // zensho-eco-78
  "https://zensho.or.jp/puf/download/exam/pastexam/2024/eco_38_marketing.pdf": "kana",

  // zoen1
  "https://www.jctc.jp/wjctcp/wp-content/uploads/2026/09/20260907z_mondaia.pdf": "parenthesized-number",
  "https://www.jctc.jp/wjctcp/wp-content/uploads/2026/09/20260907z_mondaib.pdf": "parenthesized-number",

  // zoen2
  "https://www.jctc.jp/wjctcp/wp-content/uploads/2026/06/20260608z_mondaia.pdf": "parenthesized-number",
};
