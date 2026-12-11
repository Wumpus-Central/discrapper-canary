(n.d(e, { M: () => O, A: () => Z }), n(938796));
var t = n(477900),
    i = n(582128),
    a = n(503698),
    r = n.n(a),
    s = n(821418),
    u = n(294630),
    o = n(665260),
    c = n(855986),
    d = n(778712),
    m = n(834730),
    g = n(331322),
    h = n(854378),
    x = n(47167),
    f = n(573435),
    j = n(769015),
    p = n(714991),
    v = n(625903),
    _ = n(95477),
    A = n(539895),
    N = n(143133),
    E = n(844330),
    S = n(253932),
    y = n(750994),
    b = n(129230),
    T = n(960736),
    I = n(652215),
    C = n(146587),
    D = n(290782),
    P = n(88861);
function k() {
    return (0, t.jsx)("div", { className: P.m });
}
function F(l) {
    let { label: e, labelId: n, children: i } = l;
    return (0, t.jsxs)(g.B, {
        direction: "vertical",
        gap: 4,
        children: [(0, t.jsx)(m.E, { id: n, variant: "body-sm/medium", color: "text-default", children: e }), i],
    });
}
function M(l) {
    let { label: e, checked: n, onChange: i } = l;
    return (0, t.jsxs)(g.B, {
        direction: "horizontal",
        justify: "space-between",
        align: "center",
        children: [
            (0, t.jsx)(m.E, { variant: "body-sm/medium", color: "text-default", "aria-hidden": !0, children: e }),
            (0, t.jsx)(y.Ay, { value: n, onChange: i, title: e, hideLabel: !0 }),
        ],
    });
}
function w() {
    let l = S.tz.useSetting(),
        {
            nickname: e,
            dmsAllowed: n,
            showActivity: a,
            setNickname: r,
            setDmsAllowed: s,
            setShowActivity: u,
            guildId: o,
            inviteCode: c,
        } = (0, T.lD)(),
        d = A.A.getProps().invite?.is_nickname_changeable,
        m = i.useId(),
        g = i.useCallback(() => {
            b.default.track(I.HAw.INVITE_ACCEPT_JOIN_SETTINGS_EXPANDED, { guild_id: o, invite_code: c });
        }, [o, c]);
    return (0, t.jsxs)(E.A, {
        icon: (0, t.jsx)(v.SettingsIcon, { size: "refresh_sm" }),
        title: C.intl.string(C.t["A5wHQ/"]),
        subtitle: C.intl.string(C.t.UKCSEd),
        onOpen: g,
        maxHeight: d ? 220 : 130,
        children: [
            d &&
                (0, t.jsxs)(t.Fragment, {
                    children: [
                        (0, t.jsx)(F, {
                            label: C.intl.string((0, N.dU)(C.t.me1lRk, D.default.U9EFrK)),
                            labelId: m,
                            children: (0, t.jsx)(_.k, {
                                "aria-labelledby": m,
                                placeholder: C.intl.string(C.t["09Q8yp"]),
                                maxLength: 32,
                                value: e,
                                onChange: r,
                            }),
                        }),
                        (0, t.jsx)(k, {}),
                    ],
                }),
            (0, t.jsx)(M, { label: C.intl.string(C.t["/2ed37"]), checked: n, onChange: s }),
            (0, t.jsx)(k, {}),
            l &&
                (0, t.jsx)(M, {
                    label: C.intl.string((0, N.dU)(C.t.bN4m1G, D.default.X1QfBD)),
                    checked: a,
                    onChange: u,
                }),
        ],
    });
}
var z = n(897288),
    L = n(327891),
    U = n(95701),
    R = n(619019),
    B = n(287809),
    K = n(537975),
    $ = n(427262),
    G = n(330936),
    Q = n(884182);
function O() {
    return (0, t.jsxs)(i.Fragment, {
        children: [
            (0, t.jsx)(h.eu, { src: null, size: d._3.DEPRECATED_SIZE_100, className: Q.my }),
            (0, t.jsx)(h.tK, { children: C.intl.string(C.t["3rE1P8"]) }),
            (0, t.jsx)(h.hE, { className: Q.RG, children: C.intl.string(C.t.ZTNur7) }),
        ],
    });
}
function H(l) {
    let { guild: e, user: n, application: i, compact: a } = l;
    return null != i
        ? (0, t.jsx)(j.A, { className: Q.Z2, game: i, size: Q.q6 })
        : null != n
          ? (0, t.jsx)(h.eu, {
                src: null != n ? n.getAvatarURL(void 0, 80) : null,
                size: d._3.SIZE_80,
                className: a ? void 0 : Q.my,
            })
          : null != e
            ? (0, t.jsx)(f.Ay, {
                  mask: f.Ay.Masks.SQUIRCLE,
                  width: 64,
                  height: 64,
                  className: Q.$f,
                  children: (0, t.jsx)(h.$v, { guild: e, size: h.$v.Sizes.LARGER, animate: !0 }),
              })
            : null;
}
function Y(l) {
    let { showInviteSettings: e = !1, currentUser: n } = l;
    return e && null != n ? (0, t.jsx)(w, {}) : (0, t.jsx)(h.xt, { user: n });
}
let Z = function (l) {
    let e,
        n,
        i,
        {
            invite: a,
            disableUser: f = !1,
            error: j,
            flatActivityCount: v = !1,
            isRegister: _ = !1,
            inUnclaimedFlow: A = !1,
            showInvitedByHeader: N = !0,
            className: E,
        } = l,
        { currentUser: S } = (0, c.cf)([B.default], () => ({ currentUser: B.default.getCurrentUser() })),
        y = null != a && null != a.channel ? (0, U.OY)(a.channel) : null,
        b = (0, x.Ay)(y);
    if (null == a) return null;
    let T = null != a.guild ? (K.fh(a.guild) ? a.guild : K.DY(a.guild)) : null,
        D = null != a.target_application ? new L.Ay(a.target_application) : null,
        P = f || null == a.inviter ? null : new R.A(a.inviter),
        k =
            !(
                (null != a.approximate_member_count && a.approximate_member_count > 100) ||
                (null != T && T.features.has(I.GuildFeatures.COMMUNITY))
            ) && null != P,
        F = null,
        M = (0, o.Lt)(a.flags ?? 0, s.Q.IS_GUEST_INVITE),
        w = !1;
    if (null != T)
        (N &&
            ((F =
                null == P
                    ? C.intl.string(C.t["3rE1P8"])
                    : C.intl.formatToPlainString(C.t["5u47va"], { username: $.Ay.getFormattedName(P) })),
            a.target_type === u.y.STREAM &&
                null != a.target_user &&
                (F = C.intl.formatToPlainString(C.t.x2L32Q, { username: $.Ay.getFormattedName(a.target_user) })),
            a.target_type === u.y.EMBEDDED_APPLICATION &&
                null != a.target_application &&
                (F =
                    null != P
                        ? C.intl.formatToPlainString(C.t.UW1Cav, { username: $.Ay.getFormattedName(P) })
                        : C.intl.string(C.t.ENSuN3))),
            k && null == D && (e = (0, t.jsx)(h.$v, { className: Q.Kk, guild: T, size: h.$v.Sizes.SMALL })),
            (n = T.name),
            null != D &&
                ((n = D.name),
                (i = (0, t.jsxs)("div", {
                    children: [
                        (0, t.jsx)(h.tK, { className: Q.R9, children: C.intl.string(C.t["3gg9fF"]) }),
                        (0, t.jsxs)("div", {
                            className: Q.bo,
                            children: [
                                (0, t.jsx)(h.$v, { guild: T, size: h.$v.Sizes.SMALL }),
                                (0, t.jsx)(m.E, {
                                    tag: "span",
                                    variant: "body-lg/normal",
                                    color: "text-strong",
                                    className: Q.Al,
                                    children: T.name,
                                }),
                            ],
                        }),
                    ],
                }))));
    else if (null != y) {
        if (null == P) throw Error("no inviter in group DM invite");
        let l = $.Ay.getFormattedName(P);
        null != b && "" !== b
            ? ((F = C.intl.formatToPlainString(C.t["5u47va"], { username: l })),
              (n = b),
              null != y.icon && (e = (0, t.jsx)(h.F4, { channel: y, size: d._3.SIZE_32 })))
            : ((F = C.intl.string(C.t.OsdY8B)), (n = l));
    } else if (null != P) {
        let l = $.Ay.getFormattedName(P, !0);
        ((n = C.intl.formatToPlainString(C.t["4aF92R"], { username: l })),
            (w = !0),
            (i =
                null != j
                    ? null
                    : (0, t.jsx)(h.tK, {
                          className: Q.b$,
                          children: _
                              ? C.intl.format(C.t["6r4JiR"], { username: l })
                              : C.intl.format(C.t.Quj7HX, { username: l }),
                      })));
    }
    return (0, t.jsxs)(g.B, {
        direction: "vertical",
        gap: 8,
        className: r()(Q.kL, E),
        justify: "center",
        align: "center",
        children: [
            (0, t.jsx)(H, { application: D, guild: T, user: k ? P : null, compact: w }),
            null != j
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)(h.tK, { children: C.intl.string(C.t.mDFGFj) }),
                          (0, t.jsx)(h.hE, { children: j }),
                      ],
                  })
                : (0, t.jsxs)(t.Fragment, {
                      children: [
                          null != F ? (0, t.jsx)(h.tK, { children: F }) : null,
                          (0, t.jsxs)(h.hE, {
                              className: Q.DD,
                              children: [
                                  null != T
                                      ? (0, t.jsx)(p.A, { guild: T, className: Q.n2, tooltipPosition: "left" })
                                      : null,
                                  e,
                                  n,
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
                            null != D || w || a?.guild?.id === G.TA
                                ? null
                                : (0, t.jsx)(h.R1, {
                                      online: a.approximate_presence_count,
                                      total: a.approximate_member_count,
                                      flat: v,
                                  }),
                    }),
                    (0, t.jsx)(z.A, { guild: T, roles: a.roles, className: Q.Ei }),
                    null == T ? null : (0, t.jsx)(Y, { currentUser: S, showInviteSettings: !A && !M }),
                ],
            }),
        ],
    });
};
