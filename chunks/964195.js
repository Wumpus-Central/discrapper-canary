var i = e(477900),
    l = e(582128),
    a = e(503698),
    r = e.n(a),
    s = e(297161),
    o = e(598748),
    c = e(855986),
    u = e(939249),
    d = e(554830),
    A = e(975460),
    x = e(531913),
    _ = e(633075),
    p = e(851767),
    f = e(917445),
    C = e(146587),
    E = e(374129);
function T(t) {
    var n, e;
    let a,
        { hasWidget: r, isLoadingProfile: s } =
            ((n = t.userId),
            (e = t.widgetApplication),
            (a = (0, c.bG)([p.A], () => p.A.getUserProfile(n))),
            l.useEffect(() => {
                let t = new AbortController();
                return ((0, f.A)(n, void 0, { abortSignal: t.signal }), () => t.abort());
            }, [n]),
            l.useMemo(
                () => ({
                    hasWidget: null != a && null != a.widgets && a.widgets.some((t) => (0, _.E)(t, e?.id)),
                    isLoadingProfile: null == a,
                }),
                [a, e],
            ));
    return s
        ? null
        : (0, i.jsx)(m, {
              className: t.className,
              userId: t.userId,
              widgetApplicationId: t.widgetApplication.id,
              hasWidget: r,
              onClickViewMore: t.onClickViewMore,
          });
}
function m(t) {
    let {
            className: n,
            userId: e,
            widgetApplicationId: l,
            hasWidget: a,
            compactViewMore: c = !1,
            onClickViewMore: A,
        } = t,
        _ = (0, x.A)(e, l),
        p = _.surfaceConfigs[o.m.ACTIVITY_ACCESSORY];
    return null != p && _.hasIdentity
        ? (0, i.jsxs)("div", {
              className: r()(E.kL, n),
              children: [
                  (0, i.jsx)("div", {
                      className: E.Qs,
                      children: (0, i.jsx)(s.kH, { ..._, surface: o.m.ACTIVITY_ACCESSORY, surfaceConfig: p }),
                  }),
                  a &&
                      (0, i.jsx)(u.D, {
                          "aria-label": C.intl.string(C.t["OBCR+p"]),
                          className: r()(E.NO, { [E.O7]: c }),
                          onClick: A,
                          children: (0, i.jsx)(d.ArrowLargeRightIcon, { size: "xxs" }),
                      }),
              ],
          })
        : null;
}
e.d(
    n,
    {},
    {
        A: function (t) {
            let n = (0, A.g)(t.activityApplication);
            return null == n ? null : (0, i.jsx)(T, { ...t, widgetApplication: n });
        },
        F: m,
    },
);
