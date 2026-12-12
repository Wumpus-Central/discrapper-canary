n.d(t, { A: () => ef });
var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(284009),
    l = n.n(s),
    o = n(570138),
    d = n(855986),
    c = n(802516),
    u = n(22363),
    _ = n(825484),
    E = n(707606),
    A = n(573648),
    f = n(793574),
    h = n(688810),
    I = n(235986),
    p = n(25528),
    m = n(655724),
    g = n(82149),
    T = n(734057),
    S = n(287809),
    N = n(874546),
    C = n(90644),
    O = n(61330),
    R = n(73963),
    y = n(663249),
    L = n(43990),
    b = n(522978),
    D = n(417869),
    v = n(146587);
function P(e) {
    let { platform: t, variant: n = "secondary", size: r = "sm", onAction: a, icon: s, ...l } = e;
    return (0, d.bG)([D.A], () => D.A.getAccounts().some((e) => e.type === t.type))
        ? null
        : (0, i.jsx)(L.$, {
              onClick: function () {
                  (a?.(), (0, b.A)({ platformType: t.type, location: "Activity Action" }));
              },
              variant: n,
              size: r,
              icon: s,
              text: v.intl.format(v.t.XWSHTb, { platform: t.name }),
              fullWidth: !0,
              ...l,
          });
}
var M = n(729937),
    U = n(421682),
    w = n(998218);
function G(e) {
    let { activity: t, user: n, variant: r = "secondary", onAction: a, ...s } = e;
    return t?.buttons == null || t.buttons.length < 1
        ? null
        : (0, i.jsx)(i.Fragment, {
              children: t.buttons.map((e, l) =>
                  (0, i.jsx)(
                      L.$,
                      {
                          text: e,
                          variant: r,
                          size: "sm",
                          fullWidth: !0,
                          onClick: () => {
                              (a?.(),
                                  (async function (e, t, n) {
                                      try {
                                          let i = await (0, M.yb)(e, t);
                                          if (i.button_urls.length <= n) return;
                                          let r = i.button_urls[n];
                                          if ("string" != typeof r) return;
                                          let a = w.A.safeParseWithQuery(r);
                                          if (null == a || null == a.protocol || null == a.hostname) return;
                                          (0, U.h)({ href: w.A.format(a), trusted: !1 });
                                      } catch (e) {}
                                  })(t, n.id, l));
                          },
                          ...s,
                      },
                      `customButton-${l}`,
                  ),
              ),
          });
}
var x = n(284525),
    k = n(129095),
    F = n(977997);
let B = function (e) {
    let { guildId: t, channelId: n, variant: r = "active", size: a = "sm", onAction: s, ...l } = e,
        o = (0, d.bG)([F.A], () => F.A.isInChannel(n), [n]);
    return (0, i.jsx)(L.$, {
        variant: r,
        size: a,
        text: v.intl.string(v.t.ZYO5OK),
        disabled: o,
        onClick: function () {
            (s?.(), k.CH(t, n));
        },
        fullWidth: !0,
        ...l,
    });
};
var V = n(626584),
    H = n(55730),
    j = n(652215);
function W(e) {
    let { activity: t, user: n, variant: r = "secondary", onAction: a, ...s } = e;
    return (0, H.A)(t, j.jUm.INSTANCE)
        ? (0, i.jsx)(L.$, {
              text: v.intl.string(v.t.vwl1PK),
              variant: r,
              size: "sm",
              onClick: function () {
                  (a?.(), new V.A("UserActivityActions").log("notify", n.id, t));
              },
              fullWidth: !0,
              ...s,
          })
        : null;
}
var Y = n(607781),
    K = n(866665),
    $ = n(109487),
    z = n(353411);
function X(e) {
    let {
            activity: t,
            user: n,
            source: r,
            size: a = "sm",
            variant: s = "secondary",
            fullWidth: l,
            onAction: o,
            ...d
        } = e,
        { label: c, tooltip: u, loading: _, disabled: E, onClick: A } = (0, z._B)(t, n, r);
    return (0, i.jsx)(K.m, {
        text: u,
        children: (0, i.jsx)(L.$, {
            variant: s,
            size: a,
            icon: $.SpotifyNeutralIcon,
            text: c,
            fullWidth: l,
            onClick: function () {
                (o?.(), A());
            },
            disabled: E,
            loading: _,
            ...d,
        }),
    });
}
function q(e) {
    let { activity: t, user: n, source: r, onAction: a } = e;
    return null != t && (0, H.A)(t, j.jUm.PLAY) && (0, C.A)(t)
        ? (0, i.jsx)(X, { fullWidth: !0, activity: t, user: n, source: r, onAction: a })
        : null;
}
var Q = n(408278),
    Z = n(835723),
    J = n(562153);
function ee(e) {
    let {
            activity: t,
            user: n,
            channelId: r,
            guildId: a,
            source: s,
            size: l = "sm",
            variant: o = "secondary",
            onAction: d,
            ...c
        } = e,
        { tooltip: u, loading: _, disabled: E, onClick: A } = (0, z.J$)(t, n, s, J.Ay.getNickname(a, r, n));
    return (0, i.jsx)(K.m, {
        text: u,
        children: (0, i.jsx)(Q.K, {
            icon: Z.UserPlayIcon,
            size: l,
            variant: o,
            onClick: function () {
                (d?.(), A());
            },
            disabled: E,
            loading: _,
            "aria-label": u ?? t.name,
            ...c,
        }),
    });
}
function et(e) {
    let { activity: t, user: n, guildId: r, channelId: a, source: s, onAction: l } = e;
    return null != t && (0, H.A)(t, j.jUm.SYNC) && (0, C.A)(t)
        ? (0, i.jsx)(ee, {
              size: "sm",
              variant: "secondary",
              user: n,
              activity: t,
              guildId: r ?? void 0,
              channelId: a,
              source: s,
              onAction: l,
          })
        : null;
}
var en = n(648246),
    ei = n(183623),
    er = n(622631),
    ea = n(136969),
    es = n(597798),
    el = n(401843),
    eo = n(711589),
    ed = n(267102),
    ec = n(616356),
    eu = n(203982),
    e_ = n(408399);
function eE(e) {
    let { isCurrentUser: t, applicationStream: n, onAction: r, primaryButton: a } = e,
        s = (0, d.bG)(
            [ec.A],
            () =>
                null != n &&
                ec.A.getAllActiveStreamsForChannel(n.channelId).filter((e) => {
                    let { ownerId: t } = e;
                    return t !== n.ownerId;
                }).length > 0,
        ),
        { actionString: l, canWatch: o, isWatching: c } = (0, eo.K)(n),
        u = (0, ed.aL)();
    function _(e) {
        null != n &&
            (r?.(),
            es.default.selectVoiceChannel(n.channelId),
            c || (0, el.Nl)(n, { forceMultiple: e }),
            u.dispatch(j.jej.POPOUT_CLOSE),
            eu._.dispatch(j.jej.MODAL_CLOSE),
            ea.A.popAll());
    }
    if (null == n) return null;
    let E = s && !c;
    return null == a || E
        ? (0, i.jsxs)("div", {
              className: e_.w,
              children: [
                  a ??
                      (0, i.jsx)(L.$, {
                          size: "sm",
                          variant: c ? "secondary" : "active",
                          icon: ei.ScreenArrowIcon,
                          text: l,
                          disabled: t || c || !o,
                          onClick: () => _(!1),
                          fullWidth: !0,
                      }),
                  E
                      ? (0, i.jsx)(K.m, {
                            text: v.intl.string(v.t.wCrzut),
                            children: (0, i.jsx)(Q.K, {
                                variant: "secondary",
                                size: "sm",
                                icon: er.EyePlusIcon,
                                "aria-label": v.intl.string(v.t.wCrzut),
                                disabled: null != a && !o,
                                onClick: () => {
                                    _(!0);
                                },
                            }),
                        })
                      : null,
              ],
          })
        : a;
}
var eA = n(279954);
let ef = (0, E.A)((e) => {
    let {
            activity: t,
            embeddedActivity: n,
            user: r,
            applicationStream: s,
            className: E,
            guildId: L,
            channelId: b,
            source: D,
            buttonVariant: v,
            type: M,
            onAction: U,
        } = e,
        w = (0, d.bG)([S.default], () => {
            let e = S.default.getCurrentUser();
            return (l()(null != e, "UserActivityActions: currentUser cannot be undefined"), e);
        }),
        k = M === y.O.STREAM_PREVIEW || null != s,
        F = (0, C.A)(t),
        V = F ? I.A.Direction.HORIZONTAL : I.A.Direction.VERTICAL,
        H = (0, d.bG)([T.A], () => (null != b ? T.A.getChannel(b) : null), [b]),
        K = null != H && (0, p.F9)(t),
        $ = t?.application_id,
        z = (0, R.A)($),
        { analyticsLocations: X } = (0, h.Ay)(f.A.VOICE_CHANNEL_ACTIVITY_ACTIONS),
        Q = V === I.A.Direction.VERTICAL;
    return (0, i.jsx)(I.A, {
        grow: 0,
        align: I.A.Align.STRETCH,
        direction: V,
        wrap: Q ? I.A.Wrap.WRAP : I.A.Wrap.NO_WRAP,
        className: a()(E, eA.jx, Q ? eA.Vd : eA.xM),
        children: (function () {
            if (!(0, N.Ay)(t)) {
                let e = null;
                if (
                    ((0, O.A)(t)
                        ? (e = (0, i.jsx)(P, {
                              platform: A.A.get(j.fg2.XBOX),
                              variant: v,
                              onAction: U,
                              icon: c.XboxNeutralIcon,
                          }))
                        : (t?.platform === o.y.PLAYSTATION_4 || t?.platform === o.y.PLAYSTATION_5) &&
                          (e = (0, i.jsx)(P, {
                              variant: v,
                              platform: A.A.get(j.fg2.PLAYSTATION),
                              onAction: U,
                              icon: u.PlaystationNeutralIcon,
                          })),
                    null != e)
                )
                    return null != s
                        ? (0, i.jsx)(eE, {
                              isCurrentUser: w.id === r.id,
                              applicationStream: s,
                              onAction: U,
                              primaryButton: e,
                          })
                        : e;
            }
            if (F) {
                let e = (0, i.jsx)(et, { activity: t, user: r, guildId: L, channelId: b, source: D, onAction: U }),
                    n = (0, i.jsx)(q, { activity: t, user: r, source: D, onAction: U });
                return (0, i.jsxs)(_.e, { size: "sm", fullWidth: !0, children: [n, e] });
            }
            if ((0, g.Cy)(t)) {
                let e = (0, g.UW)(t);
                return null == e
                    ? null
                    : (0, i.jsx)(B, { guildId: e.guildId, channelId: e.channelId, variant: v, onAction: U });
            }
            return k
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(eE, { isCurrentUser: w.id === r.id, applicationStream: s, onAction: U }),
                          z.length > 0
                              ? (0, i.jsx)(Y.A, {
                                    distributorCTAConfigs: z,
                                    applicationId: $ ?? "",
                                    analyticsLocations: X,
                                    buttonVariant: "secondary",
                                })
                              : null,
                      ],
                  })
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          K && (0, i.jsx)(m.B, { userId: r.id, channel: H, onAction: U }),
                          (0, i.jsx)(en.A, { activity: t, variant: K ? "secondary" : v, onAction: U }),
                          (0, i.jsx)(x.A, {
                              activity: t,
                              embeddedActivity: n,
                              user: r,
                              variant: K ? "secondary" : v,
                              onAction: U,
                          }),
                          (0, i.jsx)(W, { activity: t, user: r, variant: K ? "secondary" : v, onAction: U }),
                          (0, i.jsx)(G, { user: r, activity: t, variant: K ? "secondary" : v, onAction: U }),
                          z.length > 0
                              ? (0, i.jsx)(Y.A, {
                                    distributorCTAConfigs: z,
                                    applicationId: $ ?? "",
                                    analyticsLocations: X,
                                    buttonVariant: "secondary",
                                })
                              : null,
                      ],
                  });
        })(),
    });
});
