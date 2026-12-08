let o;
var r = l(582128),
    n = l(806163),
    s = l(855986),
    i = l(114129),
    c = l(442325);
l.d(
    t,
    {},
    {
        A: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "main",
                l = (0, n.W6)(),
                { pathname: a } = (0, n.zy)(),
                u = (0, s.bG)([c.A], () => c.A.getScrollPositionKey(a, t));
            r.useLayoutEffect(() => {
                let t,
                    r = e.current?.getScrollerNode();
                if (null == r) return;
                let n = !(function (e) {
                        let { location: t, action: l } = e;
                        return (
                            t !== o &&
                            ((o = t), t.state?.scrollRestoration ?? (t.state?.restoreSavedScroll === !0 || "POP" === l))
                        );
                    })(l)
                        ? void 0
                        : c.A.getSavedScrollPosition(u),
                    s = n ?? r.scrollTop;
                null != n &&
                    ((r.scrollTop = n),
                    (t = requestAnimationFrame(() => {
                        r.scrollTop = n;
                    })));
                let a = () => {
                    s = r.scrollTop;
                };
                return (
                    r.addEventListener("scroll", a, { passive: !0 }),
                    () => {
                        (r.removeEventListener("scroll", a), null != t && cancelAnimationFrame(t), (0, i.lm)(u, s));
                    }
                );
            }, [l, u, e, t]);
        },
    },
);
