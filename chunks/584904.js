var i = e(477900);
e(582128);
var l = e(503698),
    a = e.n(l),
    r = e(890856),
    s = e(688810),
    o = e(183555),
    c = e(100663),
    u = e(946356),
    d = e(939496),
    A = e(518477),
    x = e(996988),
    _ = e(146587),
    p = e(260155);
e.d(
    n,
    {},
    {
        A: function (t) {
            let {
                    children: n,
                    className: e,
                    profileModalScrollTarget: l,
                    onAction: f,
                    onClose: C,
                    "aria-labelledby": E,
                    ref: T,
                    ...m
                } = t,
                { themeType: I } = (0, d.E)(),
                { analyticsLocations: g } = (0, s.Ay)(),
                { context: N } = (0, o.NJ)();
            return I === x.d.MODAL_V2 || N?.userId == null
                ? (0, i.jsx)("article", {
                      "aria-labelledby": E,
                      children: (0, i.jsx)(u.A.Overlay, { ref: T, className: a()(p.Nr, e), ...m, children: n }),
                  })
                : (0, i.jsx)("article", {
                      "aria-labelledby": E,
                      children: (0, i.jsx)(r.s, {
                          className: p.OV,
                          "aria-label": _.intl.string(_.t.pD1L1u),
                          focusProps: { ringTarget: T },
                          onClick: () => {
                              (f?.({ action: "PRESS_CARD" }),
                                  (0, c.openUserProfileModal)({
                                      tabSection: A.RP.ACTIVITY,
                                      sourceAnalyticsLocations: g,
                                      scrollTarget: l,
                                      ...N,
                                  }),
                                  C?.());
                          },
                          children: (0, i.jsx)(u.A.Overlay, { ref: T, className: a()(p.Nr, e), ...m, children: n }),
                      }),
                  });
        },
    },
);
