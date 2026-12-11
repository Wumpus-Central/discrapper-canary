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
    let {
            id: t,
            messageId: u,
            channelId: m,
            width: x,
            height: p,
            source: C,
            onContextMenu: g,
            children: f,
            kind: I,
        } = e,
        j = i.useRef(null),
        A = (l || (l = n.t(i, 2))).useContext(r.W)?.ref,
        _ = (0, a.bG)([d.A], () => d.A.getSession(t)?.layout, [t]),
        { kind: E, key: y } = C;
    return (
        i.useLayoutEffect(() => {
            let e = j.current;
            null != e &&
                (0, o.MV)({
                    id: t,
                    messageId: u,
                    channelId: m,
                    width: x,
                    height: p,
                    target: e,
                    content: f,
                    kind: I,
                    scrollerRef: A,
                    source: { kind: E, key: y },
                    onContextMenu: g,
                });
        }, [t, u, m, x, p, E, y, g, f, I, A]),
        i.useLayoutEffect(() => {
            let e = j.current;
            return () => {
                null != e && (0, o.Cb)(t, e);
            };
        }, [t]),
        (0, s.jsx)("div", {
            ref: j,
            className: h.aC,
            "data-media-slot-reserved": null != _,
            style: (0, c.ce)(_, "embed" === E),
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
                l = i.useContext(u.Qc),
                a = "iframe" === e.kind && !("moveBefore" in Element.prototype);
            return !t || null != n || null == l || e.disabled || a
                ? e.children
                : (0, s.jsx)(x, { ...e, id: `${l}:${e.id}` });
        },
    },
);
