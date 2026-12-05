(e.d(n, { M: () => K, A: () => H }), e(938796));
var t = e(477900),
    i = e(582128),
    a = e(503698),
    r = e.n(a),
    s = e(821418),
    u = e(294630),
    o = e(665260),
    c = e(855986),
    d = e(778712),
    m = e(834730),
    g = e(331322),
    h = e(854378),
    x = e(47167),
    j = e(573435),
    f = e(769015),
    p = e(714991),
    v = e(625903),
    _ = e(95477),
    A = e(539895),
    N = e(844330),
    E = e(253932),
    S = e(750994),
    y = e(129230),
    b = e(960736),
    T = e(652215),
    I = e(792996),
    C = e(88861);
function P() {
    return (0, t.jsx)("div", { className: C.m });
}
function k(l) {
    let { label: n, labelId: e, children: i } = l;
    return (0, t.jsxs)(g.B, {
        direction: "vertical",
        gap: 4,
        children: [(0, t.jsx)(m.E, { id: e, variant: "body-sm/medium", color: "text-default", children: n }), i],
    });
}
function D(l) {
    let { label: n, checked: e, onChange: i } = l;
    return (0, t.jsxs)(g.B, {
        direction: "horizontal",
        justify: "space-between",
        align: "center",
        children: [
            (0, t.jsx)(m.E, { variant: "body-sm/medium", color: "text-default", "aria-hidden": !0, children: n }),
            (0, t.jsx)(S.Ay, { value: e, onChange: i, title: n, hideLabel: !0 }),
        ],
    });
}
function M() {
    let l = E.tz.useSetting(),
        {
            nickname: n,
            dmsAllowed: e,
            showActivity: a,
            setNickname: r,
            setDmsAllowed: s,
            setShowActivity: u,
            guildId: o,
            inviteCode: c,
        } = (0, b.lD)(),
        d = A.A.getProps().invite?.is_nickname_changeable,
        m = i.useId(),
        g = i.useCallback(() => {
            y.default.track(T.HAw.INVITE_ACCEPT_JOIN_SETTINGS_EXPANDED, { guild_id: o, invite_code: c });
        }, [o, c]);
    return (0, t.jsxs)(N.A, {
        icon: (0, t.jsx)(v.SettingsIcon, { size: "refresh_sm" }),
        title: I.intl.string(I.t["A5wHQ/"]),
        subtitle: I.intl.string(I.t.UKCSEd),
        onOpen: g,
        maxHeight: d ? 220 : 130,
        children: [
            d &&
                (0, t.jsxs)(t.Fragment, {
                    children: [
                        (0, t.jsx)(k, {
                            label: I.intl.string(I.t.me1lRk),
                            labelId: m,
                            children: (0, t.jsx)(_.k, {
                                "aria-labelledby": m,
                                placeholder: I.intl.string(I.t["09Q8yp"]),
                                maxLength: 32,
                                value: n,
                                onChange: r,
                            }),
                        }),
                        (0, t.jsx)(P, {}),
                    ],
                }),
            (0, t.jsx)(D, { label: I.intl.string(I.t["/2ed37"]), checked: e, onChange: s }),
            (0, t.jsx)(P, {}),
            l && (0, t.jsx)(D, { label: I.intl.string(I.t.bN4m1G), checked: a, onChange: u }),
        ],
    });
}
var F = e(897288),
    w = e(327891),
    z = e(95701),
    L = e(619019),
    R = e(287809),
    U = e(537975),
    $ = e(427262),
    B = e(330936),
    G = e(884182);
function K() {
    return (0, t.jsxs)(i.Fragment, {
        children: [
            (0, t.jsx)(h.eu, { src: null, size: d._3.DEPRECATED_SIZE_100, className: G.my }),
            (0, t.jsx)(h.tK, { children: I.intl.string(I.t["3rE1P8"]) }),
            (0, t.jsx)(h.hE, { className: G.RG, children: I.intl.string(I.t.ZTNur7) }),
        ],
    });
}
function O(l) {
    let { guild: n, user: e, application: i, compact: a } = l;
    return null != i
        ? (0, t.jsx)(f.A, { className: G.Z2, game: i, size: G.q6 })
        : null != e
          ? (0, t.jsx)(h.eu, {
                src: null != e ? e.getAvatarURL(void 0, 80) : null,
                size: d._3.SIZE_80,
                className: a ? void 0 : G.my,
            })
          : null != n
            ? (0, t.jsx)(j.Ay, {
                  mask: j.Ay.Masks.SQUIRCLE,
                  width: 64,
                  height: 64,
                  className: G.$f,
                  children: (0, t.jsx)(h.$v, { guild: n, size: h.$v.Sizes.LARGER, animate: !0 }),
              })
            : null;
}
function Q(l) {
    let { showInviteSettings: n = !1, currentUser: e } = l;
    return n && null != e ? (0, t.jsx)(M, {}) : (0, t.jsx)(h.xt, { user: e });
}
let H = function (l) {
    let n,
        e,
        i,
        {
            invite: a,
            disableUser: j = !1,
            error: f,
            flatActivityCount: v = !1,
            isRegister: _ = !1,
            inUnclaimedFlow: A = !1,
            showInvitedByHeader: N = !0,
            className: E,
        } = l,
        { currentUser: S } = (0, c.cf)([R.default], () => ({ currentUser: R.default.getCurrentUser() })),
        y = null != a && null != a.channel ? (0, z.OY)(a.channel) : null,
        b = (0, x.Ay)(y);
    if (null == a) return null;
    let C = null != a.guild ? (U.fh(a.guild) ? a.guild : U.DY(a.guild)) : null,
        P = null != a.target_application ? new w.Ay(a.target_application) : null,
        k = j || null == a.inviter ? null : new L.A(a.inviter),
        D =
            !(
                (null != a.approximate_member_count && a.approximate_member_count > 100) ||
                (null != C && C.features.has(T.GuildFeatures.COMMUNITY))
            ) && null != k,
        M = null,
        K = (0, o.Lt)(a.flags ?? 0, s.Q.IS_GUEST_INVITE),
        H = !1;
    if (null != C)
        (N &&
            ((M =
                null == k
                    ? I.intl.string(I.t["3rE1P8"])
                    : I.intl.formatToPlainString(I.t["5u47va"], { username: $.Ay.getFormattedName(k) })),
            a.target_type === u.y.STREAM &&
                null != a.target_user &&
                (M = I.intl.formatToPlainString(I.t.x2L32Q, { username: $.Ay.getFormattedName(a.target_user) })),
            a.target_type === u.y.EMBEDDED_APPLICATION &&
                null != a.target_application &&
                (M =
                    null != k
                        ? I.intl.formatToPlainString(I.t.UW1Cav, { username: $.Ay.getFormattedName(k) })
                        : I.intl.string(I.t.ENSuN3))),
            D && null == P && (n = (0, t.jsx)(h.$v, { className: G.Kk, guild: C, size: h.$v.Sizes.SMALL })),
            (e = C.name),
            null != P &&
                ((e = P.name),
                (i = (0, t.jsxs)("div", {
                    children: [
                        (0, t.jsx)(h.tK, { className: G.R9, children: I.intl.string(I.t["3gg9fF"]) }),
                        (0, t.jsxs)("div", {
                            className: G.bo,
                            children: [
                                (0, t.jsx)(h.$v, { guild: C, size: h.$v.Sizes.SMALL }),
                                (0, t.jsx)(m.E, {
                                    tag: "span",
                                    variant: "body-lg/normal",
                                    color: "text-strong",
                                    className: G.Al,
                                    children: C.name,
                                }),
                            ],
                        }),
                    ],
                }))));
    else if (null != y) {
        if (null == k) throw Error("no inviter in group DM invite");
        let l = $.Ay.getFormattedName(k);
        null != b && "" !== b
            ? ((M = I.intl.formatToPlainString(I.t["5u47va"], { username: l })),
              (e = b),
              null != y.icon && (n = (0, t.jsx)(h.F4, { channel: y, size: d._3.SIZE_32 })))
            : ((M = I.intl.string(I.t.OsdY8B)), (e = l));
    } else if (null != k) {
        let l = $.Ay.getFormattedName(k, !0);
        ((e = I.intl.formatToPlainString(I.t["4aF92R"], { username: l })),
            (H = !0),
            (i =
                null != f
                    ? null
                    : (0, t.jsx)(h.tK, {
                          className: G.b$,
                          children: _
                              ? I.intl.format(I.t["6r4JiR"], { username: l })
                              : I.intl.format(I.t.Quj7HX, { username: l }),
                      })));
    }
    return (0, t.jsxs)(g.B, {
        direction: "vertical",
        gap: 8,
        className: r()(G.kL, E),
        justify: "center",
        align: "center",
        children: [
            (0, t.jsx)(O, { application: P, guild: C, user: D ? k : null, compact: H }),
            null != f
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)(h.tK, { children: I.intl.string(I.t.mDFGFj) }),
                          (0, t.jsx)(h.hE, { children: f }),
                      ],
                  })
                : (0, t.jsxs)(t.Fragment, {
                      children: [
                          null != M ? (0, t.jsx)(h.tK, { children: M }) : null,
                          (0, t.jsxs)(h.hE, {
                              className: G.DD,
                              children: [
                                  null != C
                                      ? (0, t.jsx)(p.A, { guild: C, className: G.n2, tooltipPosition: "left" })
                                      : null,
                                  n,
                                  e,
                              ],
                          }),
                      ],
                  }),
            i,
            (0, t.jsxs)(g.B, {
                direction: "vertical",
                gap: 24,
                children: [
                    (0, t.jsx)(g.B, {
                        direction: "vertical",
                        gap: 4,
                        children:
                            null != P || H || a?.guild?.id === B.TA
                                ? null
                                : (0, t.jsx)(h.R1, {
                                      online: a.approximate_presence_count,
                                      total: a.approximate_member_count,
                                      flat: v,
                                  }),
                    }),
                    (0, t.jsx)(F.A, { guild: C, roles: a.roles, className: G.Ei }),
                    null == C ? null : (0, t.jsx)(Q, { currentUser: S, showInviteSettings: !A && !K }),
                ],
            }),
        ],
    });
};
