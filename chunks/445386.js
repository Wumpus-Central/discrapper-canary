var l,
    s = n(477900),
    i = n(582128),
    a = n(855986),
    r = n(737992),
    o = n(267102),
    u = n(127334),
    d = n(892414),
    c = n(908744),
    m = n(918243),
    h = n(348049),
    x = n(348279),
    p = n(652215),
    C = n(132977);
function f(e) {
    let {
            id: t,
            messageId: o,
            channelId: d,
            width: h,
            height: x,
            source: p,
            onContextMenu: f,
            children: g,
            kind: I,
        } = e,
        A = i.useRef(null),
        j = (l || (l = n.t(i, 2))).useContext(r.W)?.ref,
        _ = (0, a.bG)([c.A], () => c.A.getSession(t)?.layout, [t]),
        { kind: E, key: y } = p;
    return (
        i.useLayoutEffect(() => {
            let e = A.current;
            null != e &&
                (0, u.MV)({
                    id: t,
                    messageId: o,
                    channelId: d,
                    width: h,
                    height: x,
                    target: e,
                    content: g,
                    kind: I,
                    scrollerRef: j,
                    source: { kind: E, key: y },
                    onContextMenu: f,
                });
        }, [t, o, d, h, x, E, y, f, g, I, j]),
        i.useLayoutEffect(() => {
            let e = A.current;
            return () => {
                null != e && (0, u.Cb)(t, e);
            };
        }, [t]),
        (0, s.jsx)("div", {
            ref: A,
            className: C.aC,
            "data-media-slot-reserved": null != _,
            style: (0, m.ce)(_, "embed" === E),
        })
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, x.iL)(),
                n = (0, o.Us)(),
                l = i.useContext(d.zR),
                a = i.useContext(d.Qc);
            return ("iframe" !== e.kind || "moveBefore" in Element.prototype) &&
                t &&
                n === p.BRT.APP &&
                null == l &&
                null != a &&
                !e.disabled
                ? (0, s.jsx)(f, { ...e, id: (0, h.Am)(a, e.id) })
                : e.children;
        },
    },
);
