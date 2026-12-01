var n = r(547993),
    i = r(829904),
    a = r(811390),
    o = r(582128);
r.d(
    t,
    {},
    {
        n: function (e, t) {
            let { collection: r, onLoadMore: s, scrollOffset: l = 1, direction: u = "end" } = e,
                c = (0, o.useRef)(null),
                d = (0, i.J)((e) => {
                    for (let t of e) t.isIntersecting && s && s();
                });
            (0, a.N)(() => {
                if (t.current) {
                    let e = 100 * l,
                        r = "start" === u ? `${e}% 0px 0px 0px` : `0px ${e}% ${e}% ${e}%`;
                    ((c.current = new IntersectionObserver(d, { root: (0, n.m)(t?.current), rootMargin: r })),
                        c.current.observe(t.current));
                }
                return () => {
                    c.current && c.current.disconnect();
                };
            }, [r, t, l, u]);
        },
    },
);
