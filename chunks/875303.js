n.d(t, { A: () => P });
var i = n(477900);
n(582128);
var l = n(855986),
    s = n(805251),
    r = n(834730),
    a = n(812993),
    o = n(685399),
    d = n(475889),
    c = n(693879),
    u = n(435470),
    h = n(503698),
    m = n.n(h),
    g = n(646514),
    p = n(35275),
    A = n(300596),
    C = n(964306);
function f(e) {
    let { locked: t } = e;
    return (0, i.jsx)("div", {
        className: m()(C.Xs, A.U),
        children: (0, i.jsx)(p.A, {
            className: C.gE,
            color: t ? g.A.colors.CREATOR_REVENUE_LOCKED_CHANNEL_ICON.css : void 0,
        }),
    });
}
var E = n(96566),
    _ = n(863005),
    I = n(71393),
    x = n(576705),
    S = n(217366),
    N = n(977997),
    b = n(669715),
    y = n(892896),
    G = n(182637),
    T = n(652215),
    j = n(769015),
    v = n(217223);
function L(e) {
    let { className: t, embeddedApps: n, muted: l } = e;
    if (n.length <= 0) return null;
    {
        if (1 === n.length)
            return (0, i.jsx)("div", {
                className: m()(v.kL, t, l && v.F4),
                children: (0, i.jsx)(j.A, { game: n[0].application, className: v.wK }),
            });
        let e = n.length - 1;
        return (0, i.jsxs)("div", {
            className: m()(v.kL, t, l && v.F4),
            children: [
                (0, i.jsx)(j.A, { game: n[0].application, className: v.wK }),
                2 === n.length
                    ? (0, i.jsx)(j.A, { game: n[1].application, className: v.wK })
                    : (0, i.jsx)(r.E, {
                          className: v.ju,
                          variant: "body-xs/semibold",
                          color: "interactive-text-active",
                          children: `+${e}`,
                      }),
            ],
        });
    }
}
var U = n(553361),
    R = n(775946),
    D = n(790782),
    M = n(146587),
    O = n(905695);
function P(e) {
    let {
            channel: t,
            isChannelSelected: n,
            isChannelCollapsed: h,
            voiceStates: m,
            enableConnectedUserLimit: g,
            enableActivities: p,
            isSubscriptionGated: A,
            needSubscriptionToAccess: C,
            isNewChannel: j,
            muted: v,
            resolvedUnreadSetting: P,
        } = e,
        V = (0, l.bG)([S.Ay], () => S.Ay.getMentionCount(t.id)),
        w = (0, l.bG)([S.Ay], () => S.Ay.getIsMentionLowImportance(t.id)),
        H = (0, o.Ay)(t),
        B = (0, l.bG)([x.A], () => !x.A.can(T.xBc.CONNECT, t)),
        k = (0, d.H)(t),
        F = (0, l.bG)([N.A], () => N.A.hasVideo(t.id)),
        Y = (0, E.qT)(t.id) && t.isGuildStageVoice(),
        W = (function (e) {
            let { channel: t, locked: n, video: i, selected: l } = e;
            return (
                (function (e) {
                    let { channel: t, video: n, considerMaxStageVoiceUserLimit: i = !0 } = e,
                        { limit: l } = (0, G.A)(t),
                        s = -1;
                    return (t.userLimit > 0 && (s = t.userLimit),
                    n && l > 0 && (s = s > 0 ? Math.min(s, l) : l),
                    i && 1e4 === s)
                        ? 0
                        : s;
                })({ channel: t, video: i }) > 0 &&
                !n &&
                !l
            );
        })({ channel: t, locked: B, video: (F || Y) && null == k, selected: n }),
        z = (0, l.bG)([_.A], () => _.A.getNewThreadCount(t.guild_id, t.id)),
        K = (0, u.ed)(t.guild_id, t.id),
        X = (0, l.bG)([I.A], () => I.A.getGuild(t.guild_id)?.features.has(T.GuildFeatures.COMMUNITY) ?? !1);
    if ((0, y.A)(V)) return (0, i.jsx)(R.A, { channelId: t.id, mentionsCount: V, isMentionLowImportance: w });
    if (A) return (0, i.jsx)(f, { locked: C });
    if (j) return (0, i.jsx)(s.E, { type: "new", variant: "primary" });
    if (!v && P === D.e.ALL_MESSAGES && t.isForumLikeChannel() && null != z && z > 0)
        return (0, i.jsx)(r.E, {
            variant: "body-xs/semibold",
            color: "text-brand",
            className: O.O,
            children: M.intl.format(M.t.GkAbqY, { count: (0, a.Gu)(z) }),
        });
    if (!v && t.isForumLikeChannel() && null != K && K > 0)
        return (0, i.jsx)(r.E, { variant: "body-xs/semibold", color: "text-muted", children: (0, a.Gu)(K) });
    let q = m?.length ?? 0;
    return null != g && g && W
        ? (0, i.jsx)(U.A, { userCount: q, video: F || Y, channel: t })
        : h && (0, b.t)(m) && X
          ? (0, i.jsx)(s.E, { type: { text: M.intl.string(M.t.dI3q4h) }, variant: "notification" })
          : null != k
            ? (0, i.jsx)(c.z, { textColor: "text-feedback-positive", entry: { start: k } })
            : null != p && p && H.length > 0
              ? (0, i.jsx)(L, { embeddedApps: H, muted: v })
              : null;
}
