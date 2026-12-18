n.d(t, { mK: () => w, DU: () => L, W4: () => x, LK: () => C, Gl: () => b });
var r = n(582128),
    u = n(855986),
    a = n(964167),
    l = n(587895),
    i = n(197184),
    c = n(625180),
    o = n(91242),
    d = n(326843),
    f = n(409397),
    A = n(869146),
    y = n(976860),
    p = n(964404),
    s = n(309010),
    h = n(111534),
    P = n(327152),
    g = n(260498),
    m = n(566870),
    I = n(754027),
    E = n(333807),
    M = n(165610);
let F = 588245 != n.j ? [o.A, p.Ay, s.Ay, l.A, g.Ay, h.A, A.A] : null;
function w(e, t) {
    let n =
        (0, I.Q5)(e.surface) &&
        (0, E.A)(e.applicationId) &&
        h.A.getBuilderPreviewApplicationId() !== e.applicationId &&
        (0, I.Vt)(e.applicationId) === e.id;
    return (
        (!!n || !!(0, m.A)(e)) &&
        !!(0, d.A)(e, p.Ay) &&
        o.A.getMainFrame()?.id !== e.id &&
        null == (0, f.A)(e) &&
        (n || t || s.Ay.getChannelId() !== (0, i.A)(e.surface))
    );
}
function S(e) {
    return (0, y.JK)().listen(e);
}
function v() {
    return r.useSyncExternalStore(S, a.rm);
}
function L() {
    let e = v();
    return (0, u.yK)(
        F,
        () =>
            o.A.getAllFrames()
                .filter((t) => w(t, e))
                .map((e) => e.id),
        [e],
    );
}
function C(e) {
    let t = v();
    return (0, u.bG)(F, () => {
        let n = o.A.getFrame(e);
        return null != n && w(n, t);
    }, [e, t]);
}
function b(e) {
    let t = (0, P.L1)(e);
    return (0, u.bG)(
        [o.A],
        () => {
            var n;
            let r;
            return (
                null == t &&
                ((n = o.A.getFrame(e)),
                null != (r = (0, M.ny)(n)) && r.data.pictureInPictureInteractive && r.data.layoutMode === M.y0.PIP)
            );
        },
        [e, t],
    );
}
function k(e) {
    let t = (0, M.ny)(o.A.getFrame(e));
    null != t && t.data.layoutMode !== M.y0.PIP && c.A.updateFrameLayoutMode({ frameId: e, layoutMode: M.y0.PIP });
}
function K(e) {
    let t = (0, M.ny)(o.A.getFrame(e));
    null != t && t.data.layoutMode === M.y0.PIP && c.A.updateFrameLayoutMode({ frameId: e, layoutMode: M.y0.FOCUSED });
}
function x(e) {
    let t = (0, P.B6)(),
        n = r.useMemo(() => e.filter((e) => !t.has(e)), [e, t]),
        u = r.useRef([]);
    (r.useEffect(() => {
        let e = u.current;
        (e.filter((e) => !n.includes(e)).forEach(K), n.filter((t) => !e.includes(t)).forEach(k), (u.current = n));
    }, [n]),
        r.useEffect(
            () => () => {
                (u.current.forEach(K), (u.current = []));
            },
            [],
        ));
}
