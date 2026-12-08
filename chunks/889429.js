var i = n(582128),
    r = n(127334),
    a = n(918243),
    s = n(972150);
n.d(
    t,
    {},
    {
        A: function (e, t, n) {
            let l = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
                { id: o, target: d, node: c, playing: u, scrollerRef: _, layout: E, width: A, height: f } = e,
                h = "embed" === e.source.kind && null != A && null != f,
                [I, p] = i.useState(!0),
                m = i.useRef(void 0);
            return (
                i.useLayoutEffect(() => {
                    let i = u || e.retained,
                        l = i ? (_?.current ?? null) : null;
                    if (i && null == l) {
                        for (let e = d?.parentElement; null != e; e = e.parentElement)
                            if (/(auto|scroll)/.test(getComputedStyle(e).overflowY)) {
                                l = e;
                                break;
                            }
                    }
                    let I = null,
                        g = !1;
                    function T() {
                        if (g || ((I = null), s.BC.isFrozen(c.element))) return;
                        if (null == d || !d.isConnected) return void p(!i);
                        if (null == E && c.element.parentElement === d && null != t) {
                            let e = (0, a.bf)(t);
                            if (e.width > 0 && e.height > 0)
                                if (u) {
                                    let t = m.current ?? e;
                                    (0, r.Ny)(o, { ...t, ...(h && { width: A, height: f }), keepAspectRatio: n });
                                    return;
                                } else m.current = e;
                        }
                        let e = null != E ? d : t;
                        if (null == e) return;
                        let _ = e.getBoundingClientRect(),
                            T = l?.getBoundingClientRect() ?? new DOMRect(0, 0, window.innerWidth, window.innerHeight);
                        p((e) => !i || (0, a.Rz)(e, _, T));
                    }
                    function S() {
                        g || (I ??= requestAnimationFrame(T));
                    }
                    let N = new ResizeObserver(S);
                    return (
                        null != d && N.observe(d),
                        null != t && N.observe(t),
                        i &&
                            (null != l
                                ? (N.observe(l), l.addEventListener("scroll", S))
                                : window.addEventListener("scroll", S, !0),
                            window.addEventListener("resize", S)),
                        T(),
                        () => {
                            ((g = !0),
                                N.disconnect(),
                                i &&
                                    (null != l
                                        ? l.removeEventListener("scroll", S)
                                        : window.removeEventListener("scroll", S, !0),
                                    window.removeEventListener("resize", S)),
                                null != I && cancelAnimationFrame(I));
                        }
                    );
                }, [o, d, c, t, u, e.retained, E, n, _, l, h, A, f]),
                I
            );
        },
    },
);
