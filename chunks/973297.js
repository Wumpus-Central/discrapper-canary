n(321073);
var r = n(477900),
    o = n(582128),
    a = n(333007),
    i = n(621466),
    l = n(855986),
    s = n(775121),
    _ = n(46653),
    c = n(385703),
    d = n(485389),
    p = n(162012),
    u = n(799803);
let m = o.lazy(() => Promise.all([n.e(55616), n.e(643239), n.e(883038)]).then(n.bind(n, 913837))),
    g = new Set();
n.d(
    t,
    {},
    {
        A: function () {
            let [e, t] = o.useState(null),
                n = (0, l.bG)([_.default], () => _.default.getId()),
                h = null != e && e === n,
                x = (0, l.bG)([c.A], () => "ready" === c.A.getConfigState()),
                C = o.useRef(null);
            return (o.useEffect(() => {
                function e() {
                    ((C.current = (0, i.vq)(document.activeElement, HTMLElement) ? document.activeElement : null),
                        t(_.default.getId()));
                }
                return (
                    g.add(e),
                    () => {
                        g.delete(e);
                    }
                );
            }, []),
            o.useEffect(() => {
                if (!h || !x) return;
                let e = [],
                    t = document.getElementById("app-mount"),
                    n = document.getElementById("popover-portal"),
                    r = Array.from(document.querySelectorAll("[data-cap-tour-popover], [data-cap-tour-overlay]"));
                function o() {
                    for (let { element: t, inert: n } of e) t.inert = n;
                    e.length = 0;
                }
                function a() {
                    (o(),
                        (n = document.getElementById("popover-portal")),
                        (r = Array.from(document.querySelectorAll("[data-cap-tour-popover], [data-cap-tour-overlay]"))),
                        null != t &&
                            (function t(o) {
                                if (!(o === n || r.includes(o)))
                                    if ((null != n && o.contains(n)) || r.some((e) => o.contains(e)))
                                        for (let e of o.children) (0, i.vq)(e, HTMLElement) && t(e);
                                    else (e.push({ element: o, inert: o.inert }), (o.inert = !0));
                            })(t));
                }
                a();
                let l = new MutationObserver(a);
                return (
                    null != t &&
                        l.observe(t, {
                            childList: !0,
                            subtree: !0,
                            attributes: !0,
                            attributeFilter: ["data-cap-tour-popover", "data-cap-tour-overlay"],
                        }),
                    s.A.disable(),
                    () => {
                        (l.disconnect(),
                            o(),
                            s.A.enable(),
                            C.current?.isConnected === !0 && C.current !== document.body
                                ? C.current.focus()
                                : document.getElementById(p.W)?.focus());
                    }
                );
            }, [h, x]),
            h && x && (0, d.L)())
                ? (0, a.createPortal)(
                      (0, r.jsx)("section", {
                          className: u.f,
                          "aria-label": "Cap Coordinator tour",
                          children: (0, r.jsx)(o.Suspense, {
                              fallback: null,
                              children: (0, r.jsx)(m, { onExit: () => t(null) }),
                          }),
                      }),
                      document.body,
                  )
                : null;
        },
        J: function () {
            if ((0, d.L)() && "ready" === c.A.getConfigState()) for (let e of g) e();
        },
    },
);
