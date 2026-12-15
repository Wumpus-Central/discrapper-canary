n.d(l, { A: () => f });
var e = n(582128),
    i = n(260498),
    a = n(733791),
    r = n(314116),
    u = n(858899),
    c = n(233470),
    o = n(258576),
    s = n(146587),
    d = n(167483);
function f(t, l) {
    let n = (0, a.Bs)(t);
    return e.useCallback(() => {
        let e = i.Ay.getProject(t);
        if (null != e && null != n) (0, d.A)({ project: e, target: n, action: "delete" });
        else
            (0, r.A)({
                title: s.intl.formatToPlainString(o.default.CJBhb2, { name: l }),
                subtitle: s.intl.string(o.default["0OmrVn"]),
                confirmText: s.intl.string(s.t.oyYWHE),
                variant: "critical",
                onConfirm: () => {
                    (0, c.K)(t, () => (0, u.P0)({ text: s.intl.string(o.default["0XDHob"]), variant: "critical" }));
                },
            });
    }, [t, l, n]);
}
