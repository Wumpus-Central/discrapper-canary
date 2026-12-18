function s(e) {
    return e instanceof Error && "QuotaExceededError" === e.name;
}
function n(e) {
    return (
        "CapSync" === e ||
        "CapStateRecovery" === e ||
        "CapLocalStore" === e ||
        e.startsWith("CapLocalRecord:") ||
        e.startsWith("CapLocalPending:")
    );
}
(r(508300),
    r.d(
        t,
        {},
        {
            J4: function (e) {
                let t,
                    r = 0;
                return {
                    ...e,
                    getRaw: (r) => ("CapLocalStore" === r && (t = void 0), e.getRaw(r)),
                    setRaw(s, a) {
                        if (!n(s)) return void e.setRaw(s, a);
                        (null == t || s.startsWith("CapLocalPending:")) &&
                            (function () {
                                for (let s of ((t = new Map()), (r = 0), e.keys()))
                                    if (n(s)) {
                                        let n = e.getRaw(s);
                                        if (null != n) {
                                            let e = 2 * (s.length + n.length);
                                            (t.set(s, e), (r += e));
                                        }
                                    }
                            })();
                        let l = t?.get(s) ?? 0,
                            i = 2 * (s.length + a.length),
                            u = r - l + i;
                        if (n(s) && u > 2097152 && u > r)
                            throw new DOMException("Cap local storage is full", "QuotaExceededError");
                        (e.setRaw(s, a), t?.set(s, i), (r = u));
                    },
                    remove(s) {
                        (e.remove(s), (r -= t?.get(s) ?? 0), t?.delete(s));
                    },
                };
            },
            JY: function (e, t) {
                if (!s(e))
                    return `Cap could not access local storage: ${e instanceof Error ? e.message : "Storage unavailable"}.`;
                try {
                    let e = 0;
                    for (let r of t.keys()) e += 2 * (r.length + (t.getRaw(r)?.length ?? 0));
                    return `Cap's local storage is full (${(e / 1048576).toFixed(1)} MiB used on this origin).`;
                } catch {
                    return "Cap's local storage is full.";
                }
            },
            uL: s,
        },
    ));
