Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(88559),
    i = r(115835),
    a = r(474726),
    o = r(628403);
function s(e) {
    return null != e.text.match(/\s+(prima|dal)$/i);
}
class l extends n.MergingRefiner {
    patternBetween() {
        return /^\s*$/i;
    }
    shouldMergeResults(e, t, r) {
        return (
            !!e.match(this.patternBetween()) &&
            (!!s(t) || null != t.text.match(/\s+(dopo|dal|fino)$/i)) &&
            !!r.start.get("day") &&
            !!r.start.get("month") &&
            !!r.start.get("year")
        );
    }
    mergeResults(e, t, r) {
        let n = (0, a.parseDuration)(t.text);
        s(t) && (n = (0, o.reverseDuration)(n));
        let l = i.ParsingComponents.createRelativeFromReference(i.ReferenceWithTimezone.fromDate(r.start.date()), n);
        return new i.ParsingResult(r.reference, t.index, `${t.text}${e}${r.text}`, l);
    }
}
t.default = l;
