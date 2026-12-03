var o = r(477900),
    u = r(582128),
    n = r(855986),
    c = r(775602),
    t = r(607470);
r.d(
    s,
    {},
    {
        x: function (e) {
            let { className: s, animationState: r = "on", staticAsset: a, webmAsset: l, assetAltText: i } = e,
                d = (0, n.bG)([c.Ay], () => c.Ay.useReducedMotion),
                [p, h] = (0, u.useState)(!1),
                m = (0, u.useRef)(null),
                v = !d && ("on" === r || ("on_hover" === r && p));
            (0, u.useEffect)(() => {
                null !== m.current && (v ? m.current.play() : ((m.current.currentTime = 0), m.current.pause()));
            }, [v]);
            let x = (0, u.useMemo)(
                    () =>
                        (0, o.jsxs)(t.A, {
                            className: s,
                            autoPlay: !0,
                            loop: !0,
                            ref: m,
                            children: [
                                (0, o.jsx)("source", { src: l, type: "video/webm" }),
                                (0, o.jsx)("img", { src: a, className: s, alt: i }),
                            ],
                        }),
                    [s, a, l, i],
                ),
                f = (0, u.useMemo)(
                    () => (d && null != a ? (0, o.jsx)("img", { src: a, className: s, alt: i }) : x),
                    [s, a, i, d, x],
                );
            return (0, o.jsx)("div", {
                onMouseEnter: "on_hover" === r ? () => h(!0) : void 0,
                onMouseLeave: "on_hover" === r ? () => h(!1) : void 0,
                children: f,
            });
        },
    },
);
