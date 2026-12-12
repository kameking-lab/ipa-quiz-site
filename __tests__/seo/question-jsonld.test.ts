import { describe, expect, it } from "vitest";
import { buildQuestionJsonLd, sessionLabel } from "@/lib/seo/question-jsonld";
import type { Question, Session } from "@/lib/questions/types";
import { SHIKA_ISHI_QUESTIONS } from "@/data/questions/shika-ishi";
import { JUDO_SEIFUKUSHI_QUESTIONS } from "@/data/questions/judo-seifukushi";
import { SHINRISHI_QUESTIONS } from "@/data/questions/shinrishi";
import { questionPagePath } from "@/lib/seo/question-url";
import { questionSnippet } from "@/lib/seo/question-meta";
import { practiceCategoryLabel } from "@/lib/questions/practice-session";
const baseQuestion: Question = {
    id: "ap-2024s-am-q1",
    exam: "ap",
    session: "am",
    year: 2024,
    season: "spring",
    qNumber: 1,
    type: "multiple-choice",
    category: "基礎理論",
    topicTags: ["情報量・符号化"],
    difficulty: 3,
    question: "可変長符号化に関する説明として適切なものはどれか。",
    choices: { ア: "選択肢A", イ: "選択肢B", ウ: "選択肢C", エ: "選択肢D" },
    answer: "ウ",
    explanation: "可変長符号化は出現頻度の高いシンボルに短い符号を割り当てる。",
    hasImage: false,
    sourcePdfUrl: "https://www.ipa.go.jp/example.pdf",
    license: "IPA-public"
};
function build(q: Question = baseQuestion) {
    return buildQuestionJsonLd({
        question: q,
        pageUrlAbs: "https://www.kakomon-ai.jp/q/ap/2024-spring/am/q1",
        title: "テストタイトル",
        lastUpdatedISO: "2026-05-23"
    });
}
describe("buildQuestionJsonLd", () => {
    it("models an editorial problem as a LearningResource, never a QAPage", () => {
        const graph = build()["@graph"];
        const types = graph.map((node) => (node as {
            "@type": string;
        })["@type"]);
        expect(types).toEqual(["LearningResource", "BreadcrumbList"]);
        expect(types).not.toContain("QAPage");
    });
    it("nests the real Question and only its published accepted answer", () => {
        const resource = build()["@graph"][0] as {
            hasPart: {
                "@type": string;
                answerCount?: number;
                suggestedAnswer?: unknown;
                acceptedAnswer: {
                    "@type": string;
                    text: string;
                    url: string;
                };
            };
        };
        expect(resource.hasPart["@type"]).toBe("Question");
        expect(resource.hasPart.acceptedAnswer).toMatchObject({
            "@type": "Answer",
            text: "ウ: 選択肢C",
            url: "https://www.kakomon-ai.jp/q/ap/2024-spring/am/q1#explanation"
        });
        expect(resource.hasPart.suggestedAnswer).toBeUndefined();
        expect(resource.hasPart.answerCount).toBeUndefined();
    });
    it("keeps dates, authorship and publisher metadata on the resource", () => {
        const resource = build()["@graph"][0];
        if (!("hasPart" in resource) || !("publisher" in resource))
            throw new Error("Missing learning resource metadata");
        if (!("acceptedAnswer" in resource.hasPart))
            throw new Error("Missing accepted answer");
        const answer = resource.hasPart.acceptedAnswer;
        if (!answer || Array.isArray(answer))
            throw new Error("Expected one published accepted answer");
        expect(resource.dateModified).toBe("2026-05-23T00:00:00+09:00");
        expect(resource.publisher["@id"]).toMatch(/#organization$/);
        expect(resource.publisher.name).toBe("過去問AI");
        expect(resource.publisher.url).toMatch(/^https?:\/\//);
        expect(resource.hasPart.author?.name).toBe("情報処理推進機構 (IPA)");
        expect(resource.creator).toMatchObject({ name: "情報処理推進機構 (IPA)" });
        expect(resource.license).toBe("https://www.ipa.go.jp/shiken/faq.html");
        expect(resource.hasPart).not.toHaveProperty("datePublished");
        expect(resource.hasPart).not.toHaveProperty("dateCreated");
        expect(answer.author.name).toBe("過去問AI");
        expect(answer).not.toHaveProperty("datePublished");
        expect(answer.upvoteCount).toBe(0);
    });
    it("omits unknown or invalid recorded dates instead of inventing publication dates", () => {
        for (const lastUpdatedISO of [undefined, "", "2026-02-30"]) {
            const graph = buildQuestionJsonLd({
                question: baseQuestion,
                pageUrlAbs: "https://www.kakomon-ai.jp/q/ap/2024-spring/am/q1",
                title: "テストタイトル",
                lastUpdatedISO
            })["@graph"];
            const resource = graph[0];
            if (!("hasPart" in resource))
                throw new Error("Missing question");
            expect(resource).not.toHaveProperty("dateModified");
            expect(resource.hasPart).not.toHaveProperty("datePublished");
            expect(resource.hasPart).toHaveProperty("acceptedAnswer");
            expect(resource.hasPart).not.toHaveProperty("acceptedAnswer.datePublished");
        }
    });
    it("keeps the public canonical resource distinct from requested breadcrumb context", () => {
        const canonical = "https://www.kakomon-ai.jp/q/ap/2024-spring/am/q1";
        const requested = "https://www.kakomon-ai.jp/q/ap/2025-spring/am/q1";
        const graph = buildQuestionJsonLd({
            question: baseQuestion,
            pageUrlAbs: canonical,
            requestedPageUrlAbs: requested,
            title: "テストタイトル"
        })["@graph"];
        const resource = graph[0];
        if (!("hasPart" in resource))
            throw new Error("Missing question");
        expect(resource["@id"]).toBe(`${canonical}#learning-resource`);
        expect(resource.url).toBe(canonical);
        expect(resource.isAccessibleForFree).toBe(true);
        expect(resource.hasPart.url).toBe(canonical);
        expect(resource.hasPart).toMatchObject({ acceptedAnswer: { url: `${canonical}#explanation` } });
        const breadcrumbs = graph[1];
        if (!("itemListElement" in breadcrumbs))
            throw new Error("Missing breadcrumbs");
        expect(breadcrumbs.itemListElement.at(-1)?.item).toBe(requested);
        expect(resource).not.toHaveProperty("dateModified");
    });
    it("attributes a published dental question to MHLW without an IPA license URL", () => {
        const dental = SHIKA_ISHI_QUESTIONS[0];
        if (!dental)
            throw new Error("Missing published dental question");
        const resource = buildQuestionJsonLd({
            question: dental,
            pageUrlAbs: "https://www.kakomon-ai.jp/q/" + dental.exam + "/" + dental.year + "-" + dental.season + "/" + dental.session + "/q" + dental.qNumber,
            title: "Dental exam question",
            lastUpdatedISO: "2026-10-11"
        })["@graph"][0] as {
            hasPart: {
                author: {
                    name: string;
                    url: string;
                };
            };
            license?: string;
        };
        expect(resource.hasPart.author).toMatchObject({
            name: "厚生労働省",
            url: "https://www.mhlw.go.jp/"
        });
        expect(resource.license).toBeUndefined();
        expect(JSON.stringify(resource)).not.toContain("https://www.ipa.go.jp/shiken/faq.html");
    });
    it("attributes the published shinrishi questions to JCCPP with its official terms", () => {
        expect(SHINRISHI_QUESTIONS).toHaveLength(769);
        const expectedAuthor = {
            "@type": "Organization",
            name: "一般財団法人公認心理師試験研修センター",
            url: "https://www.jccpp.or.jp/"
        };
        for (const question of SHINRISHI_QUESTIONS) {
            const jsonLd = buildQuestionJsonLd({
                question,
                pageUrlAbs: `https://www.kakomon-ai.jp${questionPagePath(question)}`,
                title: "公認心理師試験"
            });
            const resource = jsonLd["@graph"][0];
            if (!("hasPart" in resource))
                throw new Error(`Missing learning resource: ${question.id}`);
            expect(resource.hasPart.author, question.id).toEqual(expectedAuthor);
            expect(resource.creator, question.id).toEqual(expectedAuthor);
            expect(resource.license, question.id).toBe("https://www.jccpp.or.jp/policy.html");
            const serialized = JSON.stringify(jsonLd);
            expect(serialized, question.id).not.toContain("ipa.go.jp");
            expect(serialized, question.id).not.toContain("情報処理推進機構");
        }
    });
    it("attributes a published judo question to ZAIJUSEI without inventing a license", () => {
        const judo = JUDO_SEIFUKUSHI_QUESTIONS[0];
        if (!judo)
            throw new Error("Missing published judo question");
        const resource = buildQuestionJsonLd({
            question: judo,
            pageUrlAbs: `https://www.kakomon-ai.jp/q/${judo.exam}/${judo.year}-${judo.season}/${judo.session}/q${judo.qNumber}`,
            title: "Judo exam question",
            lastUpdatedISO: "2026-10-11"
        })["@graph"][0] as {
            hasPart: {
                author: {
                    name: string;
                    url: string;
                };
            };
            creator: {
                name: string;
                url: string;
            };
            license?: string;
        };
        const expectedAuthor = {
            name: "公益財団法人柔道整復研修試験財団",
            url: "https://www.zaijusei.com/"
        };
        expect(resource.hasPart.author).toMatchObject(expectedAuthor);
        expect(resource.creator).toMatchObject(expectedAuthor);
        expect(resource.license).toBeUndefined();
        expect(JSON.stringify(resource)).not.toContain("https://www.ipa.go.jp/shiken/faq.html");
    });
});
describe("sessionLabel", () => {
    it("maps known sessions to Japanese labels", () => {
        expect(sessionLabel("am")).toBe("午前");
        expect(sessionLabel("am2")).toBe("午前II");
        expect(sessionLabel("kamoku-b")).toBe("科目B");
    });
    it("falls back to upper-cased input for unknown sessions", () => {
        expect(sessionLabel("xyz")).toBe("XYZ");
    });
    it("uses the official engineering and radio subject labels", () => {
        expect(sessionLabel("kiso", "gijutsushi1-kikai")).toBe("基礎科目");
        expect(sessionLabel("ippan", "gijutsushi1-kikai")).toBe("適性科目");
        expect(sessionLabel("kikai", "gijutsushi1-kikai")).toBe("専門科目");
        expect(sessionLabel("kiso", "general3")).toBe("無線工学の基礎");
        expect(practiceCategoryLabel("basis", "gijutsushi1-kikai")).toBe("基礎科目");
        const snippet = questionSnippet({ ...baseQuestion, exam: "gijutsushi1-kikai", session: "kiso", category: "basis" });
        expect(snippet).toContain("基礎科目");
        expect(snippet).not.toContain("basis");
    });
    it("maps every Session union member to a real label", () => {
        const SESSION_PRESENCE: Record<Session, true> = {
            "zensho-bido-jitsugi-1": true,
            "zensho-bido-jitsugi-2": true,
            "zensho-bido-jitsugi-3": true,
            "zensho-bido-sokudo-1": true,
            "zensho-bido-sokudo-2": true,
            "zensho-bido-sokudo-3": true,
            "zensho-calc-2-ordinary": true,
            "zensho-info-grade-3-practical": true,
            "zensho-info-business-2-practical": true,
            "zensho-info-business-2": true,
            "kinzai-kojin": true,
            "kinzai-chusho": true,
            "kinzai-seiho": true,
            "kinzai-sonpo": true,
            "kinzai-hoken": true,
            "gakka-butsuri": true,
            "gakka-eigo": true,
            "gakka-sugaku": true,
            "kiso-special": true,
            "senmon-butsuri": true,
            "senmon-digital": true,
            "senmon-doboku": true,
            "senmon-kagaku": true,
            "senmon-kenchiku": true,
            "senmon-kikai": true,
            "senmon-nogaku": true,
            "senmon-noson": true,
            "senmon-ringaku": true,
            "senmon-gijutsu": true,
            "kiso-i": true,
            "kiso-ii": true,
            "gaikokugo": true,
            "kadai-taiou": true,
            "kyoshoku-chuko": true,
            "kyoshoku-sho": true,
            "kyotsu-koko": true,
            "psychology": true,
            "senmon-b": true,
            "senmon-chu-shakai": true,
            "senmon-ko-eigo": true,
            "senmon-ko-ongaku": true,
            "senmon-ko-seikei": true,
            "senmon-shakai": true,
            "senmon-shogakko-eigo": true,
            "senmon-sugaku": true,
            "senmon-koko-hotai": true,
            "senmon-koko-ongaku": true,
            "senmon-koko-bijutsu": true,
            "senmon-koko-shodo": true,
            "senmon-koko-eigo": true,
            "senmon-koko-joho": true,
            "senmon-koko-kokugo": true,
            "senmon-koko-yougo": true,
            "senmon-koko-katei": true,
            "senmon-koko-nogyo": true,
            "senmon-koko-sugaku": true,
            "senmon-koko-rika": true,
            "senmon-koko-komin": true,
            "senmon-koko-chireki": true,
            "senmon-tokushi": true,
            "senmon-katei": true,
            "senmon-bijutsu": true,
            "senmon-ongaku": true,
            "senmon-kokugo": true,
            "senmon-chu-gijutsu": true,
            "senmon-hotai": true,
            "senmon-eigo": true,
            "senmon-eiyou": true,
            "senmon-yougo": true,
            "senmon-rika": true,
            "senmon-youchien": true,
            "senmon-chuko-kokugo": true,
            "senmon-chuko-shakai": true,
            "senmon-chuko-sugaku": true,
            "senmon-chuko-rika": true,
            "senmon-chuko-ongaku": true,
            "senmon-chuko-bijutsu": true,
            "senmon-chuko-hotai": true,
            "senmon-chuko-katei": true,
            "senmon-chuko-eigo": true,
            "senmon-koko-kogyo": true,
            "senmon-koko-shogyo": true,
            "tekisei": true,
            "shokumotsu-2": true,
            "shokumotsu-pre1": true,
            "shokumotsu-old3": true,
            "shokumotsu-old2": true,
            "pc-practical-1": true,
            "pc-practical-2": true,
            "pc-practical-3": true,
            "keisan-1": true,
            "keisan-2": true,
            "keisan-3": true,
            "keisan-4": true,
            "joho-hardware": true,
            "joho-programming": true,
            "joho-level2": true,
            "joho-level3": true,
            "katei-old3": true,
            "katei-old2": true,
            "kokunai": true,
            "kaigai": true,
            "kaigai-jitsumu": true,
            "dekyo-analog1": true,
            "dekyo-analog2": true,
            "dekyo-digital1": true,
            "dekyo-digital2": true,
            "dekyo-general": true,
            "eigo": true,
            "eikaiwa": true,
            "eigo-hikki": true,
            "eigo-kaiwa": true,
            "kogai-soron": true,
            "baijin-funjin": true,
            "osui-shori": true,
            "dekyo-digital": true,
            "dekyo-analog": true,
"yakkan": true,"jitsumu": true,"patent": true,"design": true,"trademark": true,"treaty": true,"copyright": true,"dokugeki-ippan": true,"dokugeki-nougyou": true,"dokugeki-tokutei": true,"gakka-I": true,"gakka-II": true,"gakka-III": true,"gakka-IV": true, "khk-ax": true, "khk-ay": true, "khk-az": true, "khk-bx": true, "khk-by": true, "khk-bz": true, "khk-cx": true, "khk-cy": true, "khk-cz": true, "khk-dx": true, "khk-dy": true, "khk-dz": true,  keikaku: true, "kankyo-setsubi": true, kozo: true, sekou: true,  gakushiki: true,
            "jken-basic": true, "jken-programming": true, "jken-design": true,
            gyosei: true, kanri: true, kansa: true,
            hoan: true,
            wagashi: true, yogashi: true, seipan: true,
            am: true,
            am1: true,
            am2: true,
            pm: true,
            pm1: true,
            pm2: true,
            "kamoku-a": true,
            "kamoku-b": true,
            gakka: true,
            rousai: true,
            koyou: true,
            kenpo: true,
            kounen: true,
            kokunen: true,
            ippan: true,
            sentaku: true,
            required: true,
            theory: true,
            practical: true,
            riron: true,
            denryoku: true,
            kikai: true,
            houki: true,
            kogaku: true,
            hoki: true,
            tiri: true,
            kiso: true,
            "kogaku-a": true,
            "kogaku-b": true,
            "mondai-a": true,
            "mondai-b": true,
            "mondai-c": true,
            "mondai-d": true,
            kyotsu: true,
            senmon: true,
            "hoiku-genri": true,
            "kyoiku-genri": true,
            "shakaiteki-yougo": true,
            "kodomo-katei-fukushi": true,
            "shakai-fukushi": true,
            "hoiku-shinrigaku": true,
            "kodomo-hoken": true,
            "kodomo-shokueiyou": true,
            "hoiku-jisshu-riron": true,
            keizai: true,
            zaimu: true,
            kigyo: true,
            unei: true,
            "keiei-houmu": true,
            "keiei-joho": true,
            "chusho-seisaku": true,
            "gas-law": true,
            "gas-basic": true,
            "gas-technology": true,
            "measurement-basic": true,
            "measurement-mass": true,
            "measurement-chemistry": true,
            "measurement-concentration": true,
            "measurement-physics": true,
            "measurement-sound": true,
            "measurement-management": true,
            "kenki-type1": true,
            "kenki-type2": true,
            "kenki-type3": true,
            "kenki-type4": true,
            "kenki-type5": true,
            "kenki-type6": true,
            constitution: true, "civil-law": true, "criminal-law": true, "admin-law": true,
            "commercial-law": true, "civil-procedure": true, "criminal-procedure": true,
            "tsukan-law": true, "customs-law": true, "tsukan-practical": true,
            "cfp-risk": true,
    "reading": true,
    "writing": true,
    "listening": true,
    "eju-biology": true,
    "eju-chemistry": true,
    "eju-physics": true,
    "eju-math-2": true,
    "eju-math-1": true,
    "eju-math-common": true,
    "zensho-english-grade-3": true,
    "zensho-info-pro2": true,
    "zensho-calc-2-business": true,
    "zensho-calc-1-ordinary": true,
    "zensho-calc-3-business": true,
    "mondai-e": true,
    "zensho-boki-2-commercial": true,
    "suken-9": true,
    "suken-grade7": true,
    "suken-grade-6": true,
    "jken-business": true,
    "special-a": true,
    "chigaku-kiso": true,
    "kokyo": true,
    "zensho-boki-100-grade-1-accounting": true,
    "zensho-info-programming-2": true,
    "programming-1": true,
    "zensho-calc-grade-3-ordinary": true,
    "zensho-calc-grade-1-business": true,
    "suken-grade-8": true,
    "suken-grade-2-first": true,
    "mondai-f": true,
    "special-b": true,
};
        for (const session of Object.keys(SESSION_PRESENCE) as Session[]) {
            expect(sessionLabel(session)).not.toBe(session.toUpperCase());
        }
    });
});
describe("LQ4B source metadata", () => {
    it.each([
        ["kisho", "JMBSC-permission-required", "https://www.jmbsc.or.jp/"],
        ["kenchiku-setsubishi", "JAEIC-permission-required", "https://www.jaeic.or.jp/"],
    ] as const)("attributes %s to its original institution", (exam, license, url) => {
        const resource = build({ ...baseQuestion, exam, license, sourcePdfUrl: `${url}example.pdf` })["@graph"][0];
        if (!("hasPart" in resource))
            throw new Error("Missing question resource");
        expect(resource.hasPart.author?.url).toBe(url);
        expect(resource).not.toHaveProperty("license");
        expect(JSON.stringify(resource)).not.toContain("https://www.ipa.go.jp/");
    });
    it("uses weather subject labels in question metadata", () => {
        expect(sessionLabel("ippan", "kisho")).toBe("\u5b66\u79d1\u4e00\u822c");
        expect(sessionLabel("senmon", "kisho")).toBe("\u5b66\u79d1\u5c02\u9580");
    });
});
