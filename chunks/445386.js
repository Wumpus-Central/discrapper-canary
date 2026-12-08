var l,
    s = n(477900),
    i = n(582128),
    a = n(855986),
    r = n(737992),
    o = n(127334),
    u = n(892414),
    d = n(908744),
    c = n(918243),
    m = n(348279),
    h = n(132977);
function x(e) {
    let { id: t, messageId: u, channelId: m, width: x, height: p, source: C, onContextMenu: g, children: f } = e,
        I = i.useRef(null),
        j = (l || (l = n.t(i, 2))).useContext(r.W)?.ref,
        A = (0, a.bG)([d.A], () => d.A.getSession(t)?.layout, [t]),
        { kind: _, key: E } = C;
    return (
        i.useLayoutEffect(() => {
            let e = I.current;
            null != e &&
                (0, o.MV)({
                    id: t,
                    messageId: u,
                    channelId: m,
                    width: x,
                    height: p,
                    target: e,
                    content: f,
                    scrollerRef: j,
                    source: { kind: _, key: E },
                    onContextMenu: g,
                });
        }, [t, u, m, x, p, _, E, g, f, j]),
        i.useLayoutEffect(() => {
            let e = I.current;
            return () => {
                null != e && (0, o.Cb)(t, e);
            };
        }, [t]),
        (0, s.jsx)("div", {
            ref: I,
            className: h.aC,
            "data-media-slot-reserved": null != A,
            style: (0, c.ce)(A, "embed" === _),
        })
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, m.iL)(),
                n = i.useContext(u.zR),
                l = i.useContext(u.Qc);
            return !t || null != n || null == l || e.disabled
                ? e.children
                : (0, s.jsx)(x, { ...e, id: `${l}:${e.id}` });
        },
    },
);
