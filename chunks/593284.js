var i = n(477900),
    r = n(582128),
    a = n(435558),
    s = n.n(a),
    l = n(317097),
    o = n(855986),
    d = n(473193),
    u = n(95362),
    c = n(545442),
    _ = n(954040),
    E = n(442433),
    f = n(148480),
    A = n(964486),
    h = n(775602),
    I = n(793574),
    p = n(688810),
    m = n(282006),
    g = n(485947),
    T = n(386784),
    S = n(545868),
    N = n(332173),
    C = n(650620),
    O = n(176201),
    R = n(676608),
    y = n(342296),
    L = n(260509),
    b = n(734057),
    D = n(696451),
    v = n(317525),
    P = n(71393),
    M = n(287809),
    U = n(427262),
    w = n(146587),
    G = n(165648),
    x = n(778724);
function k(e) {
    let { member: t, guildId: a, channelId: s, role: l } = e,
        d = r.useRef(null),
        u = (0, o.bG)([P.A], () => P.A.getGuild(a)?.ownerId, [a]),
        c = (0, o.bG)([M.default], () => M.default.getUser(t.userId), [t.userId]),
        _ = (0, o.bG)([b.A], () => b.A.getChannel(s), [s]);
    return null == c || null == _
        ? null
        : (0, i.jsx)(
              y.A,
              {
                  targetElementRef: d,
                  userId: t.userId,
                  guildId: a,
                  channelId: s,
                  roleId: l.id,
                  spacing: 14,
                  children: (e, r) => {
                      let { isShown: s } = r;
                      return (0, i.jsx)(
                          f.A,
                          {
                              ref: d,
                              selected: s,
                              colorString: t.colorString,
                              colorStrings: t.colorStrings,
                              colorRoleName: l.name,
                              user: c,
                              isOwner: t.userId === u,
                              nick: t.nick,
                              premiumSince: null == t.premiumSince ? null : new Date(t.premiumSince),
                              channel: _,
                              guildId: a,
                              onContextMenu: (e) => {
                                  (0, E.L3)(e, async () => {
                                      let { default: e } = await Promise.all([
                                          n.e(323208),
                                          n.e(147119),
                                          n.e(876400),
                                          n.e(24312),
                                          n.e(622936),
                                          n.e(216947),
                                          n.e(463317),
                                          n.e(676081),
                                          n.e(399082),
                                          n.e(869316),
                                          n.e(723625),
                                          n.e(713708),
                                          n.e(893190),
                                          n.e(21921),
                                          n.e(123216),
                                          n.e(676418),
                                          n.e(592028),
                                          n.e(425906),
                                          n.e(571210),
                                          n.e(166495),
                                          n.e(182408),
                                          n.e(482861),
                                          n.e(88342),
                                          n.e(189673),
                                          n.e(311802),
                                          n.e(698965),
                                          n.e(936320),
                                          n.e(797558),
                                          n.e(576432),
                                          n.e(538887),
                                          n.e(229787),
                                          n.e(451162),
                                          n.e(235313),
                                          n.e(576665),
                                          n.e(41991),
                                          n.e(729012),
                                          n.e(366931),
                                          n.e(454625),
                                          n.e(371133),
                                          n.e(579245),
                                          n.e(680986),
                                          n.e(715038),
                                          n.e(624198),
                                          n.e(939171),
                                          n.e(194667),
                                          n.e(752516),
                                          n.e(830221),
                                          n.e(825486),
                                          n.e(245996),
                                          n.e(144472),
                                          n.e(700792),
                                          n.e(60086),
                                          n.e(552172),
                                          n.e(86169),
                                          n.e(834552),
                                          n.e(493014),
                                          n.e(993103),
                                          n.e(856753),
                                          n.e(175938),
                                          n.e(529422),
                                          n.e(823427),
                                          n.e(649520),
                                          n.e(242204),
                                          n.e(468783),
                                          n.e(708757),
                                          n.e(309291),
                                          n.e(495861),
                                          n.e(307059),
                                          n.e(349644),
                                          n.e(854037),
                                          n.e(522261),
                                          n.e(678195),
                                          n.e(885533),
                                          n.e(343116),
                                          n.e(470314),
                                          n.e(774021),
                                          n.e(70515),
                                          n.e(404524),
                                          n.e(654148),
                                          n.e(666939),
                                          n.e(324240),
                                          n.e(304866),
                                          n.e(281165),
                                          n.e(184841),
                                      ]).then(n.bind(n, 107632));
                                      return (t) =>
                                          (0, i.jsx)(e, { ...t, user: c, guildId: a, channel: _, showMediaItems: !0 });
                                  });
                              },
                              ...e,
                          },
                          t.userId,
                      );
                  },
              },
              t.userId,
          );
}
function F(e) {
    let { popoutProps: t, roleId: n, guildId: a, channelId: l } = e,
        c = r.useRef(null);
    ((0, A.Ay)(() => {
        t.setPopoutRef?.(c.current);
    }),
        (0, A.l0)(() => {
            t.setPopoutRef?.(null);
        }));
    let _ = (0, T.A)(a),
        E = (0, o.bG)(
            [P.A],
            () => {
                let e = P.A.getGuild(a);
                return null == e ? null : (0, L.af)(e);
            },
            [a],
        ),
        f = (0, o.yK)(
            [D.Ay, M.default],
            () => {
                let e = D.Ay.getMembers(a),
                    t = null == n || n === E ? e : e.filter((e) => e.roles.includes(n));
                return s()(t)
                    .filter((e) => null != M.default.getUser(e.userId))
                    .sortBy((e) => e.nick ?? U.Ay.getName(M.default.getUser(e.userId)))
                    .value();
            },
            [a, n, E],
        ),
        h = (0, o.bG)(
            [v.A],
            () => {
                let e = n ?? E;
                return null == e ? null : v.A.getRole(a, e);
            },
            [a, n, E],
        ),
        I = null == n ? null : _?.[n],
        p = r.useMemo(
            () =>
                null != h
                    ? f.map((e) => (0, i.jsx)(k, { member: e, guildId: a, channelId: l, role: h }, e.userId))
                    : [],
            [l, a, h, f],
        );
    return null == h
        ? null
        : (0, i.jsx)(d.C.Provider, {
              value: void 0,
              children: (0, i.jsx)("div", {
                  className: G.qm,
                  ref: c,
                  ...t,
                  children: (0, i.jsxs)(u.Ip, {
                      className: G.bY,
                      children: [
                          (0, i.jsx)(m.Y, { id: n, guildId: a, title: h.name, count: I, className: G.sd }),
                          p,
                          null == I || I <= p.length
                              ? null
                              : (0, i.jsx)(g.A, {
                                    className: G.sd,
                                    children: w.intl.formatToPlainString(w.t["9oMmZC"], { count: I - p.length }),
                                }),
                      ],
                  }),
              }),
          });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { roleId: t, channelId: n, roleName: a, guildId: s, children: d, inlinePreview: u = !1 } = e,
                { analyticsLocations: E } = (0, p.Ay)(I.A.ROLE_MENTION),
                f = (0, C.A)(s, t),
                A = (0, o.bG)([h.Ay], () => h.Ay.roleStyle),
                m = (0, o.bG)([v.A], () => (null == s || null == t ? null : v.A.getRole(s, t))),
                g = (0, R.jV)(s, m),
                T = !u && null != m && !(0, O.Qv)(m),
                y = T && "dot" === A,
                L = T && "username" === A,
                b = g && null != m ? m.colorStrings : null,
                D = r.useRef(null);
            function P(e) {
                return (0, i.jsxs)(N.A, {
                    ref: D,
                    className: G.Dz,
                    color: L ? m.color : null,
                    roleColors: L ? b : null,
                    ...e,
                    onContextMenu: u ? void 0 : f,
                    children: [
                        y &&
                            null != m.color &&
                            (0, i.jsx)(c.W, {
                                color: (0, l.Hl)(m.color),
                                colors: b,
                                className: x.m,
                                background: !1,
                                tooltip: !1,
                            }),
                        d,
                    ],
                });
            }
            return u || null == n || null == s || (null == t && "@everyone" !== a)
                ? (0, i.jsx)(p.f5, { value: E, children: P() })
                : (0, i.jsx)(p.f5, {
                      value: E,
                      children: (0, i.jsx)(_.Y, {
                          targetElementRef: D,
                          preload: async () => {
                              null != t && (await (0, S.a)(s, t));
                          },
                          renderPopout: (e) => (0, i.jsx)(F, { guildId: s, channelId: n, roleId: t, popoutProps: e }),
                          position: "right",
                          children: P,
                      }),
                  });
        },
        Y: F,
    },
);
