Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(88559),
    i = r(115835),
    a = r(40840),
    o = r(628403);
function s(e) {
    return null != e.text.match(/^-/i);
}
class l extends n.MergingRefiner {
    shouldMergeResults(e, t, r) {
        return !!e.match(/^\s*$/i) && (null != r.text.match(/^[+-]/i) || s(r));
    }
    mergeResults(e, t, r, n) {
        let l = (0, a.parseDuration)(r.text);
        s(r) && (l = (0, o.reverseDuration)(l));
        let u = i.ParsingComponents.createRelativeFromReference(i.ReferenceWithTimezone.fromDate(t.start.date()), l);
        return new i.ParsingResult(t.reference, t.index, `${t.text}${e}${r.text}`, u);
    }
}
t.default = l;
