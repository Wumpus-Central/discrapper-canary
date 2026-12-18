var i = n(477900),
    l = n(582128),
    r = n(855986),
    s = n(31728),
    a = n(203982),
    o = n(91242),
    u = n(165610),
    d = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { embedId: t, className: n, style: c, currentWindow: h } = e,
                g = (0, r.bG)([o.A], () => (0, u.ny)(o.A.getMainFrame())),
                f = null != g && g.data.layoutMode === u.y0.FOCUSED ? window : (h ?? window),
                A = l.useRef(null),
                I = l.useCallback(() => {
                    if (null == A.current) return;
                    let e = A.current.getBoundingClientRect();
                    (0, s.I_)(t, e);
                }, [t]);
            l.useLayoutEffect(() => {
                I();
            });
            let m = l.useMemo(
                () =>
                    new ResizeObserver(() => {
                        I();
                    }),
                [I],
            );
            return (
                l.useLayoutEffect(() => {
                    let e = A.current;
                    if (null != e) return (m.observe(e), () => m.unobserve(e));
                }, [m]),
                l.useLayoutEffect(() => {
                    function e() {
                        return I();
                    }
                    function t() {
                        return I();
                    }
                    return (
                        f.addEventListener("scroll", e, !0),
                        f.addEventListener("resize", t),
                        () => {
                            (f.removeEventListener("scroll", e, !0), f.removeEventListener("resize", t));
                        }
                    );
                }, [I, f]),
                l.useLayoutEffect(
                    () => (
                        a._.subscribe(d.jej.MANUAL_IFRAME_RESIZING, I),
                        () => {
                            a._.unsubscribe(d.jej.MANUAL_IFRAME_RESIZING, I);
                        }
                    ),
                    [I],
                ),
                l.useLayoutEffect(
                    () => () => {
                        (0, s.I_)(t, null);
                    },
                    [t],
                ),
                (0, i.jsx)("div", { ref: A, className: n, style: c })
            );
        },
    },
);
