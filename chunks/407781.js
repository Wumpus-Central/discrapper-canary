var i = n(477900),
    r = n(582128),
    a = n(435558),
    s = n(716365),
    l = n(194486),
    o = n(777511);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { containerDimensions: t, effect: d, onComplete: c } = e,
                u = r.useRef(null);
            return (
                r.useEffect(() => {
                    let e;
                    return (
                        !(async function () {
                            if (null != u.current) {
                                let t = await (async function (e) {
                                        let { animationType: t, animationId: n, url: i, shouldResize: r } = e,
                                            o = s.Bf[t] ?? s.Bf[l.B.BASIC],
                                            d = JSON.parse(
                                                JSON.stringify(null != n && n < o.length ? o[n] : (0, a.sample)(o)),
                                            );
                                        return ((d.assets[0].p = r ? await (0, s.tm)(i) : i), d);
                                    })(d),
                                    { default: i } = await n.e(996382).then(n.t.bind(n, 883885, 23));
                                null != u.current &&
                                    ((e = i.loadAnimation({
                                        container: u.current,
                                        renderer: "svg",
                                        loop: !1,
                                        autoplay: !0,
                                        animationData: t,
                                        rendererSettings: { preserveAspectRatio: "xMidYMax slice" },
                                    })),
                                    d.animationType === l.B.PREMIUM && e.setSpeed(0.8),
                                    e.addEventListener("complete", () => c?.(d.id)));
                            }
                        })(),
                        () => {
                            e?.destroy();
                        }
                    );
                }, [c, d]),
                (0, i.jsx)("div", { className: o.Q, style: { height: t.height, width: t.width }, ref: u })
            );
        },
    },
);
