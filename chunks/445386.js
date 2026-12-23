var l,
    s = n(477900),
    i = n(582128),
    a = n(855986),
    r = n(737992),
    o = n(127334),
    u = n(892414),
    d = n(908744),
    c = n(918243),
    m = n(348049),
    h = n(348279),
    x = n(132977);
function p(e) {
    let {
            id: t,
            messageId: u,
            channelId: m,
            width: h,
            height: p,
            source: C,
            onContextMenu: f,
            children: g,
            kind: I,
        } = e,
        A = i.useRef(null),
        j = (l || (l = n.t(i, 2))).useContext(r.W)?.ref,
        _ = (0, a.bG)([d.A], () => d.A.getSession(t)?.layout, [t]),
        { kind: E, key: y } = C;
    return (
        i.useLayoutEffect(() => {
            let e = A.current;
            null != e &&
                (0, o.MV)({
                    id: t,
                    messageId: u,
                    channelId: m,
                    width: h,
                    height: p,
                    target: e,
                    content: g,
                    kind: I,
                    scrollerRef: j,
                    source: { kind: E, key: y },
                    onContextMenu: f,
                });
        }, [t, u, m, h, p, E, y, f, g, I, j]),
        i.useLayoutEffect(() => {
            let e = A.current;
            return () => {
                null != e && (0, o.Cb)(t, e);
            };
        }, [t]),
        (0, s.jsx)("div", {
            ref: A,
            className: x.aC,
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
            let t = (0, h.iL)(),
                n = i.useContext(u.zR),
                l = i.useContext(u.Qc),
                a = "iframe" === e.kind && !("moveBefore" in Element.prototype);
            return !t || null != n || null == l || e.disabled || a
                ? e.children
                : (0, s.jsx)(p, { ...e, id: (0, m.Am)(l, e.id) });
        },
    },
);
