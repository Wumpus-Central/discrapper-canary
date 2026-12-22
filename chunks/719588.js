e.d(l, { A: () => f });
var n = e(582128),
    i = e(260498),
    a = e(733791),
    r = e(314116),
    u = e(858899),
    c = e(233470),
    o = e(215380),
    s = e(146587),
    d = e(167483);
function f(t, l) {
    let e = (0, a.Bs)(t);
    return n.useCallback(() => {
        let n = i.Ay.getProject(t);
        if (null != n && null != e) (0, d.A)({ project: n, target: e, action: "delete" });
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
    }, [t, l, e]);
}
