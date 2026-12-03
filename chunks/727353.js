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
    p = n(607407),
    E = n(652215),
    I = n(792996),
    v = n(417979);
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
                { actionString: E, canWatch: g, channel: y } = (0, A.K)(s);
            return null == y
                ? null
                : (0, a.jsxs)("div", {
                      className: i()(v.yt, h),
                      children: [
                          x &&
                              (0, a.jsx)(N.A, {
                                  accessory: (0, a.jsx)(u.Ay, { size: u.ed.SMALL }),
                                  children: I.intl.string(I.t["HV97U/"]),
                              }),
                          null != c
                              ? (0, a.jsxs)(d.D, {
                                    onClick: c,
                                    className: v.GE,
                                    children: [
                                        (0, a.jsx)(p.A, { className: v.oz, stream: s, noImage: !0 }),
                                        g
                                            ? (0, a.jsx)("div", {
                                                  className: v.xD,
                                                  children: (0, a.jsx)(r.E, {
                                                      variant: "body-sm/normal",
                                                      color: "none",
                                                      className: v.ON,
                                                      children: E,
                                                  }),
                                              })
                                            : null,
                                    ],
                                })
                              : (0, a.jsxs)("div", {
                                    className: v.GE,
                                    children: [
                                        (0, a.jsx)(p.A, { className: v.oz, stream: s, noImage: !0 }),
                                        g
                                            ? (0, a.jsx)("div", {
                                                  className: v.xD,
                                                  children: (0, a.jsx)(r.E, {
                                                      variant: "body-sm/normal",
                                                      color: "none",
                                                      className: v.ON,
                                                      children: E,
                                                  }),
                                              })
                                            : null,
                                    ],
                                }),
                          (0, a.jsx)("div", {
                              className: v.JN,
                              children:
                                  null != n
                                      ? (0, a.jsx)(j.A, {
                                            showHeader: !1,
                                            presenceActivity: n,
                                            userId: e.id,
                                            channel: y,
                                            applicationStream: s,
                                            onAction: m,
                                        })
                                      : (0, a.jsx)(o.A, {
                                            type: t.M.STREAM_PREVIEW,
                                            applicationStream: s,
                                            user: e,
                                            guildId: s.guildId,
                                            channelId: s.channelId,
                                            className: v.lx,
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
                    showHeader: g = !1,
                    hideTip: y = !1,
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
                        ? I.intl.formatToPlainString(I.t["4CQq9Q"], { name: n.name })
                        : I.intl.string(I.t["Jpkr/q"]),
                O = (0, a.jsxs)(a.Fragment, {
                    children: [
                        g &&
                            (0, a.jsxs)("div", {
                                className: v.WG,
                                children: [
                                    null != P && (0, a.jsx)(h.A, { game: P, className: v.lK }),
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
                                  className: v.i1,
                                  children: [
                                      (0, a.jsx)(p.A, { className: v.oz, stream: s }),
                                      b
                                          ? (0, a.jsx)("div", {
                                                className: v.xD,
                                                children: (0, a.jsx)(r.E, {
                                                    variant: "body-sm/normal",
                                                    color: "none",
                                                    className: v.ON,
                                                    children: R,
                                                }),
                                            })
                                          : null,
                                  ],
                              })
                            : (0, a.jsxs)("div", {
                                  className: v.i1,
                                  children: [
                                      (0, a.jsx)(p.A, { className: v.oz, stream: s }),
                                      b
                                          ? (0, a.jsx)("div", {
                                                className: v.xD,
                                                children: (0, a.jsx)(r.E, {
                                                    variant: "body-sm/normal",
                                                    color: "none",
                                                    className: v.ON,
                                                    children: R,
                                                }),
                                            })
                                          : null,
                                  ],
                              }),
                        (0, a.jsxs)("div", {
                            className: v.rf,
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
                                          className: v.lx,
                                          onAction: j,
                                      }),
                                !y &&
                                    (0, a.jsx)(x.A, {
                                        type: x.A.Types.INLINE,
                                        className: v.PP,
                                        children: __OVERLAY__ ? I.intl.string(I.t.YRdw70) : I.intl.string(I.t.CCTgbF),
                                    }),
                            ],
                        }),
                    ],
                });
            return (0, a.jsx)("div", {
                className: v.yt,
                children: (0, a.jsx)("div", { className: i()(v.Rh, _), children: O }),
            });
        },
    },
);
