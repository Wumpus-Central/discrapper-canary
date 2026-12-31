var r = n(582128),
    u = n(855986),
    a = n(964167),
    l = n(587895),
    o = n(197184),
    c = n(625180),
    i = n(91242),
    d = n(326843),
    f = n(409397),
    p = n(869146),
    A = n(976860),
    s = n(964404),
    y = n(309010),
    I = n(179509),
    m = n(111534),
    E = n(573083),
    g = n(260498),
    h = n(263150),
    P = n(566870),
    F = n(165610);
let M = 588245 != n.j ? [i.A, s.Ay, y.Ay, l.A, g.Ay, m.A, I.A, p.A] : null;
function S(e, t) {
    let n = (0, h.tX)(e);
    return (
        (!!n || !!(0, P.A)(e)) &&
        !!(0, d.A)(e, s.Ay) &&
        i.A.getMainFrame()?.id !== e.id &&
        null == (0, f.A)(e) &&
        (n || t || y.Ay.getChannelId() !== (0, o.A)(e.surface))
    );
}
function w(e) {
    return (0, A.JK)().listen(e);
}
function j() {
    return r.useSyncExternalStore(w, a.rm);
}
let C = 0;
function k(e) {
    return (0, E.W3)(() => {
        ((C += 1), e());
    });
}
function v() {
    return r.useSyncExternalStore(k, () => C);
}
function K(e) {
    let t = (0, F.ny)(i.A.getFrame(e));
    null != t && t.data.layoutMode !== F.y0.PIP && c.A.updateFrameLayoutMode({ frameId: e, layoutMode: F.y0.PIP });
}
function L(e) {
    let t = (0, F.ny)(i.A.getFrame(e));
    null != t && t.data.layoutMode === F.y0.PIP && c.A.updateFrameLayoutMode({ frameId: e, layoutMode: F.y0.FOCUSED });
}
n.d(
    t,
    {},
    {
        DU: function () {
            let e = j(),
                t = v(),
                n = (0, h.om)();
            return (0, u.yK)(
                M,
                () =>
                    i.A.getAllFrames()
                        .filter((t) => S(t, e))
                        .map((e) => e.id),
                [e, t, n],
            );
        },
        LK: function (e) {
            let t = j(),
                n = v(),
                r = (0, h.om)();
            return (0, u.bG)(M, () => {
                let n = i.A.getFrame(e);
                return null != n && S(n, t);
            }, [e, t, n, r]);
        },
        W4: function (e) {
            let t = r.useRef([]);
            (r.useEffect(() => {
                let n = t.current;
                (n.filter((t) => !e.includes(t)).forEach(L),
                    e.filter((e) => !n.includes(e)).forEach(K),
                    (t.current = e));
            }, [e]),
                r.useEffect(
                    () => () => {
                        (t.current.forEach(L), (t.current = []));
                    },
                    [],
                ));
        },
        mK: S,
    },
);
