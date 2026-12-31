i.d(n, { default: () => K });
var r = i(477900),
    t = i(582128),
    l = i(165862),
    a = i(477782),
    d = i(442433),
    s = i(847767),
    o = i(358367),
    u = i(155718),
    A = i(468389),
    c = i(793574),
    m = i(688810),
    T = i(152465),
    h = i(657391),
    x = i(50268),
    g = i(346247),
    b = i(106401),
    E = i(803664),
    U = i(29293),
    j = i(509302),
    M = i(497600),
    _ = i(173500),
    C = i(239211),
    N = i(949674),
    P = i(399476),
    S = i(889460),
    f = i(448290),
    p = i(301541),
    I = i(252726),
    X = i(460597),
    k = i(313998),
    y = i(855986),
    G = i(192308),
    R = i(80682),
    v = i(351001),
    D = i(7909),
    w = i(406704),
    O = i(734057),
    H = i(71393),
    L = i(576705),
    Z = i(287809),
    q = i(146587),
    B = i(243949),
    J = i(180798),
    W = i(77544),
    F = i(652215);
let K = (0, o.A)(
    (0, s.A)(
        function (e) {
            let n,
                s,
                o,
                K,
                Q,
                { user: V, guildId: Y, channel: z, context: $, onSelect: ee, onHeightUpdate: en } = e,
                ei = z.id,
                er = (0, B.A)({ userId: V.id, guildId: Y, channelId: ei }),
                et = (0, f.A)(V, (0, T.I)($ === F.BRT.POPOUT ? null : ei)),
                el = (0, p.A)(V.id, $),
                ea = (0, W.A)(V.id),
                ed = (0, N.A)({ user: V, context: $ }),
                es = (0, k.A)(V, null),
                eo = (0, M.A)({ user: V, guildId: Y, channelId: ei, context: $ }),
                eu = (0, U.A)({ user: V }),
                { analyticsLocations: eA } = (0, m.Ay)(c.A.THREAD_USER_MENU),
                ec = (0, g.A)({
                    guildId: Y,
                    userId: V.id,
                    analyticsLocation: {
                        page: F.liQ.GUILD_CHANNEL,
                        section: F.JJy.CHAT_USERNAME,
                        object: F.ZSU.CONTEXT_MENU_ITEM,
                    },
                    analyticsLocations: eA,
                    context: $,
                }),
                em = (0, S.A)({ user: V, guildId: Y }),
                eT = (0, A.A)(null, V),
                eh = (0, E.A)({ user: V }),
                ex = (0, j.A)({ user: V }),
                eg = (0, X.A)({ user: V }),
                eb = (0, C.A)({ user: V, guildId: Y, channelId: ei, location: "ThreadUserContextMenu" }),
                eE = (0, P.A)({ user: V, guildId: Y, channelId: ei, location: "ThreadUserContextMenu" }),
                eU =
                    ((n = t.useMemo(() => ({ [Y]: [V.id] }), [Y, V.id])),
                    (0, R.Eq)(n, "useThreadAdminActionItems"),
                    (0, y.bG)([L.A], () => L.A.getGuildVersion(Y), [Y]),
                    (s = (0, y.bG)([O.A], () => O.A.getChannel(ei))),
                    (o = (0, y.bG)([H.A], () => H.A.getGuild(Y), [Y])),
                    (K = (0, y.bG)([Z.default], () => Z.default.getCurrentUser())),
                    (Q = (0, w.qi)(s?.id)),
                    s?.isMediaThread() || K?.id === V.id || null == o || null == s || null == K
                        ? []
                        : [
                              Q
                                  ? (0, r.jsx)(
                                        a.Dr,
                                        {
                                            id: "remove",
                                            label: s.isForumPost()
                                                ? q.intl.formatToPlainString(q.t.v2KNNx, { user: V.username })
                                                : q.intl.formatToPlainString(q.t["27xWaT"], { user: V.username }),
                                            color: "danger",
                                            action: () => D.A.removeMember(s.id, V.id, "Context Menu"),
                                        },
                                        "remove",
                                    )
                                  : null,
                              (0, v.L7)(V, o)
                                  ? (0, r.jsx)(
                                        a.Dr,
                                        {
                                            id: "kick",
                                            label: Q
                                                ? q.intl.formatToPlainString(q.t["1Ie87p"], { user: V.username })
                                                : q.intl.formatToPlainString(q.t["9l/iTS"], { user: V.username }),
                                            color: "danger",
                                            action: () =>
                                                (0, G.mM)(async () => {
                                                    let { default: e } = await Promise.all([
                                                        i.e(657874),
                                                        i.e(253335),
                                                        i.e(288738),
                                                        i.e(916758),
                                                        i.e(356664),
                                                        i.e(807476),
                                                        i.e(899202),
                                                        i.e(736621),
                                                        i.e(967874),
                                                        i.e(753376),
                                                        i.e(479971),
                                                        i.e(806979),
                                                        i.e(140243),
                                                    ]).then(i.bind(i, 547166));
                                                    return (n) => (0, r.jsx)(e, { ...n, guildId: o.id, user: V });
                                                }),
                                        },
                                        "kick",
                                    )
                                  : null,
                              (0, v.EZ)(V, o)
                                  ? (0, r.jsx)(
                                        a.Dr,
                                        {
                                            id: "ban",
                                            label: Q
                                                ? q.intl.formatToPlainString(q.t.i62APf, { user: V.username })
                                                : q.intl.formatToPlainString(q.t.WnpUBi, { user: V.username }),
                                            color: "danger",
                                            action: () =>
                                                (0, G.mM)(async () => {
                                                    let { default: e } = await Promise.all([
                                                        i.e(420282),
                                                        i.e(802504),
                                                    ]).then(i.bind(i, 333179));
                                                    return (n) => (0, r.jsx)(e, { ...n, guildId: o.id, user: V });
                                                }),
                                        },
                                        "ban",
                                    )
                                  : null,
                          ]),
                ej = (0, J.A)(V.id, Y),
                eM = (0, I.A)(V, Y),
                e_ = (0, x.A)({ id: V.id, label: q.intl.string(q.t["/AXYnE"]) }),
                eC = (0, b.A)(V),
                eN = (0, _.A)({
                    commandType: u.kc.USER,
                    commandTargetId: V.id,
                    channel: z,
                    guildId: Y,
                    onHeightUpdate: en,
                }),
                eP = (0, h.A)({ botUser: V, entryPoint: "bot_context_menu", location: "ThreadUserContextMenu" }),
                eS = V.isNonUserBot();
            return (0, r.jsxs)(l.W, {
                "data-menu-migrated": !0,
                navId: "user-context",
                onClose: d.Z_,
                "aria-label": q.intl.string(q.t.liqwPJ),
                onSelect: ee,
                children: [
                    !eS &&
                        (0, r.jsxs)(r.Fragment, {
                            children: [
                                (0, r.jsx)(a.rX, { children: eC }),
                                (0, r.jsxs)(a.rX, { children: [er, eP, et, el, ed, es, eo, eu, ea] }),
                                (0, r.jsx)(a.rX, { children: eT }),
                                (0, r.jsxs)(a.rX, { children: [ec, eN, em, eh, ex, eg, eE, eb] }),
                                (0, r.jsx)(a.rX, { children: eU }),
                                (0, r.jsxs)(a.rX, { children: [ej, eM] }),
                            ],
                        }),
                    (0, r.jsx)(a.rX, { children: e_ }),
                ],
            });
        },
        { object: F.ZSU.CONTEXT_MENU },
    ),
    [c.A.CONTEXT_MENU, c.A.THREAD_USER_MENU],
);
