var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(435558),
    o = n.n(l),
    d = n(866665),
    u = n(834730),
    c = n(140735),
    _ = n(95362),
    E = n(939249),
    f = n(97808),
    A = n(305866),
    h = n(954040),
    I = n(442433),
    p = n(538451),
    m = n(562153),
    g = n(427262),
    T = n(778712),
    S = n(146587),
    N = n(661248);
function C() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : T._3.SIZE_24;
    switch (e) {
        case T._3.SIZE_16:
            return N.nc;
        case T._3.SIZE_20:
            return N.qV;
        case T._3.SIZE_32:
            return N.Hb;
        case T._3.SIZE_24:
        default:
            return N.q1;
    }
}
function O(e) {
    let {
            users: t,
            maxUsers: n,
            guildId: r,
            channelId: a,
            size: l = T._3.SIZE_24,
            shouldShowOverflowCount: u,
            disableUsernameTooltip: c,
        } = e,
        _ = C(l),
        E = u ? n - 1 : Math.min(t.length, n),
        A = E - 1,
        h = o()(t)
            .take(E)
            .map((e, t) => {
                let n = m.Ay.getNickname(r, a, e) ?? g.Ay.getName(e),
                    o = s()(N.my, _, t === A && !u && N.NE),
                    E = (0, i.jsx)(f.eu, { src: e.getAvatarURL(r, (0, T.FT)(l)), size: l, "aria-hidden": !0 });
                return (0, i.jsx)(
                    "li",
                    {
                        className: o,
                        children: c
                            ? (0, i.jsx)("span", { role: "img", "aria-label": n, children: E })
                            : (0, i.jsx)(d.m, {
                                  text: n,
                                  ariaHidden: !0,
                                  children: (0, i.jsx)("span", { role: "img", "aria-label": n, children: E }),
                              }),
                    },
                    e.id,
                );
            })
            .value();
    return (0, i.jsx)("ul", { className: N.HD, children: h });
}
function R(e) {
    let { count: t, textVariant: n, color: r = "interactive-text-default", size: a = T._3.SIZE_24, className: l } = e,
        o = C(a),
        d =
            n ??
            (function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : T._3.SIZE_24;
                switch (e) {
                    case T._3.SIZE_16:
                    case T._3.SIZE_20:
                        return "footnote/semibold";
                    case T._3.SIZE_32:
                        return "body-sm/medium";
                    case T._3.SIZE_24:
                    default:
                        return "body-xs/medium";
                }
            })(a);
    return (0, i.jsxs)(u.E, {
        variant: d,
        color: r,
        className: s()(N.ju, o, l),
        children: [
            (0, i.jsx)(c.A, { children: S.intl.formatToPlainString(S.t.RGr9tj, { count: t }) }),
            (0, i.jsx)("span", { "aria-hidden": !0, children: t > 99 ? ">99" : `+${t}` }),
        ],
    });
}
function y(e) {
    let {
            users: t,
            maxUsers: n,
            guildId: r,
            channelId: a,
            size: s = T._3.SIZE_24,
            overflowCountClassName: l,
            overflowCountColor: o = "interactive-text-default",
            hideOverflowCount: d = !1,
        } = e,
        u = t.length - n,
        c = u > 0 && !d;
    return t.length <= 0
        ? null
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(O, {
                      users: t,
                      maxUsers: n,
                      guildId: r,
                      channelId: a,
                      size: s,
                      shouldShowOverflowCount: c,
                      disableUsernameTooltip: !0,
                  }),
                  c && (0, i.jsx)(R, { count: u + 1, color: o, size: s, className: l }),
              ],
          });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    ref: t,
                    users: a,
                    maxUsers: l,
                    guildId: o,
                    channelId: d,
                    className: u,
                    size: c = T._3.SIZE_24,
                    overflowCountVariant: f,
                    overflowCountColor: g = "interactive-text-default",
                    overflowCountClassName: C,
                    popoutClassName: y,
                    hideOverflowCount: L = !1,
                    disableUsernameTooltip: b = !1,
                    disableUserPopout: D = !1,
                    onClickOverflow: v,
                    onFocusOverflow: P,
                    onUserClick: M,
                    onUserListOpenChange: U,
                    onUserPopoutRequestClose: w,
                    "aria-label": G,
                    "aria-labelledby": x,
                    "aria-hidden": k,
                } = e,
                [F, B] = r.useState(!1),
                V = r.useRef(null),
                H = r.useRef(null),
                j = a.length - l,
                W = j + 1,
                Y = j > 0 && !L && !k,
                K = r.useCallback(() => {
                    ((H.current = null), B(!1), U?.(!1));
                }, [U]),
                $ = r.useCallback(
                    (e) => {
                        ((H.current = e ?? V.current), B(!0), U?.(!0));
                    },
                    [U],
                );
            return (r.useImperativeHandle(t, () => ({ openUserList: $, closeUserList: K }), [$, K]), a.length <= 0)
                ? null
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsxs)("div", {
                              role: "group",
                              "aria-label": G,
                              "aria-labelledby": x,
                              className: s()(u, N.HD),
                              "aria-hidden": k,
                              children: [
                                  (0, i.jsx)(O, {
                                      users: a,
                                      maxUsers: l,
                                      guildId: o,
                                      channelId: d,
                                      size: c,
                                      shouldShowOverflowCount: Y,
                                      disableUsernameTooltip: b,
                                  }),
                                  Y &&
                                      (0, i.jsx)(E.D, {
                                          innerRef: V,
                                          className: N.x6,
                                          onFocus: P,
                                          onClick: (e) => {
                                              (v?.(e), $());
                                          },
                                          "aria-expanded": F,
                                          "aria-label": S.intl.formatToPlainString(S.t.R8Z8Qr, { count: W }),
                                          children: (0, i.jsx)(R, {
                                              count: W,
                                              textVariant: f,
                                              color: "interactive-text-default" === g ? "currentColor" : g,
                                              size: c,
                                              className: C,
                                          }),
                                      }),
                              ],
                          }),
                          F &&
                              (0, i.jsx)(h.Y, {
                                  targetElementRef: H,
                                  renderPopout: () =>
                                      (0, i.jsx)(A.l, {
                                          className: N.XM,
                                          "aria-label": G,
                                          "aria-labelledby": x,
                                          children: (0, i.jsx)(_.Ip, {
                                              className: s()(N.XG, y),
                                              children: a.map((e) =>
                                                  (0, i.jsx)(
                                                      p.A,
                                                      {
                                                          user: e,
                                                          guildId: o,
                                                          channelId: d,
                                                          nick: m.Ay.getNickname(o, d, e),
                                                          disablePopout: "function" == typeof D ? D(e.id) : D,
                                                          onClick: M,
                                                          onPopoutRequestClose: () => {
                                                              w?.();
                                                          },
                                                          onContextMenu: (t) =>
                                                              (0, I.L3)(
                                                                  t,
                                                                  async () => {
                                                                      let { default: t } = await Promise.all([
                                                                          n.e(790484),
                                                                          n.e(463317),
                                                                          n.e(399082),
                                                                          n.e(869316),
                                                                          n.e(723625),
                                                                          n.e(893190),
                                                                          n.e(776273),
                                                                          n.e(482861),
                                                                          n.e(936320),
                                                                          n.e(189673),
                                                                          n.e(797558),
                                                                          n.e(576432),
                                                                          n.e(229787),
                                                                          n.e(451162),
                                                                          n.e(576665),
                                                                          n.e(194667),
                                                                          n.e(825486),
                                                                          n.e(715038),
                                                                          n.e(624198),
                                                                          n.e(60086),
                                                                          n.e(834552),
                                                                          n.e(752516),
                                                                          n.e(856753),
                                                                          n.e(708757),
                                                                          n.e(349644),
                                                                          n.e(854037),
                                                                          n.e(172883),
                                                                          n.e(242204),
                                                                          n.e(169103),
                                                                          n.e(532418),
                                                                      ]).then(n.bind(n, 668569));
                                                                      return (n) =>
                                                                          (0, i.jsx)(t, {
                                                                              ...n,
                                                                              user: e,
                                                                              guildId: o,
                                                                              channelId: d,
                                                                          });
                                                                  },
                                                                  { onClose: () => K() },
                                                              ),
                                                      },
                                                      e.id,
                                                  ),
                                              ),
                                          }),
                                      }),
                                  shouldShow: !0,
                                  position: "bottom",
                                  onRequestClose: K,
                                  children: () => null,
                              }),
                      ],
                  });
        },
        I: function (e) {
            let { className: t, "aria-label": n, "aria-labelledby": r, "aria-hidden": a, ...l } = e;
            return (0, i.jsx)("div", {
                role: "group",
                className: s()(t, N.HD),
                "aria-label": n,
                "aria-labelledby": r,
                "aria-hidden": a,
                children: (0, i.jsx)(y, { ...l }),
            });
        },
    },
);
