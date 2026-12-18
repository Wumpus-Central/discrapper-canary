var l = t(477900),
    i = t(582128),
    s = t(503698),
    a = t.n(s),
    r = t(775602),
    o = t(75668);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { children: n, className: t, flashKey: s } = e,
                [c, u] = i.useState(!1),
                [d, g] = i.useState(null),
                m = i.useRef(null),
                A = i.useRef(null);
            return (
                i.useEffect(() => {
                    (u(!0),
                        (m.current = window.setTimeout(() => {
                            u(!1);
                        }, 2e3)));
                    let e =
                        null == A.current || r.Ay.useReducedMotion
                            ? null
                            : (function (e, n) {
                                  let t = e.ownerDocument.defaultView ?? window,
                                      l = !1,
                                      i = -1,
                                      s = null,
                                      a = null,
                                      r = 0,
                                      o = null == t.IntersectionObserver,
                                      c =
                                          null != t.IntersectionObserver
                                              ? new t.IntersectionObserver((e) => {
                                                    o = e[e.length - 1]?.isIntersecting ?? o;
                                                })
                                              : null;
                                  function u() {
                                      ((l = !0), t.cancelAnimationFrame(i), c?.disconnect());
                                  }
                                  return (
                                      c?.observe(e),
                                      (i = t.requestAnimationFrame(function c(d) {
                                          if (l) return;
                                          if (((s ??= d), d - s >= 1e3)) return void u();
                                          let { top: g, left: m } = e.getBoundingClientRect(),
                                              A = null == a || g !== a.top || m !== a.left;
                                          if (((r = o && !A ? r + 1 : 0), (a = { top: g, left: m }), r >= 3)) {
                                              (u(), n());
                                              return;
                                          }
                                          i = t.requestAnimationFrame(c);
                                      })),
                                      u
                                  );
                              })(A.current, () => g(s));
                    return () => {
                        (null != m.current && clearTimeout(m.current), e?.());
                    };
                }, [s]),
                (0, l.jsxs)("div", {
                    ref: A,
                    "data-flash": c,
                    className: a()(o.jl, t),
                    children: [
                        n,
                        (0, l.jsx)("span", { "data-pulse": d === s, className: o.Vv, "aria-hidden": "true" }, s),
                    ],
                })
            );
        },
    },
);
