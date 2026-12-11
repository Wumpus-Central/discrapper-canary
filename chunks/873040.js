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
    C = n(576705),
    O = n(290863),
    R = n(217366),
    y = n(994500),
    L = n(287809),
    b = n(607567),
    D = n(147036),
    v = n(427262),
    P = n(320264),
    M = n(652215),
    U = n(146587),
    w = n(100440);
function G(e) {
    let { Icon: t } = e;
    return (0, i.jsx)("div", {
        className: w.Vq,
        children: null != t ? (0, i.jsx)(t, { size: "sm", color: "currentColor" }) : null,
    });
}
function x(e) {
    let { guild: t } = e;
    return (0, i.jsx)(m.Ay, { tabIndex: -1, guild: t, size: m.Ay.Sizes.SMALL, className: w.$f, active: !0 });
}
function k(e) {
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
    return (0, i.jsx)(P.Q7, {
        ...f,
        className: a()(w.Ke, f.className),
        "aria-label": A,
        children: (0, i.jsxs)("div", {
            className: w.nM,
            "aria-hidden": null != A || void 0,
            children: [
                (0, i.jsx)("div", { className: w.Kk, children: t }),
                (0, i.jsxs)("div", {
                    className: w.Qq,
                    children: [
                        (0, i.jsxs)("div", {
                            className: a()(w.DD, { [w.Yy]: c || u > 0 }),
                            children: [
                                null != n && (0, i.jsx)(n, { size: "xs", color: "currentColor", className: w.gr }),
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
                        className: w.ZY,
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
function F(e) {
    let { channel: t, trackReadState: n, maxCallAvatars: r, ...a } = e,
        {
            guild: l,
            parent: o,
            category: d,
        } = (0, s.cf)(
            [N.A, T.A, C.A],
            () => {
                let e = T.A.getChannel(t.parent_id),
                    n = t.isThread() ? T.A.getChannel(e?.parent_id) : e;
                return {
                    guild: N.A.getGuild(t.guild_id),
                    parent: t.isThread() ? e : null,
                    category: n?.isCategory() && !n.isObfuscated() && C.A.can(M.xBc.VIEW_CHANNEL, n) ? n : null,
                };
            },
            [t],
        ),
        {
            unread: c,
            mentions: u,
            isMentionLowImportance: _,
        } = (0, s.cf)(
            [R.Ay],
            () =>
                n
                    ? {
                          unread: R.Ay.hasUnread(t.id),
                          mentions: R.Ay.getMentionCount(t.id),
                          isMentionLowImportance: R.Ay.getIsMentionLowImportance(t.id),
                      }
                    : { unread: !1, mentions: 0, isMentionLowImportance: !1 },
            [t, n],
        ),
        E = (0, s.bG)([b.Ay], () => (null != r ? b.Ay.getVoiceStates(t.guild_id)[t.id] : void 0), [t, r]),
        h = (0, f.gU)(t),
        I = (0, A.m1)(t, L.default, y.A),
        p = null != o ? (0, A.m1)(o, L.default, y.A) : null,
        m = null != d ? (0, A.m1)(d, L.default, y.A).trim() : "",
        S = null != l && "" !== m ? `${l.name} \xb7 ${m}` : l?.name,
        O = null != p && null != S ? `${S} \u{203A} ${p}` : S,
        v = [U.intl.formatToPlainString(U.t["Vw/da+"], { name: I, type: (0, D.Jg)(t), guild: l?.name }), m, p]
            .filter((e) => null != e && "" !== e)
            .join(", ");
    return (0, i.jsx)(k, {
        ...a,
        icon: null != l ? (0, i.jsx)(x, { guild: l }) : (0, i.jsx)(G, { Icon: h }),
        TitleIcon: h,
        title: I,
        subtitle: O,
        unread: c,
        mentions: u,
        isMentionLowImportance: _,
        trailing:
            null != r && null != E && E.length > 0
                ? (0, i.jsx)(g.A, {
                      guildId: t.guild_id,
                      users: E.map((e) => {
                          let { user: t } = e;
                          return { user: t };
                      }),
                      max: r,
                  })
                : void 0,
        ariaLabel: v,
    });
}
function B(e) {
    let { guild: t, ...n } = e,
        r = (0, s.bG)([S.default], () => S.default.hasUnread(t.id), [t]);
    return (0, i.jsx)(k, {
        ...n,
        icon: (0, i.jsx)(x, { guild: t }),
        title: t.name,
        subtitle: U.intl.string(U.t["5qyruI"]),
        unread: r,
        ariaLabel: U.intl.formatToPlainString(U.t.WVq3Lr, { name: t.name }),
    });
}
function V(e) {
    let { channel: t, ...n } = e,
        { mentions: r, isAnyoneOnline: a } = (0, s.cf)(
            [R.Ay, O.A],
            () => {
                let e = O.A.getState().statuses;
                return {
                    mentions: R.Ay.getMentionCount(t.id),
                    isAnyoneOnline: t.recipients?.some((t) => e[t] === M.clD.ONLINE) ?? !1,
                };
            },
            [t],
        ),
        l = (0, A.m1)(t, L.default, y.A);
    return (0, i.jsx)(k, {
        ...n,
        icon: (0, i.jsx)(c.eu, {
            src: (0, E.Y)(t),
            size: u._3.SIZE_32,
            status: a ? M.clD.ONLINE : null,
            "aria-hidden": !0,
        }),
        title: l,
        subtitle: U.intl.formatToPlainString(U.t.CxSA5N, { members: (t.recipients?.length ?? 0) + 1 }),
        mentions: r,
        ariaLabel:
            r > 0
                ? U.intl.formatToPlainString(U.t.LYdVfN, { name: l, mentions: r })
                : U.intl.formatToPlainString(U.t.lLSbno, { name: l }),
    });
}
function H(e) {
    let { user: t, comparator: n, ...r } = e,
        {
            mentions: a,
            status: l,
            isMobile: o,
        } = (0, s.cf)(
            [T.A, R.Ay, O.A],
            () => {
                let e = T.A.getDMFromUserId(t.id);
                return {
                    mentions: null != e ? R.Ay.getMentionCount(e) : 0,
                    status: O.A.getStatus(t.id),
                    isMobile: O.A.isMobileOnline(t.id),
                };
            },
            [t],
        ),
        d = (0, P.M2)(t, n),
        _ = v.Ay.getUserTag(t);
    return (0, i.jsx)(k, {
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
                ? U.intl.formatToPlainString(U.t["6b9UrR"], { name: d, id: _, mentions: a })
                : U.intl.formatToPlainString(U.t.GWYOAY, { name: d, id: _ }),
    });
}
function j(e) {
    let { game: t, ...n } = e;
    return (0, i.jsx)(k, {
        ...n,
        icon: (0, i.jsx)(I.A, { game: t, iconClassName: w.Gt, withBackground: !0 }),
        title: t.name,
        subtitle: U.intl.string(U.t["9CHfCO"]),
        trailing: (0, i.jsx)(p.A, { platforms: t.platformAvailability }),
    });
}
function W(e) {
    let { application: t, ...n } = e;
    return (0, i.jsx)(k, { ...n, icon: (0, i.jsx)(h.A, { tabIndex: -1, game: t, size: w.Gt }), title: t.name });
}
function Y(e) {
    let { display: t, ...n } = e;
    return (0, i.jsx)(k, { ...n, icon: (0, i.jsx)(G, { Icon: t.Icon }), title: t.label });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { result: t, maxCallAvatars: n = 4, ...r } = e;
            switch (t.type) {
                case _.rD.TEXT_CHANNEL:
                    return (0, i.jsx)(F, { ...r, channel: t.record, trackReadState: !0 });
                case _.rD.VOICE_CHANNEL:
                    return (0, i.jsx)(F, { ...r, channel: t.record, trackReadState: !1, maxCallAvatars: n });
                case _.rD.GUILD:
                    return (0, i.jsx)(B, { ...r, guild: t.record });
                case _.rD.GROUP_DM:
                    return (0, i.jsx)(V, { ...r, channel: t.record });
                case _.rD.USER:
                    return (0, i.jsx)(H, { ...r, user: t.record, comparator: t.comparator });
                case _.rD.GAME_PROFILE:
                    return (0, i.jsx)(j, { ...r, game: t.record });
                case _.rD.APPLICATION:
                    return (0, i.jsx)(W, { ...r, application: t.record });
                case _.rD.LINK:
                    return (0, i.jsx)(Y, { ...r, display: (0, P.Jv)(t.record) });
                case _.rD.IN_APP_NAVIGATION:
                    return (0, i.jsx)(Y, { ...r, display: (0, P.TT)(t.record) });
                default:
                    return null;
            }
        },
    },
);
