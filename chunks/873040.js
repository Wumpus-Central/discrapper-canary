var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(855986),
    l = n(646514),
    o = n(834730),
    d = n(812993),
    u = n(97808),
    c = n(778712),
    _ = n(152367),
    E = n(662090),
    f = n(329308),
    A = n(571694),
    h = n(47167),
    I = n(713654),
    p = n(260498),
    m = n(845079),
    g = n(313537),
    T = n(769015),
    S = n(106191),
    N = n(719067),
    C = n(682163),
    O = n(636585),
    R = n(734057),
    y = n(458294),
    L = n(71393),
    b = n(576705),
    D = n(290863),
    v = n(217366),
    P = n(994500),
    M = n(287809),
    U = n(607567),
    w = n(147036),
    G = n(427262),
    x = n(320264),
    k = n(652215),
    F = n(146587),
    B = n(215380),
    V = n(100440);
function H(e) {
    let { Icon: t } = e;
    return (0, i.jsx)("div", {
        className: V.Vq,
        children: null != t ? (0, i.jsx)(t, { size: "sm", color: "currentColor" }) : null,
    });
}
function j(e) {
    let { guild: t } = e;
    return (0, i.jsx)(C.Ay, { tabIndex: -1, guild: t, size: C.Ay.Sizes.SMALL, className: V.$f, active: !0 });
}
function W(e) {
    let {
        icon: t,
        TitleIcon: n,
        title: r,
        subtitle: s,
        unread: u = !1,
        mentions: c = 0,
        isMentionLowImportance: _,
        trailing: E,
        ariaLabel: f,
        ...A
    } = e;
    return (0, i.jsx)(x.Q7, {
        ...A,
        className: a()(V.Ke, A.className),
        "aria-label": f,
        children: (0, i.jsxs)("div", {
            className: V.nM,
            "aria-hidden": null != f || void 0,
            children: [
                (0, i.jsx)("div", { className: V.Kk, children: t }),
                (0, i.jsxs)("div", {
                    className: V.Qq,
                    children: [
                        (0, i.jsxs)("div", {
                            className: a()(V.DD, { [V.Yy]: u || c > 0 }),
                            children: [
                                null != n && (0, i.jsx)(n, { size: "xs", color: "currentColor", className: V.gr }),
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
                (c > 0 || null != E) &&
                    (0, i.jsxs)("div", {
                        className: V.ZY,
                        children: [
                            E,
                            c > 0 &&
                                (0, i.jsx)(d.hV, {
                                    count: c,
                                    color: !0 === _ ? l.A.colors.BACKGROUND_MOD_STRONG.css : void 0,
                                }),
                        ],
                    }),
            ],
        }),
    });
}
function Y(e) {
    let { channel: t, trackReadState: n, maxCallAvatars: r, ...a } = e,
        {
            guild: l,
            parent: o,
            category: d,
        } = (0, s.cf)(
            [L.A, R.A, b.A],
            () => {
                let e = R.A.getChannel(t.parent_id),
                    n = t.isThread() ? R.A.getChannel(e?.parent_id) : e;
                return {
                    guild: L.A.getGuild(t.guild_id),
                    parent: t.isThread() ? e : null,
                    category: n?.isCategory() && !n.isObfuscated() && b.A.can(k.xBc.VIEW_CHANNEL, n) ? n : null,
                };
            },
            [t],
        ),
        {
            unread: u,
            mentions: c,
            isMentionLowImportance: _,
        } = (0, s.cf)(
            [v.Ay],
            () =>
                n
                    ? {
                          unread: v.Ay.hasUnread(t.id),
                          mentions: v.Ay.getMentionCount(t.id),
                          isMentionLowImportance: v.Ay.getIsMentionLowImportance(t.id),
                      }
                    : { unread: !1, mentions: 0, isMentionLowImportance: !1 },
            [t, n],
        ),
        E = (0, s.bG)([U.Ay], () => (null != r ? U.Ay.getVoiceStates(t.guild_id)[t.id] : void 0), [t, r]),
        f = (0, I.gU)(t),
        A = (0, h.m1)(t, M.default, P.A),
        p = null != o ? (0, h.m1)(o, M.default, P.A) : null,
        m = null != d ? (0, h.m1)(d, M.default, P.A).trim() : "",
        g = null != l && "" !== m ? `${l.name} \xb7 ${m}` : l?.name,
        T = null != p && null != g ? `${g} \u{203A} ${p}` : g,
        S = [F.intl.formatToPlainString(F.t["Vw/da+"], { name: A, type: (0, w.Jg)(t), guild: l?.name }), m, p]
            .filter((e) => null != e && "" !== e)
            .join(", ");
    return (0, i.jsx)(W, {
        ...a,
        icon: null != l ? (0, i.jsx)(j, { guild: l }) : (0, i.jsx)(H, { Icon: f }),
        TitleIcon: f,
        title: A,
        subtitle: T,
        unread: u,
        mentions: c,
        isMentionLowImportance: _,
        trailing:
            null != r && null != E && E.length > 0
                ? (0, i.jsx)(O.A, {
                      guildId: t.guild_id,
                      users: E.map((e) => {
                          let { user: t } = e;
                          return { user: t };
                      }),
                      max: r,
                  })
                : void 0,
        ariaLabel: S,
    });
}
function K(e) {
    let { guild: t, ...n } = e,
        r = (0, s.bG)([y.default], () => y.default.hasUnread(t.id), [t]);
    return (0, i.jsx)(W, {
        ...n,
        icon: (0, i.jsx)(j, { guild: t }),
        title: t.name,
        subtitle: F.intl.string(F.t["5qyruI"]),
        unread: r,
        ariaLabel: F.intl.formatToPlainString(F.t.WVq3Lr, { name: t.name }),
    });
}
function $(e) {
    let { channel: t, ...n } = e,
        { mentions: r, isAnyoneOnline: a } = (0, s.cf)(
            [v.Ay, D.A],
            () => {
                let e = D.A.getState().statuses;
                return {
                    mentions: v.Ay.getMentionCount(t.id),
                    isAnyoneOnline: t.recipients?.some((t) => e[t] === k.clD.ONLINE) ?? !1,
                };
            },
            [t],
        ),
        l = (0, h.m1)(t, M.default, P.A);
    return (0, i.jsx)(W, {
        ...n,
        icon: (0, i.jsx)(u.eu, {
            src: (0, A.Y)(t),
            size: c._3.SIZE_32,
            status: a ? k.clD.ONLINE : null,
            "aria-hidden": !0,
        }),
        title: l,
        subtitle: F.intl.formatToPlainString(F.t.CxSA5N, { members: (t.recipients?.length ?? 0) + 1 }),
        mentions: r,
        ariaLabel:
            r > 0
                ? F.intl.formatToPlainString(F.t.LYdVfN, { name: l, mentions: r })
                : F.intl.formatToPlainString(F.t.lLSbno, { name: l }),
    });
}
function z(e) {
    let { user: t, comparator: n, ...r } = e,
        {
            mentions: a,
            status: l,
            isMobile: o,
        } = (0, s.cf)(
            [R.A, v.Ay, D.A],
            () => {
                let e = R.A.getDMFromUserId(t.id);
                return {
                    mentions: null != e ? v.Ay.getMentionCount(e) : 0,
                    status: D.A.getStatus(t.id),
                    isMobile: D.A.isMobileOnline(t.id),
                };
            },
            [t],
        ),
        d = (0, x.M2)(t, n),
        _ = G.Ay.getUserTag(t);
    return (0, i.jsx)(W, {
        ...r,
        icon: (0, i.jsx)(u.eu, {
            src: t.getAvatarURL(void 0, (0, c.FT)(c._3.SIZE_32)),
            size: c._3.SIZE_32,
            status: l,
            isMobile: o,
            "aria-hidden": !0,
        }),
        title: d,
        subtitle: _,
        mentions: a,
        ariaLabel:
            a > 0
                ? F.intl.formatToPlainString(F.t["6b9UrR"], { name: d, id: _, mentions: a })
                : F.intl.formatToPlainString(F.t.GWYOAY, { name: d, id: _ }),
    });
}
function X(e) {
    let { game: t, ...n } = e;
    return (0, i.jsx)(W, {
        ...n,
        icon: (0, i.jsx)(S.A, { game: t, iconClassName: V.Gt, withBackground: !0 }),
        title: t.name,
        subtitle: F.intl.string(F.t["9CHfCO"]),
        trailing: (0, i.jsx)(N.A, { platforms: t.platformAvailability }),
    });
}
function q(e) {
    let { application: t, ...n } = e;
    return (0, i.jsx)(W, { ...n, icon: (0, i.jsx)(T.A, { tabIndex: -1, game: t, size: V.Gt }), title: t.name });
}
function Q(e) {
    let { display: t, ...n } = e;
    return (0, i.jsx)(W, { ...n, icon: (0, i.jsx)(H, { Icon: t.Icon }), title: t.label });
}
function J(e) {
    let { navigationRecord: t, ...n } = e,
        { project: r, guildName: a } = (0, s.cf)(
            [p.Ay, L.A],
            () => {
                let e = null != t.projectId ? p.Ay.getProject(t.projectId) : null,
                    n = (0, g.fL)(e);
                return { project: e, guildName: null != n ? (L.A.getGuild(n)?.name ?? null) : null };
            },
            [t.projectId],
        ),
        l = r?.name ?? t.label ?? F.intl.string(B.default.r1LjAe),
        o = F.intl.string(B.default.r1LjAe),
        d = a ?? F.intl.string(B.default.KxFFKT);
    return (0, i.jsx)(W, {
        ...n,
        icon: null != r ? (0, i.jsx)(m.A, { project: r, size: "sidebar" }) : (0, i.jsx)(H, { Icon: _.MagicWandIcon }),
        TitleIcon: _.MagicWandIcon,
        title: l,
        subtitle: `${d} \xb7 ${o}`,
        ariaLabel: `${l}, ${o}, ${d}`,
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { result: t, maxCallAvatars: n = 4, ...r } = e;
            switch (t.type) {
                case E.rD.TEXT_CHANNEL:
                    return (0, i.jsx)(Y, { ...r, channel: t.record, trackReadState: !0 });
                case E.rD.VOICE_CHANNEL:
                    return (0, i.jsx)(Y, { ...r, channel: t.record, trackReadState: !1, maxCallAvatars: n });
                case E.rD.GUILD:
                    return (0, i.jsx)(K, { ...r, guild: t.record });
                case E.rD.GROUP_DM:
                    return (0, i.jsx)($, { ...r, channel: t.record });
                case E.rD.USER:
                    return (0, i.jsx)(z, { ...r, user: t.record, comparator: t.comparator });
                case E.rD.GAME_PROFILE:
                    return (0, i.jsx)(X, { ...r, game: t.record });
                case E.rD.APPLICATION:
                    return (0, i.jsx)(q, { ...r, application: t.record });
                case E.rD.LINK:
                    return (0, i.jsx)(Q, { ...r, display: (0, x.Jv)(t.record) });
                case E.rD.IN_APP_NAVIGATION:
                    if (t.record.type === f.t1.CONJURE_PROJECT)
                        return (0, i.jsx)(J, { ...r, navigationRecord: t.record });
                    return (0, i.jsx)(Q, { ...r, display: (0, x.TT)(t.record) });
                default:
                    return null;
            }
        },
    },
);
