(l.d(n, { A: () => Z }), l(321073));
var t = l(477900),
    i = l(582128),
    a = l(855986),
    s = l(789645),
    r = l(442433),
    c = l(738876),
    d = l(323073),
    u = l(149468),
    o = l(889812),
    h = l(973854),
    m = l(954040),
    A = l(165862),
    g = l(477782),
    p = l(365199),
    x = l(58736),
    j = l(287074),
    f = l(976860),
    N = l(494208),
    I = l(964167),
    C = l(146587);
function b() {
    let [e, n] = i.useState(!1),
        l = i.useRef(null),
        a = C.intl.string(C.t["UKOtz+"]);
    return (0, t.jsx)(m.Y, {
        targetElementRef: l,
        shouldShow: e,
        animation: m.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => n(!1),
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, t.jsx)(A.W, {
                "data-menu-migrated": !0,
                navId: "app-channel-chat-panel-overflow",
                onClose: n,
                onSelect: n,
                "aria-label": C.intl.string(C.t.Xm41aV),
                children: (0, t.jsx)(g.rX, {
                    children: (0, t.jsx)(g.Dr, {
                        id: "app-channel-open-in-full-view",
                        label: C.intl.string(C.t.IxVmZi),
                        action: () => (0, f.pX)((0, I.gu)((0, f.JK)().location.pathname)),
                    }),
                }),
            });
        },
        children: (e, i) => {
            let { isShown: s } = i;
            return (0, t.jsx)(x.Ay.Icon, {
                ...e,
                ref: l,
                onClick: () => n((e) => !e),
                tooltip: s ? null : a,
                icon: p.MoreHorizontalIcon,
                "aria-label": a,
                selected: s,
            });
        },
    });
}
function E(e) {
    let { channel: n } = e;
    return (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsx)(N.A, { channel: n }), (0, t.jsx)(j.A, { channel: n }), (0, t.jsx)(b, {})],
    });
}
var y = l(355622),
    v = l(268218),
    S = l(225142),
    _ = l(701785),
    T = l(885071),
    k = l(187360),
    R = l(353428),
    G = l(857071),
    L = l(335180),
    P = l(753806),
    w = l(456206),
    D = l(775427),
    F = l(138298),
    B = l(288254),
    H = l(873614),
    O = l(522556),
    U = l(799704),
    V = l(734057),
    z = l(31717),
    Y = l(71393),
    q = l(596344),
    M = l(203982),
    X = l(47167),
    K = l(5206),
    W = l(652215),
    $ = l(172039);
let J = (0, v.Fe)({
        createPromise: () =>
            Promise.all([
                l.e(245553),
                l.e(131992),
                l.e(791679),
                l.e(157317),
                l.e(123141),
                l.e(855151),
                l.e(885977),
                l.e(508371),
                l.e(24922),
                l.e(671367),
                l.e(369501),
                l.e(963333),
                l.e(966016),
                l.e(220803),
                l.e(79171),
                l.e(107970),
                l.e(955741),
                l.e(421225),
                l.e(183752),
            ]).then(l.bind(l, 804227)),
        webpackId: 804227,
        name: "Search",
        renderLoader: L.O7,
    }),
    Q = (0, v.Fe)({
        createPromise: () =>
            Promise.all([
                l.e(969016),
                l.e(903683),
                l.e(213704),
                l.e(791679),
                l.e(855151),
                l.e(18420),
                l.e(527552),
                l.e(671367),
                l.e(583518),
                l.e(428235),
                l.e(966016),
                l.e(462984),
                l.e(322274),
                l.e(820076),
                l.e(79171),
                l.e(272326),
                l.e(955741),
                l.e(886191),
                l.e(662368),
            ]).then(l.bind(l, 869084)),
        webpackId: 869084,
        name: "SearchResults",
        renderLoader: function () {
            return (0, t.jsx)(w.A, {});
        },
    });
function Z(e) {
    let { channelId: n, baseChannelId: m, channelViewSource: A = "Split View", isResourceChannelView: g } = e,
        p = (0, a.bG)([V.A], () => V.A.getChannel(n)),
        j = (0, a.bG)([Y.A], () => Y.A.getGuild(p?.getGuildId())),
        N = (0, X.Ay)(p),
        I = (0, a.bG)([G.A], () => j?.id != null && G.A.isLurking(j.id), [j]),
        b = (0, T.A)(n),
        v = (0, a.bG)([_.h], () => _.h.getResourceForChannel(j?.id, n)?.title),
        L = (0, d.vL)(p),
        w = (0, B.Uf)(p),
        Z = n === m,
        ee = Z && p?.type === W.rbe.GUILD_APP,
        en = (0, a.bG)([U.Ay], () => ee && U.Ay.getSection(n) === W.YvQ.SEARCH, [n, ee]),
        el = (0, D.J)({ guildId: j?.id, channelId: n }),
        et = i.useRef(!1);
    if (
        (i.useEffect(() => {
            null == p ||
                et.current ||
                ((et.current = !0),
                (0, u.zV)(W.HAw.CHANNEL_OPENED, { ...(0, o.q)(p.id), channel_view: A }),
                (0, h.A)({ channelId: p.id }));
        }, [p, A]),
        null == p || (null == j && !p.isPrivate()))
    )
        return null;
    let ei = [];
    return (I || Z || ei.push((0, t.jsx)(k.A, { channel: p }, "notifications")),
    ee && ei.push((0, t.jsx)(E, { channel: p }, "app-channel")),
    ei.push(
        (0, t.jsx)(
            x.Ay.Icon,
            {
                icon: s.XSmallIcon,
                tooltip: C.intl.string(C.t.cpT0Cq),
                onClick: () => {
                    (ee && null != el && P.A.cleanUpSearchState(el),
                        F.A.closeChannelSidebar(m),
                        ee && requestAnimationFrame(() => M._.dispatch(W.jej.FOCUS_CHAT_BUTTON)));
                },
            },
            "close",
        ),
    ),
    L)
        ? (0, t.jsx)(O.A, { guild: j, channelId: p.id })
        : null != w
          ? (0, t.jsx)(H.A, { guild: j, channelId: w })
          : (0, t.jsxs)(t.Fragment, {
                children: [
                    (0, t.jsx)(c.A, { channel: p, draftType: z.C.ChannelMessage }),
                    (0, t.jsx)(x.Ay, {
                        toolbar: ei,
                        innerClassName: ee ? $.D_ : void 0,
                        "aria-label": C.intl.string(C.t.BIYAqa),
                        children: ee
                            ? (0, t.jsx)(J, { guildId: j?.id, channelId: p.id, className: $.$P }, j?.id ?? p.id)
                            : (0, R.zF)({
                                  channel: p,
                                  channelName: b ? v : N,
                                  guild: j,
                                  inSidebar: !0,
                                  handleContextMenu: function (e) {
                                      null != p &&
                                          null != j &&
                                          (0, r.L3)(e, async () => {
                                              let { default: e } = await Promise.all([
                                                  l.e(926132),
                                                  l.e(375441),
                                                  l.e(947502),
                                                  l.e(343266),
                                                  l.e(412255),
                                                  l.e(63340),
                                                  l.e(309004),
                                                  l.e(430997),
                                                  l.e(379995),
                                                  l.e(544058),
                                                  l.e(591377),
                                                  l.e(35723),
                                                  l.e(256372),
                                                  l.e(29542),
                                                  l.e(135610),
                                              ]).then(l.bind(l, 834881));
                                              return (n) => (0, t.jsx)(e, { ...n, channel: p, guild: j });
                                          });
                                  },
                                  handleClick: Z
                                      ? void 0
                                      : function () {
                                            if (null == p) return;
                                            let e = q.A.getMessages(p.id);
                                            if (g) {
                                                ((0, f.pX)(W.BVt.CHANNEL(p.guild_id, p.id)),
                                                    (0, S.bN)(p.guild_id, null));
                                                return;
                                            }
                                            (0, f.uh)(p.guild_id, p.id, e.jumpTargetId);
                                        },
                              }),
                    }),
                    (0, t.jsx)("div", {
                        className: $.TE,
                        children: en
                            ? (0, t.jsx)(Q, { guildId: j?.id, channelId: p.id, className: $.V_ })
                            : (0, t.jsx)(K.A, { channel: p, guild: j, chatInputType: y.oU.SIDEBAR }, n),
                    }),
                ],
            });
}
