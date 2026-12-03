var l = a(477900),
    n = a(582128),
    i = a(503698),
    s = a.n(i),
    r = a(566345),
    c = a(195118),
    o = a(208756),
    d = a(31188),
    u = a(916845),
    g = a(627330),
    h = a(489387);
function p(e) {
    let {
            title: t,
            body: a,
            badge: i,
            graphic: p,
            size: x = "md",
            actions: m,
            textLink: j,
            gradientColor: C,
            onRequestClose: v,
            popoverRef: k,
            position: b,
            caretConfig: f,
            scrollBehavior: R,
            trackTargetPosition: S,
            ...q
        } = e,
        w = n.useCallback(
            (e, t) => {
                v?.(t);
            },
            [v],
        ),
        y = n.useCallback(() => {
            v?.("user:explicit");
        }, [v]),
        V = {
            targetElementRef: q.targetElementRef,
            shouldShow: q.shouldShow,
            hasVideo: q.hasVideo,
            position: b,
            caretConfig: f,
            onRequestClose: w,
            gradientColor: C,
            scrollBehavior: R,
            trackTargetPosition: S,
            ...("edge" === q.alignmentStrategy
                ? { alignmentStrategy: "edge", align: q.align }
                : { alignmentStrategy: "trigger-center" }),
        };
    return (0, l.jsx)(c.x, {
        ...V,
        children: (0, l.jsxs)("div", {
            ref: k,
            "data-mana-component": "popover",
            children: [
                (0, l.jsx)(u.q, { onClick: y, variant: null != C ? "color-mix" : void 0 }),
                null != p &&
                    (0, l.jsx)("div", {
                        className: s()(h.graphic, { [h[`graphic--${x}`]]: null != x }),
                        children: (0, l.jsx)(r.v, {
                            ...p,
                            aspectRatio: p.aspectRatio ?? ("sm" === x ? "2/1" : "16/9"),
                        }),
                    }),
                (0, l.jsx)(g.D, { title: t, body: a, badge: i, textLink: j }),
                null != m && m.length > 0 ? (0, l.jsx)(o.Z, { actions: m }) : null,
                (0, l.jsx)(d.F, {}),
            ],
        }),
    });
}
let x = 221552 == a.j ? p : null;
a.d(t, {}, { A: p, h: x });
