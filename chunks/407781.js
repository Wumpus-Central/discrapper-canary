var l = n(477900),
    s = n(582128),
    a = n(435558),
    i = n(716365),
    r = n(194486),
    o = n(777511);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { containerDimensions: t, effect: u, onComplete: c } = e,
                d = s.useRef(null);
            return (
                s.useEffect(() => {
                    let e;
                    return (
                        !(async function () {
                            if (null != d.current) {
                                let t = await (async function (e) {
                                        let { animationType: t, animationId: n, url: l, shouldResize: s } = e,
                                            o = i.Bf[t] ?? i.Bf[r.B.BASIC],
                                            u = JSON.parse(
                                                JSON.stringify(null != n && n < o.length ? o[n] : (0, a.sample)(o)),
                                            );
                                        return ((u.assets[0].p = s ? await (0, i.tm)(l) : l), u);
                                    })(u),
                                    { default: l } = await n.e(996382).then(n.t.bind(n, 883885, 23));
                                null != d.current &&
                                    ((e = l.loadAnimation({
                                        container: d.current,
                                        renderer: "svg",
                                        loop: !1,
                                        autoplay: !0,
                                        animationData: t,
                                        rendererSettings: { preserveAspectRatio: "xMidYMax slice" },
                                    })),
                                    u.animationType === r.B.PREMIUM && e.setSpeed(0.8),
                                    e.addEventListener("complete", () => c?.(u.id)));
                            }
                        })(),
                        () => {
                            e?.destroy();
                        }
                    );
                }, [c, u]),
                (0, l.jsx)("div", { className: o.Q, style: { height: t.height, width: t.width }, ref: d })
            );
        },
    },
);
