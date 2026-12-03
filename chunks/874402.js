var l = t(477900),
    a = t(582128),
    r = t(503698),
    i = t.n(r),
    s = t(156150),
    o = t(855986),
    d = t(866323),
    u = t(765178),
    c = t(834730),
    m = t(821609),
    g = t(775602),
    f = t(485038);
let x = "data-prevents-popout-dismiss";
t.d(
    n,
    {},
    {
        $: function (e) {
            let {
                    preventsPopoutDismiss: n,
                    isVisible: t,
                    labelId: r,
                    noticeText: h,
                    primaryAction: p,
                    secondaryAction: A,
                    isEmphasized: b = !1,
                    a11yAnnounceOnShow: v,
                    a11yAnnounceOnHide: y,
                } = e,
                j = (0, o.bG)([g.Ay], () => g.Ay.useReducedMotion),
                N = a.useRef(null);
            return (
                a.useEffect(
                    () => () => {
                        null != N.current && clearTimeout(N.current);
                    },
                    [],
                ),
                (0, d.p)(t, {
                    from: { opacity: 0, y: 80 * !j },
                    enter: { opacity: 1, y: 0 },
                    leave: { opacity: 0, y: 80 * !j },
                    onRest: (e, n) => {
                        if (!e.finished) return;
                        let t = n.item ? v : y;
                        (null != N.current && clearTimeout(N.current),
                            null != t
                                ? (N.current = setTimeout(() => {
                                      ((N.current = null), u.O.announce(t));
                                  }, 300))
                                : (N.current = null));
                    },
                })((e, t) =>
                    t
                        ? (0, l.jsx)(s.animated.div, {
                              style: e,
                              children: (0, l.jsxs)("footer", {
                                  ...(!0 === n ? { [x]: "" } : null),
                                  className: i()(f.Qs, { [f.hO]: b }),
                                  "aria-labelledby": r,
                                  children: [
                                      (0, l.jsx)(c.E, {
                                          variant: "body-sm/normal",
                                          color: "none",
                                          id: r,
                                          className: f.ut,
                                          children: h,
                                      }),
                                      (0, l.jsxs)("div", {
                                          className: f.o1,
                                          children: [
                                              (0, l.jsx)(m.$, { variant: "secondary", size: "sm", ...A }),
                                              (0, l.jsx)(m.$, { variant: "primary", size: "sm", ...p }),
                                          ],
                                      }),
                                  ],
                              }),
                          })
                        : null,
                )
            );
        },
        m: x,
    },
);
