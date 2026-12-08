var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(855986),
    l = n(646514),
    o = n(834730),
    d = n(812993),
    c = n(97808),
    u = n(778712),
    _ = n(662090),
    E = n(571694),
    A = n(47167),
    f = n(713654),
    h = n(769015),
    I = n(106191),
    p = n(719067),
    m = n(682163),
    g = n(636585),
    T = n(734057),
    S = n(458294),
    N = n(71393),
    C = n(290863),
    O = n(217366),
    R = n(994500),
    y = n(287809),
    L = n(607567),
    b = n(147036),
    D = n(427262),
    v = n(320264),
    P = n(652215),
    M = n(792996),
    U = n(100440);
function w(e) {
    let { Icon: t } = e;
    return (0, i.jsx)("div", {
        className: U.Vq,
        children: null != t ? (0, i.jsx)(t, { size: "sm", color: "currentColor" }) : null,
    });
}
function G(e) {
    let { guild: t } = e;
    return (0, i.jsx)(m.Ay, { tabIndex: -1, guild: t, size: m.Ay.Sizes.SMALL, className: U.$f, active: !0 });
}
function x(e) {
    let {
        icon: t,
        TitleIcon: n,
        title: r,
        subtitle: s,
        unread: c = !1,
        mentions: u = 0,
        isMentionLowImportance: _,
        trailing: E,
        ariaLabel: A,
        ...f
    } = e;
    return (0, i.jsx)(v.Q7, {
        ...f,
        className: a()(U.Ke, f.className),
        "aria-label": A,
        children: (0, i.jsxs)("div", {
            className: U.nM,
            "aria-hidden": null != A || void 0,
            children: [
                (0, i.jsx)("div", { className: U.Kk, children: t }),
                (0, i.jsxs)("div", {
                    className: U.Qq,
                    children: [
                        (0, i.jsxs)("div", {
                            className: a()(U.DD, { [U.Yy]: c || u > 0 }),
                            children: [
                                null != n && (0, i.jsx)(n, { size: "xs", color: "currentColor", className: U.gr }),
                                (0, i.jsx)(o.E, {
                                    variant: "body-md/medium",
                                    color: "none",
                                    lineClamp: 1,
                                    children: r,
                                }),
                            ],
                        }),
                        null != s &&
                            (0, i.jsx)(o.E, {
                                variant: "body-xs/medium",
                                color: "text-muted",
                                lineClamp: 1,
                                children: s,
                            }),
                    ],
                }),
                (u > 0 || null != E) &&
                    (0, i.jsxs)("div", {
                        className: U.ZY,
                        children: [
                            E,
                            u > 0 &&
                                (0, i.jsx)(d.hV, {
                                    count: u,
                                    color: !0 === _ ? l.A.colors.BACKGROUND_MOD_STRONG.css : void 0,
                                }),
                        ],
                    }),
            ],
        }),
    });
}
function k(e) {
    let { channel: t, trackReadState: n, maxCallAvatars: r, ...a } = e,
        { guild: l, parent: o } = (0, s.cf)(
            [N.A, T.A],
            () => ({ guild: N.A.getGuild(t.guild_id), parent: t.isThread() ? T.A.getChannel(t.parent_id) : null }),
            [t],
        ),
        {
            unread: d,
            mentions: c,
            isMentionLowImportance: u,
        } = (0, s.cf)(
            [O.Ay],
            () =>
                n
                    ? {
                          unread: O.Ay.hasUnread(t.id),
                          mentions: O.Ay.getMentionCount(t.id),
                          isMentionLowImportance: O.Ay.getIsMentionLowImportance(t.id),
                      }
                    : { unread: !1, mentions: 0, isMentionLowImportance: !1 },
            [t, n],
        ),
        _ = (0, s.bG)([L.Ay], () => (null != r ? L.Ay.getVoiceStates(t.guild_id)[t.id] : void 0), [t, r]),
        E = (0, f.gU)(t),
        h = (0, A.m1)(t, y.default, R.A),
        I = null != o ? (0, A.m1)(o, y.default, R.A) : null;
    return (0, i.jsx)(x, {
        ...a,
        icon: null != l ? (0, i.jsx)(G, { guild: l }) : (0, i.jsx)(w, { Icon: E }),
        TitleIcon: E,
        title: h,
        subtitle: null != I && null != l ? `${l.name} \u{203A} ${I}` : l?.name,
        unread: d,
        mentions: c,
        isMentionLowImportance: u,
        trailing:
            null != r && null != _ && _.length > 0
                ? (0, i.jsx)(g.A, {
                      guildId: t.guild_id,
                      users: _.map((e) => {
                          let { user: t } = e;
                          return { user: t };
                      }),
                      max: r,
                  })
                : void 0,
        ariaLabel: M.intl.formatToPlainString(M.t["Vw/da+"], { name: h, type: (0, b.Jg)(t), guild: l?.name }),
    });
}
function F(e) {
    let { guild: t, ...n } = e,
        r = (0, s.bG)([S.default], () => S.default.hasUnread(t.id), [t]);
    return (0, i.jsx)(x, {
        ...n,
        icon: (0, i.jsx)(G, { guild: t }),
        title: t.name,
        subtitle: M.intl.string(M.t["5qyruI"]),
        unread: r,
        ariaLabel: M.intl.formatToPlainString(M.t.WVq3Lr, { name: t.name }),
    });
}
function B(e) {
    let { channel: t, ...n } = e,
        { mentions: r, isAnyoneOnline: a } = (0, s.cf)(
            [O.Ay, C.A],
            () => {
                let e = C.A.getState().statuses;
                return {
                    mentions: O.Ay.getMentionCount(t.id),
                    isAnyoneOnline: t.recipients?.some((t) => e[t] === P.clD.ONLINE) ?? !1,
                };
            },
            [t],
        ),
        l = (0, A.m1)(t, y.default, R.A);
    return (0, i.jsx)(x, {
        ...n,
        icon: (0, i.jsx)(c.eu, {
            src: (0, E.Y)(t),
            size: u._3.SIZE_32,
            status: a ? P.clD.ONLINE : null,
            "aria-hidden": !0,
        }),
        title: l,
        subtitle: M.intl.formatToPlainString(M.t.CxSA5N, { members: (t.recipients?.length ?? 0) + 1 }),
        mentions: r,
        ariaLabel:
            r > 0
                ? M.intl.formatToPlainString(M.t.LYdVfN, { name: l, mentions: r })
                : M.intl.formatToPlainString(M.t.lLSbno, { name: l }),
    });
}
function V(e) {
    let { user: t, comparator: n, ...r } = e,
        {
            mentions: a,
            status: l,
            isMobile: o,
        } = (0, s.cf)(
            [T.A, O.Ay, C.A],
            () => {
                let e = T.A.getDMFromUserId(t.id);
                return {
                    mentions: null != e ? O.Ay.getMentionCount(e) : 0,
                    status: C.A.getStatus(t.id),
                    isMobile: C.A.isMobileOnline(t.id),
                };
            },
            [t],
        ),
        d = (0, v.M2)(t, n),
        _ = D.Ay.getUserTag(t);
    return (0, i.jsx)(x, {
        ...r,
        icon: (0, i.jsx)(c.eu, {
            src: t.getAvatarURL(void 0, (0, u.FT)(u._3.SIZE_32)),
            size: u._3.SIZE_32,
            status: l,
            isMobile: o,
            "aria-hidden": !0,
        }),
        title: d,
        subtitle: _,
        mentions: a,
        ariaLabel:
            a > 0
                ? M.intl.formatToPlainString(M.t["6b9UrR"], { name: d, id: _, mentions: a })
                : M.intl.formatToPlainString(M.t.GWYOAY, { name: d, id: _ }),
    });
}
function H(e) {
    let { game: t, ...n } = e;
    return (0, i.jsx)(x, {
        ...n,
        icon: (0, i.jsx)(I.A, { game: t, iconClassName: U.Gt, withBackground: !0 }),
        title: t.name,
        subtitle: M.intl.string(M.t["9CHfCO"]),
        trailing: (0, i.jsx)(p.A, { platforms: t.platformAvailability }),
    });
}
function j(e) {
    let { application: t, ...n } = e;
    return (0, i.jsx)(x, { ...n, icon: (0, i.jsx)(h.A, { tabIndex: -1, game: t, size: U.Gt }), title: t.name });
}
function W(e) {
    let { display: t, ...n } = e;
    return (0, i.jsx)(x, { ...n, icon: (0, i.jsx)(w, { Icon: t.Icon }), title: t.label });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { result: t, maxCallAvatars: n = 4, ...r } = e;
            switch (t.type) {
                case _.rD.TEXT_CHANNEL:
                    return (0, i.jsx)(k, { ...r, channel: t.record, trackReadState: !0 });
                case _.rD.VOICE_CHANNEL:
                    return (0, i.jsx)(k, { ...r, channel: t.record, trackReadState: !1, maxCallAvatars: n });
                case _.rD.GUILD:
                    return (0, i.jsx)(F, { ...r, guild: t.record });
                case _.rD.GROUP_DM:
                    return (0, i.jsx)(B, { ...r, channel: t.record });
                case _.rD.USER:
                    return (0, i.jsx)(V, { ...r, user: t.record, comparator: t.comparator });
                case _.rD.GAME_PROFILE:
                    return (0, i.jsx)(H, { ...r, game: t.record });
                case _.rD.APPLICATION:
                    return (0, i.jsx)(j, { ...r, application: t.record });
                case _.rD.LINK:
                    return (0, i.jsx)(W, { ...r, display: (0, v.Jv)(t.record) });
                case _.rD.IN_APP_NAVIGATION:
                    return (0, i.jsx)(W, { ...r, display: (0, v.TT)(t.record) });
                default:
                    return null;
            }
        },
    },
);
