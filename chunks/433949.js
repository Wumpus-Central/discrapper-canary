let n;
var a = r(477900),
    i = r(582128),
    o = r(866665),
    l = r(834730);
let s = new Set();
r.d(
    t,
    {},
    {
        A: function (e) {
            let { children: t, ...r } = e,
                c = i.useRef(null),
                [d, u] = i.useState(!1);
            return (
                i.useEffect(() => {
                    let e = c.current;
                    if (null == e) return;
                    let t = !0,
                        r = { element: e, apply: u },
                        a = () => {
                            t &&
                                (s.add(r),
                                null == n &&
                                    (n = requestAnimationFrame(() => {
                                        n = void 0;
                                        let e = [...s].map((e) => {
                                            let { element: t, apply: r } = e;
                                            return {
                                                apply: r,
                                                truncated:
                                                    t.scrollWidth > t.clientWidth ||
                                                    t.scrollHeight > t.clientHeight + 1,
                                            };
                                        });
                                        for (let { apply: t, truncated: r } of (s.clear(), e)) t(r);
                                    })));
                        };
                    (a(),
                        null != document.fonts &&
                            (async function () {
                                (await document.fonts.ready, a());
                            })());
                    let i = new ResizeObserver(a);
                    return (
                        i.observe(e),
                        () => {
                            ((t = !1),
                                i.disconnect(),
                                s.delete(r),
                                0 === s.size && null != n && (cancelAnimationFrame(n), (n = void 0)));
                        }
                    );
                }, [t]),
                (0, a.jsx)(o.m, { text: d ? t : void 0, children: (0, a.jsx)(l.E, { ...r, ref: c, children: t }) })
            );
        },
    },
);
