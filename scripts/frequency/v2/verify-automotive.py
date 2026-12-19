"""Compare two automotive pilot runs using the requirements classified in the newer run."""
import argparse
from collections import Counter
import itertools
import json
from pathlib import Path


def read(root, name):
    return json.loads((root / f"{name}.json").read_text())


def statements(directory):
    rows = read(directory, "statements")
    return {row["id"]: row for entry in rows for row in entry["statements"]}


def membership(groups):
    return {member: i for i, group in enumerate(groups) for member in group}


def inspect(root, exam, requirements):
    directory = root / exam
    corpus = read(directory, "questions")
    evidence = read(directory, "evidence")
    data = read(root / "data", exam)
    original = {q["id"]: q for q in corpus["questions"]}
    extracted = statements(directory)
    exact = membership(evidence["identicalStatements"])
    variants = membership(evidence["statementVariants"])
    repeats = membership(evidence["repeatGroups"])
    results = data["q"]
    errors = {key: [] for key in requirements}
    errors.update({key: [] for key in ("sets", "decisions", "score", "level", "revision")})

    for category, pairs in requirements.items():
        if category == "extraction":
            errors[category].extend(sid for sid in pairs if sid not in extracted)
        elif category == "figure":
            errors[category].extend(sid for sid in pairs if sid in extracted)
        else:
            for a, b in pairs:
                has_pair = a in exact and b in exact
                same = has_pair and exact[a] == exact[b]
                joint = has_pair and variants[a] == variants[b]
                if category == "verbatim":
                    valid = same and joint
                elif category == "opposite":
                    valid = joint and not same and {extracted[a]["truth"], extracted[b]["truth"]} == {0, 1}
                else:
                    valid = not joint and not same
                if not valid:
                    errors[category].append((a, b))

    run_index = {
        run["id"]: i for i, run in enumerate(
            sorted({q["sitting"]["id"]: q["sitting"] for q in original.values()}.values(),
                   key=lambda s: (s["year"], s["id"])))
    }
    weights = [year - data["y"] + 10 for year, label in data["s"]]
    topic_rows = {row["questionId"]: row["topicId"] for row in read(directory, "topic-decisions")}
    topic_membership = {row["topicId"]: i for i, row in enumerate(read(directory, "topics"))}
    def question_runs(ids):
        return {run_index[original[qid]["sitting"]["id"]] for qid in ids}

    a_sets = [set() for _ in data["tg"]]
    for qid, topic in topic_rows.items():
        a_sets[topic_membership[topic]].update(question_runs([qid]))
    c_sets = list(map(question_runs, evidence["repeatGroups"]))
    u_sets = [{run_index[extracted[sid]["sitting"]] for sid in group}
              for group in evidence["identicalStatements"]]
    f_sets = []
    for group in evidence["statementVariants"]:
        pairs = {(run_index[extracted[sid]["sitting"]], extracted[sid]["truth"]) for sid in group}
        known = {i for i, truth in pairs if truth is not None}
        f_sets.append({(i, truth) for i, truth in pairs if truth is not None or i not in known})
    for field, expected in (("tg", a_sets), ("g", c_sets), ("u", u_sets)):
        errors["sets"].extend((field, i) for i, (x, y) in enumerate(zip(data[field], expected, strict=True)) if set(x) != y)
    errors["sets"].extend(("f", i) for i, (x, y) in enumerate(zip(data["f"], f_sets, strict=True)) if set(map(tuple, x)) != y)
    for row in read(directory, "statement-decisions"):
        a, b, label = row["a"], row["b"], row["label"]
        same = a in exact and b in exact and exact[a] == exact[b]
        joint = a in variants and b in variants and variants[a] == variants[b]
        if (label != "different") != joint or (label == "same_statement") != same:
            errors["decisions"].append((a, b, label))
    repeat_decisions = {tuple(sorted((row["a"], row["b"]))): row["label"]
                        for row in read(directory, "repeat-decisions")}
    for group in evidence["repeatGroups"]:
        errors["decisions"].extend((a, b, "C") for a, b in itertools.combinations(sorted(group), 2)
                                    if repeat_decisions.get((a, b)) != "same")

    def weighted(indices):
        return sum(weights[i] for i in indices) if len(indices) > 1 else 0
    for qid, row in results.items():
        q = original[qid]
        if row["si"] != run_index[q["sitting"]["id"]] or row["tg"] != topic_membership[topic_rows[qid]] or row["g"] != repeats[qid]:
            errors["sets"].append(qid)
        expected_b = {}
        for key in set(q["choices"]) | {"イ", "ロ", "ハ", "ニ", "ホ", "ヘ", "ト", "チ"}:
            sid = json.dumps([qid, key], ensure_ascii=False, separators=(",", ":"))
            if sid in extracted:
                expected_b[key] = [exact[sid], variants[sid], extracted[sid]["truth"]]
        if expected_b != {key: parts for key, *parts in row["b"]}:
            errors["sets"].append((qid, "b"))
        denominator = sum(weights[i] for i in data["h"][row["h"]][1])
        A = weighted(a_sets[row["tg"]])
        B = max((weighted({i for i, truth in f_sets[v]}) for _, _, v, _ in row["b"]), default=0)
        C = weighted(c_sets[row["g"]])
        expected = (2 * (100 * A + 200 * B + 400 * C) + denominator) // (2 * denominator)
        if row["p"] != expected:
            errors["score"].append(qid)
        expected_level = data["k"] - sum(expected < cut for cut in data["cuts"]) if data["k"] else None
        if row["l"] != expected_level:
            errors["level"].append(qid)

    scores = sorted((q["p"] for q in results.values()), reverse=True)
    gaps = {i: scores[i-1]-scores[i] for i in range(1, len(scores)) if scores[i-1]-scores[i] >= 2}
    n = len(scores)
    cuts = []
    for size in range(4, 0, -1):
        options = []
        for targets in itertools.combinations((10, 30, 60, 85), size):
            ranges = [[i for i in gaps if 2 * abs(100*i-target*n) <= 15*n] for target in targets]
            for positions in itertools.product(*ranges):
                if all(b-a >= 3 and 100*(b-a) >= 5*n and abs(100*(b-a)-(y-x)*n) <= 10*n
                       for a,b,x,y in zip((0,)+positions, positions+(n,), (0,)+targets, targets+(100,))):
                    options.append((sum((100*i-target*n)**2 for i,target in zip(positions,targets)),
                                    -sum(gaps[i] for i in positions), positions))
        if options:
            cuts = [scores[i-1] for i in min(options)[2]]
            break
    if data["cuts"] != cuts:
        errors["level"].append(("cuts", data["cuts"], cuts))

    manifest = read(directory, "manifest")
    global_entry = next(row for row in read(root / "data", "manifest") if row["exam"] == exam)
    if global_entry != manifest or manifest["revision"] != read(directory,"report")["revision"]:
        errors["revision"].append(exam)
    return errors


def main():
    cli = argparse.ArgumentParser()
    cli.add_argument("before", type=Path)
    cli.add_argument("after", type=Path)
    cli.add_argument("--details", type=Path)
    args = cli.parse_args()
    all_results = {}
    for artifact in sorted((args.after / "data").glob("jidosha-*.json")):
        exam = artifact.stem
        after = args.after / exam
        before_statements = statements(args.before / exam)
        after_statements = statements(after)
        pairs = read(after, "statement-decisions")
        requirements = {
            "verbatim": [(row["a"], row["b"]) for row in pairs if row["priority"] == 110],
            "opposite": [(row["a"], row["b"]) for row in pairs if row["priority"] == 105],
            "condition": [(row["a"], row["b"]) for row in pairs if row["scope"] == "肢の適用条件が異なる"
                          and row["a"] in after_statements and row["b"] in after_statements],
            "extraction": list(after_statements.keys() - before_statements.keys()),
            "figure": [json.dumps([q["questionId"], row["key"]], ensure_ascii=False, separators=(",", ":"))
                       for q in read(after, "statements") for row in q["excluded"]
                       if row["reason"] == "参照図・端子・波形の情報がないと正誤が確定しない"],
        }
        prior = inspect(args.before, exam, requirements)
        current = inspect(args.after, exam, requirements)
        all_results[exam] = {"required": {key: len(value) for key, value in requirements.items()},
                             "before": prior, "after": current}
        print(exam, {key: (len(prior[key]), len(current[key])) for key in current})
    if args.details:
        args.details.write_text(json.dumps(all_results, ensure_ascii=False, indent=2) + "\n")
    totals = Counter()
    for result in all_results.values():
        totals.update({key: len(value) for key, value in result["after"].items()})
    if not all_results or any(totals.values()):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
