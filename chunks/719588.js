n.d(l, { A: () => f });
var e = n(582128),
    i = n(260498),
    a = n(733791),
    r = n(314116),
    u = n(858899),
    c = n(233470),
    s = n(258576),
    o = n(792996),
    d = n(167483);
function f(t, l) {
    let n = (0, a.Bs)(t);
    return e.useCallback(() => {
        let e = i.Ay.getProject(t);
        if (null != e && null != n) (0, d.A)({ project: e, target: n, action: "delete" });
        else
            (0, r.A)({
                title: o.intl.formatToPlainString(s.default.CJBhb2, { name: l }),
                subtitle: o.intl.string(s.default["0OmrVn"]),
                confirmText: o.intl.string(o.t.oyYWHE),
                variant: "critical",
                onConfirm: () => {
                    (0, c.K)(t, () => (0, u.P0)({ text: o.intl.string(s.default["0XDHob"]), variant: "critical" }));
                },
            });
    }, [t, l, n]);
}
