n(321073);
var l = n(339200);
let r = new WeakMap(),
    i = new WeakMap(),
    a = {
        isMerging: (e) => i.get(e) ?? !0,
        isSaving: (e) => r.get(e) ?? !0,
        withoutMerging(e, t) {
            let n = this.isMerging(e);
            i.set(e, !1);
            try {
                t();
            } finally {
                i.set(e, n);
            }
        },
        withoutSaving(e, t) {
            let n = this.isSaving(e);
            r.set(e, !1);
            try {
                t();
            } finally {
                r.set(e, n);
            }
        },
        withSingleEntry: (e, t) => o(e, "other", !1, t),
        withMergedEntry: (e, t) => o(e, "other", !0, t),
        currentEntry: (e) => (e.history.stack.length > 0 ? e.history.stack[e.history.index] : null),
        insertOrMergeEntry(e, t) {
            let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                l = a.currentEntry(e);
            a.isMerging(e) && l?.mergeable ? this.mergeEntry(e, n) : this.insertEntry(e, t, n);
        },
        insertEntry(e, t) {
            let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                r = arguments.length > 3 ? arguments[3] : void 0,
                i = arguments.length > 4 ? arguments[4] : void 0;
            ((i = i ?? e.selection), (r = r ?? l.VW.richValue(e)));
            let { history: o } = e,
                u = a.currentEntry(e);
            for (
                null != u && (u.mergeable = !1), o.stack.length > 0 && (o.stack.length = o.index + 1);
                o.stack.length >= 250;
            )
                o.stack.shift();
            (o.stack.push({ type: t, mergeable: n, createdAt: Date.now(), value: r, selection: i }),
                (o.index = o.stack.length - 1));
        },
        mergeEntry(e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                { selection: n } = e,
                r = l.VW.richValue(e),
                i = a.currentEntry(e);
            null != i && ((i.value = r), (i.selection = n), t || (i.mergeable = !1));
        },
    };
function o(e, t, n, i) {
    let o = e.children,
        u = e.selection,
        s = a.isSaving(e);
    r.set(e, !1);
    try {
        let r = i();
        return (
            s &&
                (n
                    ? a.mergeEntry(e)
                    : e.children !== o
                      ? a.insertEntry(e, t, !1)
                      : a.isMerging(e) &&
                        null != e.selection &&
                        (null == u || !l.ZF.equals(e.selection, u)) &&
                        a.mergeEntry(e)),
            r
        );
    } finally {
        r.set(e, s);
    }
}
n.d(t, {}, { o: a });
