var i = n(196765),
    r = n(314116),
    a = n(146587),
    s = n(636107);
let l = (0, i.v)(() => ({ attempts: new Map() }));
function o(e) {
    l.setState((t) => {
        if (!t.attempts.has(e)) return t;
        let n = new Map(t.attempts);
        return (n.delete(e), { attempts: n });
    });
}
n.d(
    t,
    {},
    {
        Fj: function (e, t) {
            l.setState((n) => {
                let i = n.attempts.get(e);
                return null == i ? n : { attempts: new Map(n.attempts).set(e, { ...i, progress: t }) };
            });
        },
        Ib: function (e) {
            return l((t) => t.attempts.get(e)?.progress);
        },
        _V: function (e) {
            (l.getState().attempts.get(e)?.controller.abort(), o(e));
        },
        cG: o,
        vQ: function (e) {
            return (
                l.getState().attempts.size > 0 &&
                ((0, r.A)({
                    title: a.intl.string(s.default.PqpqTp),
                    subtitle: a.intl.string(s.default.ByJmnc),
                    confirmText: a.intl.string(a.t["ETE/oC"]),
                    cancelText: a.intl.string(a.t["3ilveh"]),
                    onConfirm: () => {
                        for (let e of l.getState().attempts.values()) e.controller.abort();
                        (l.setState({ attempts: new Map() }), e());
                    },
                }),
                !0)
            );
        },
        yf: function (e, t) {
            l.setState((n) => ({ attempts: new Map(n.attempts).set(e, { controller: t, progress: 0 }) }));
        },
    },
);
