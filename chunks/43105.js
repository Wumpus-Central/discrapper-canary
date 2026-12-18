var n = l(477900),
    a = l(582128),
    i = l(503698),
    s = l.n(i),
    r = l(566345),
    c = l(499462),
    o = l(208756),
    d = l(913183),
    u = l(916845),
    g = l(627330),
    h = l(489387);
function x(e) {
    let {
            title: t,
            body: l,
            badge: i,
            graphic: x,
            size: p = "md",
            actions: m,
            textLink: j,
            gradientColor: C,
            onRequestClose: v,
            popoverRef: k,
            position: b,
            caretConfig: f,
            scrollBehavior: S,
            trackTargetPosition: q,
            ...w
        } = e,
        y = a.useCallback(
            (e, t) => {
                v?.(t);
            },
            [v],
        ),
        R = a.useCallback(() => {
            v?.("user:explicit");
        }, [v]),
        V = {
            targetElementRef: w.targetElementRef,
            shouldShow: w.shouldShow,
            hasVideo: w.hasVideo,
            position: b,
            caretConfig: f,
            onRequestClose: y,
            gradientColor: C,
            scrollBehavior: S,
            trackTargetPosition: q,
            ...("edge" === w.alignmentStrategy
                ? { alignmentStrategy: "edge", align: w.align }
                : { alignmentStrategy: "trigger-center" }),
        };
    return (0, n.jsx)(c.x0, {
        ...V,
        children: (0, n.jsxs)("div", {
            ref: k,
            "data-mana-component": "popover",
            children: [
                (0, n.jsx)(u.q, { onClick: R, variant: null != C ? "color-mix" : void 0 }),
                null != x &&
                    (0, n.jsx)("div", {
                        className: s()(h.graphic, { [h[`graphic--${p}`]]: null != p }),
                        children: (0, n.jsx)(r.v, { ...(0, c.ss)(x, p) }),
                    }),
                (0, n.jsx)(g.D, { title: t, body: l, badge: i, textLink: j }),
                null != m && m.length > 0 ? (0, n.jsx)(o.Z, { actions: m }) : null,
                (0, n.jsx)(d.F, {}),
            ],
        }),
    });
}
let p = 221552 == l.j ? x : null;
l.d(t, {}, { A: x, h: p });
