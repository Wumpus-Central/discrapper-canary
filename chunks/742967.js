var s = n(477900),
    r = n(582128),
    a = n(855986),
    o = n(775602),
    c = n(607470);
n.d(
    t,
    {},
    {
        x: function (e) {
            let { className: t, animationState: n = "on", staticAsset: l, webmAsset: u, assetAltText: i } = e,
                d = (0, a.bG)([o.Ay], () => o.Ay.useReducedMotion),
                [f, p] = (0, r.useState)(!1),
                m = (0, r.useRef)(null),
                v = !d && ("on" === n || ("on_hover" === n && f));
            (0, r.useEffect)(() => {
                null !== m.current && (v ? m.current.play() : ((m.current.currentTime = 0), m.current.pause()));
            }, [v]);
            let b = (0, r.useMemo)(
                    () =>
                        (0, s.jsxs)(c.A, {
                            className: t,
                            autoPlay: !0,
                            loop: !0,
                            ref: m,
                            children: [
                                (0, s.jsx)("source", { src: u, type: "video/webm" }),
                                (0, s.jsx)("img", { src: l, className: t, alt: i }),
                            ],
                        }),
                    [t, l, u, i],
                ),
                A = (0, r.useMemo)(
                    () => (d && null != l ? (0, s.jsx)("img", { src: l, className: t, alt: i }) : b),
                    [t, l, i, d, b],
                );
            return (0, s.jsx)("div", {
                onMouseEnter: "on_hover" === n ? () => p(!0) : void 0,
                onMouseLeave: "on_hover" === n ? () => p(!1) : void 0,
                children: A,
            });
        },
    },
);
