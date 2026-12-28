(l.d(n, { A: () => K }), l(321073));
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
    m = l(26430),
    A = l(58736),
    g = l(287074),
    x = l(976860),
    p = l(494208),
    j = l(964167),
    N = l(146587);
function f(e) {
    let { channel: n } = e,
        l = N.intl.string(N.t.IxVmZi);
    return (0, t.jsxs)(t.Fragment, {
        children: [
            (0, t.jsx)(p.A, { channel: n }),
            (0, t.jsx)(g.A, { channel: n }),
            (0, t.jsx)(A.Ay.Icon, {
                icon: m.MaximizeIcon,
                tooltip: l,
                "aria-label": l,
                onClick: () => (0, x.pX)((0, j.gu)((0, x.JK)().location.pathname)),
            }),
        ],
    });
}
var I = l(355622),
    C = l(268218),
    b = l(225142),
    y = l(701785),
    E = l(885071),
    _ = l(187360),
    S = l(353428),
    v = l(857071),
    T = l(335180),
    k = l(753806),
    G = l(456206),
    R = l(775427),
    L = l(138298),
    P = l(288254),
    D = l(873614),
    w = l(522556),
    F = l(799704),
    B = l(734057),
    H = l(31717),
    O = l(71393),
    U = l(596344),
    V = l(203982),
    z = l(47167),
    M = l(5206),
    q = l(652215),
    Y = l(172039);
let X = (0, C.Fe)({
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
        renderLoader: T.O7,
    }),
    $ = (0, C.Fe)({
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
            return (0, t.jsx)(G.A, {});
        },
    });
function K(e) {
    let { channelId: n, baseChannelId: m, channelViewSource: g = "Split View", isResourceChannelView: p } = e,
        j = (0, a.bG)([B.A], () => B.A.getChannel(n)),
        C = (0, a.bG)([O.A], () => O.A.getGuild(j?.getGuildId())),
        T = (0, z.Ay)(j),
        G = (0, a.bG)([v.A], () => C?.id != null && v.A.isLurking(C.id), [C]),
        K = (0, E.A)(n),
        W = (0, a.bG)([y.h], () => y.h.getResourceForChannel(C?.id, n)?.title),
        J = (0, d.vL)(j),
        Q = (0, P.Uf)(j),
        Z = n === m,
        ee = Z && j?.type === q.rbe.GUILD_APP,
        en = (0, a.bG)([F.Ay], () => ee && F.Ay.getSection(n) === q.YvQ.SEARCH, [n, ee]),
        el = (0, R.J)({ guildId: C?.id, channelId: n }),
        et = i.useRef(!1);
    if (
        (i.useEffect(() => {
            null == j ||
                et.current ||
                ((et.current = !0),
                (0, u.zV)(q.HAw.CHANNEL_OPENED, { ...(0, o.q)(j.id), channel_view: g }),
                (0, h.A)({ channelId: j.id }));
        }, [j, g]),
        null == j || (null == C && !j.isPrivate()))
    )
        return null;
    let ei = [];
    return (G || Z || ei.push((0, t.jsx)(_.A, { channel: j }, "notifications")),
    ee && ei.push((0, t.jsx)(f, { channel: j }, "app-channel")),
    ei.push(
        (0, t.jsx)(
            A.Ay.Icon,
            {
                icon: s.XSmallIcon,
                tooltip: N.intl.string(N.t.cpT0Cq),
                onClick: () => {
                    (ee && null != el && k.A.cleanUpSearchState(el),
                        L.A.closeChannelSidebar(m),
                        ee && requestAnimationFrame(() => V._.dispatch(q.jej.FOCUS_CHAT_BUTTON)));
                },
            },
            "close",
        ),
    ),
    J)
        ? (0, t.jsx)(w.A, { guild: C, channelId: j.id })
        : null != Q
          ? (0, t.jsx)(D.A, { guild: C, channelId: Q })
          : (0, t.jsxs)(t.Fragment, {
                children: [
                    (0, t.jsx)(c.A, { channel: j, draftType: H.C.ChannelMessage }),
                    (0, t.jsx)(A.Ay, {
                        toolbar: ei,
                        innerClassName: ee ? Y.D_ : void 0,
                        "aria-label": N.intl.string(N.t.BIYAqa),
                        children: ee
                            ? (0, t.jsx)(X, { guildId: C?.id, channelId: j.id, className: Y.$P }, C?.id ?? j.id)
                            : (0, S.zF)({
                                  channel: j,
                                  channelName: K ? W : T,
                                  guild: C,
                                  inSidebar: !0,
                                  handleContextMenu: function (e) {
                                      null != j &&
                                          null != C &&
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
                                              return (n) => (0, t.jsx)(e, { ...n, channel: j, guild: C });
                                          });
                                  },
                                  handleClick: Z
                                      ? void 0
                                      : function () {
                                            if (null == j) return;
                                            let e = U.A.getMessages(j.id);
                                            if (p) {
                                                ((0, x.pX)(q.BVt.CHANNEL(j.guild_id, j.id)),
                                                    (0, b.bN)(j.guild_id, null));
                                                return;
                                            }
                                            (0, x.uh)(j.guild_id, j.id, e.jumpTargetId);
                                        },
                              }),
                    }),
                    (0, t.jsx)("div", {
                        className: Y.TE,
                        children: en
                            ? (0, t.jsx)($, { guildId: C?.id, channelId: j.id, className: Y.V_ })
                            : (0, t.jsx)(M.A, { channel: j, guild: C, chatInputType: I.oU.SIDEBAR }, n),
                    }),
                ],
            });
}
