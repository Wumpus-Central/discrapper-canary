l(321073);
var t = l(582128),
    u = l(991690),
    r = l(855986),
    i = l(765178),
    a = l(596556),
    s = l(111256),
    o = l(463660),
    f = l(355028),
    p = l(401549),
    m = l(722701),
    c = l(811587),
    d = l(697712),
    h = l(215380),
    g = l(146587);
function b(e, n) {
    let l = e?.id ?? null,
        i = n?.connect ?? !0;
    t.useEffect(() => {
        i && null != l && (0, a.ensureConnection)(l);
    }, [i, l]);
    let h = (0, r.bG)([m.A], () => (null == l ? null : m.A.getPublishStatus(l)), [l]),
        g = (0, r.bG)([p.A], () => (null == l ? null : p.A.getPublishStatus(l)), [l]),
        b = (0, r.bG)([s.A], () => (null == l ? null : s.A.getOrder(l)), [l]),
        C = (0, c.YF)(h, g, e ?? null, null),
        w = C?.views?.views,
        v = h?.previewAppChannels ?? g?.previewAppChannels,
        { interactiveTargets: A, frameTargets: k } = t.useMemo(
            () =>
                (function (e, n, l, t) {
                    if (null == e) return { interactiveTargets: [], frameTargets: [] };
                    let r = [],
                        i = (0, d.IY)(e) || (null != n && n.length > 0),
                        a = (0, d.yr)(e);
                    if ((i && r.push("frame"), a && r.push("bot"), 0 === r.length))
                        return { interactiveTargets: [], frameTargets: [] };
                    let s = [u.U.APP_CHANNEL],
                        o = (0, f.Fd)(r, s, l, n).filter((e) => "frame" === e.mode || "bot" === e.mode),
                        p = (0, f.FO)(o, t).filter((e) => "frame" === e.mode || "bot" === e.mode),
                        m = p.filter((e) => "frame" === e.mode);
                    return { interactiveTargets: p, frameTargets: m };
                })(e, w, v, b),
            [e, w, v, b],
        ),
        F = t.useCallback(
            (e) => {
                if (null == l) return;
                let n = (0, f.aw)(b, e);
                ((0, o.No)(l, n), (0, a.ensureConnection)(l));
            },
            [l, b],
        );
    return { interactiveTargets: A, frameTargets: k, surfaceOrder: b, canReorder: A.length >= 2, saveOrder: F };
}
function C(e, n) {
    if ("bot" === e.mode) return g.intl.string(h.default.aNGe6r);
    if (null != e.view) return e.view.name;
    if (null != e.appChannel) return `#${e.appChannel}`;
    let l = n.trim();
    return "" !== l ? l : (0, f.w4)(e);
}
l.d(
    n,
    {},
    {
        Ay: b,
        CI: function (e) {
            let { interactiveTargets: n, saveOrder: l } = b(e),
                [u, r] = t.useState(null),
                a = t.useMemo(
                    () =>
                        n
                            .map((e) => (0, f.F_)(e))
                            .sort()
                            .join("\0"),
                    [n],
                ),
                s = t.useMemo(() => new Map(n.map((e) => [(0, f.F_)(e), e])), [n]),
                o = null != u && u.signature === a ? u.keys : null,
                p = t.useMemo(() => {
                    if (null == o) return n;
                    let e = [];
                    for (let n of o) {
                        let l = s.get(n);
                        null != l && e.push(l);
                    }
                    return e;
                }, [o, n, s]),
                m = t.useCallback(
                    (n, l) => {
                        let t = p[n],
                            u = (0, f.R)(p, n, l);
                        (r({ signature: a, keys: u.map((e) => (0, f.F_)(e)) }),
                            null != t &&
                                i.O.announce(
                                    g.intl.formatToPlainString(h.default.ycJyGw, {
                                        label: C(t, e.name),
                                        position: l + 1,
                                        total: u.length,
                                    }),
                                    "polite",
                                ));
                    },
                    [a, p, e.name],
                ),
                c = t.useCallback(() => {
                    l(p.map((e) => (0, f.F_)(e)));
                }, [p, l]);
            return { orderedTargets: p, move: m, save: c };
        },
        GK: C,
        vS: function (e, n, l) {
            if (0 === e.length) return null;
            if (null != n) {
                let l = e.find((e) => (0, f.F_)(e) === n);
                if (null != l) return l;
            }
            if (null != l) {
                let n = e.find((e) => e.view?.id === l || e.appChannel === l);
                if (null != n) return n;
            }
            return e[0];
        },
    },
);
