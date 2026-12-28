var r = n(582128),
    u = n(855986),
    a = n(964167),
    l = n(587895),
    c = n(197184),
    o = n(625180),
    i = n(91242),
    d = n(326843),
    f = n(409397),
    A = n(869146),
    p = n(976860),
    y = n(964404),
    s = n(309010),
    I = n(245179),
    m = n(111534),
    P = n(573083),
    g = n(260498),
    E = n(263150),
    h = n(566870),
    F = n(165610);
let M = 588245 != n.j ? [i.A, y.Ay, s.Ay, l.A, g.Ay, m.A, I.A, A.A] : null;
function S(e, t) {
    let n = (0, E.tX)(e);
    return (
        (!!n || !!(0, h.A)(e)) &&
        !!(0, d.A)(e, y.Ay) &&
        i.A.getMainFrame()?.id !== e.id &&
        null == (0, f.A)(e) &&
        (n || t || s.Ay.getChannelId() !== (0, c.A)(e.surface))
    );
}
function v(e) {
    return (0, p.JK)().listen(e);
}
function w() {
    return r.useSyncExternalStore(v, a.rm);
}
let j = 0;
function C(e) {
    return (0, P.W3)(() => {
        ((j += 1), e());
    });
}
function b() {
    return r.useSyncExternalStore(C, () => j);
}
function k(e) {
    let t = (0, F.ny)(i.A.getFrame(e));
    null != t && t.data.layoutMode !== F.y0.PIP && o.A.updateFrameLayoutMode({ frameId: e, layoutMode: F.y0.PIP });
}
function K(e) {
    let t = (0, F.ny)(i.A.getFrame(e));
    null != t && t.data.layoutMode === F.y0.PIP && o.A.updateFrameLayoutMode({ frameId: e, layoutMode: F.y0.FOCUSED });
}
n.d(
    t,
    {},
    {
        DU: function () {
            let e = w(),
                t = b(),
                n = (0, E.om)();
            return (0, u.yK)(
                M,
                () =>
                    i.A.getAllFrames()
                        .filter((t) => S(t, e))
                        .map((e) => e.id),
                [e, t, n],
            );
        },
        Gl: function (e) {
            return (0, u.bG)(
                [i.A],
                () => {
                    var t;
                    let n;
                    return (
                        (t = i.A.getFrame(e)),
                        null != (n = (0, F.ny)(t)) &&
                            n.data.pictureInPictureInteractive &&
                            n.data.layoutMode === F.y0.PIP
                    );
                },
                [e],
            );
        },
        LK: function (e) {
            let t = w(),
                n = b(),
                r = (0, E.om)();
            return (0, u.bG)(M, () => {
                let n = i.A.getFrame(e);
                return null != n && S(n, t);
            }, [e, t, n, r]);
        },
        W4: function (e) {
            let t = r.useRef([]);
            (r.useEffect(() => {
                let n = t.current;
                (n.filter((t) => !e.includes(t)).forEach(K),
                    e.filter((e) => !n.includes(e)).forEach(k),
                    (t.current = e));
            }, [e]),
                r.useEffect(
                    () => () => {
                        (t.current.forEach(K), (t.current = []));
                    },
                    [],
                ));
        },
        mK: S,
    },
);
