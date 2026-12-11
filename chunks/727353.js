var a = n(477900);
n(582128);
var e = n(503698),
    i = n.n(e),
    c = n(855986),
    r = n(834730),
    d = n(939249),
    t = n(302959),
    o = n(961272),
    m = n(587895),
    u = n(402216),
    x = n(12351),
    h = n(769015),
    N = n(860447),
    j = n(329554),
    A = n(711589),
    p = n(59127),
    E = n(652215),
    v = n(146587),
    I = n(417979);
n.d(
    s,
    {},
    {
        P: function (l) {
            let {
                    stream: s,
                    streamActivity: n,
                    user: e,
                    onWatchStream: c,
                    onAction: m,
                    showHeader: x = !1,
                    wrapperClassName: h,
                } = l,
                { actionString: E, canWatch: y, channel: g } = (0, A.K)(s);
            return null == g
                ? null
                : (0, a.jsxs)("div", {
                      className: i()(I.yt, h),
                      children: [
                          x &&
                              (0, a.jsx)(N.A, {
                                  accessory: (0, a.jsx)(u.Ay, { size: u.ed.SMALL }),
                                  children: v.intl.string(v.t["HV97U/"]),
                              }),
                          null != c
                              ? (0, a.jsxs)(d.D, {
                                    onClick: c,
                                    className: I.GE,
                                    children: [
                                        (0, a.jsx)(p.A, { className: I.oz, stream: s }),
                                        y
                                            ? (0, a.jsx)("div", {
                                                  className: I.xD,
                                                  children: (0, a.jsx)(r.E, {
                                                      variant: "body-sm/normal",
                                                      color: "none",
                                                      className: I.ON,
                                                      children: E,
                                                  }),
                                              })
                                            : null,
                                    ],
                                })
                              : (0, a.jsxs)("div", {
                                    className: I.GE,
                                    children: [
                                        (0, a.jsx)(p.A, { className: I.oz, stream: s }),
                                        y
                                            ? (0, a.jsx)("div", {
                                                  className: I.xD,
                                                  children: (0, a.jsx)(r.E, {
                                                      variant: "body-sm/normal",
                                                      color: "none",
                                                      className: I.ON,
                                                      children: E,
                                                  }),
                                              })
                                            : null,
                                    ],
                                }),
                          (0, a.jsx)("div", {
                              className: I.JN,
                              children:
                                  null != n
                                      ? (0, a.jsx)(j.A, {
                                            showHeader: !1,
                                            presenceActivity: n,
                                            userId: e.id,
                                            channel: g,
                                            applicationStream: s,
                                            onAction: m,
                                        })
                                      : (0, a.jsx)(o.A, {
                                            type: t.M.STREAM_PREVIEW,
                                            applicationStream: s,
                                            user: e,
                                            guildId: s.guildId,
                                            channelId: s.channelId,
                                            className: I.lx,
                                            onAction: m,
                                        }),
                          }),
                      ],
                  });
        },
        Z: function (l) {
            let {
                    stream: s,
                    streamActivity: n,
                    streamApplication: e,
                    user: u,
                    onWatchStream: N,
                    onAction: j,
                    showHeader: y = !1,
                    hideTip: g = !1,
                    className: _,
                } = l,
                { actionString: R, canWatch: b } = (0, A.K)(s),
                P = (0, c.bG)(
                    [m.A],
                    () => {
                        if (null != e) {
                            if (null != e.id) return m.A.getApplication(e.id);
                            else if (null != e.name) return m.A.getApplicationByName(e.name);
                        }
                        return null;
                    },
                    [e],
                ),
                M =
                    null != n && null != n.name
                        ? v.intl.formatToPlainString(v.t["4CQq9Q"], { name: n.name })
                        : v.intl.string(v.t["Jpkr/q"]),
                O = (0, a.jsxs)(a.Fragment, {
                    children: [
                        y &&
                            (0, a.jsxs)("div", {
                                className: I.WG,
                                children: [
                                    null != P && (0, a.jsx)(h.A, { game: P, className: I.lK }),
                                    (0, a.jsx)(r.E, {
                                        variant: "body-xs/semibold",
                                        color: "currentColor",
                                        children: M,
                                    }),
                                ],
                            }),
                        null != N
                            ? (0, a.jsxs)(d.D, {
                                  onClick: N,
                                  className: I.i1,
                                  children: [
                                      (0, a.jsx)(p.A, { className: I.oz, stream: s }),
                                      b
                                          ? (0, a.jsx)("div", {
                                                className: I.xD,
                                                children: (0, a.jsx)(r.E, {
                                                    variant: "body-sm/normal",
                                                    color: "none",
                                                    className: I.ON,
                                                    children: R,
                                                }),
                                            })
                                          : null,
                                  ],
                              })
                            : (0, a.jsxs)("div", {
                                  className: I.i1,
                                  children: [
                                      (0, a.jsx)(p.A, { className: I.oz, stream: s }),
                                      b
                                          ? (0, a.jsx)("div", {
                                                className: I.xD,
                                                children: (0, a.jsx)(r.E, {
                                                    variant: "body-sm/normal",
                                                    color: "none",
                                                    className: I.ON,
                                                    children: R,
                                                }),
                                            })
                                          : null,
                                  ],
                              }),
                        (0, a.jsxs)("div", {
                            className: I.rf,
                            children: [
                                null != n
                                    ? (0, a.jsx)(t.A, {
                                          hideHeader: !0,
                                          type: t.M.STREAM_PREVIEW,
                                          activity: n,
                                          user: u,
                                          guildId: s.guildId,
                                          channelId: s.channelId,
                                          analyticsParams: {
                                              location: {
                                                  page: E.liQ.GO_LIVE_MODAL,
                                                  section: E.JJy.STREAM_VIEWER_POPOUT,
                                              },
                                          },
                                          onAction: j,
                                      })
                                    : (0, a.jsx)(o.A, {
                                          type: t.M.STREAM_PREVIEW,
                                          applicationStream: s,
                                          user: u,
                                          guildId: s.guildId,
                                          channelId: s.channelId,
                                          className: I.lx,
                                          onAction: j,
                                      }),
                                !g &&
                                    (0, a.jsx)(x.A, {
                                        type: x.A.Types.INLINE,
                                        className: I.PP,
                                        children: __OVERLAY__ ? v.intl.string(v.t.YRdw70) : v.intl.string(v.t.CCTgbF),
                                    }),
                            ],
                        }),
                    ],
                });
            return (0, a.jsx)("div", {
                className: I.yt,
                children: (0, a.jsx)("div", { className: i()(I.Rh, _), children: O }),
            });
        },
    },
);
