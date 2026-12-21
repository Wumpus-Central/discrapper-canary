(l.d(n, { A: () => q }), l(321073));
var t = l(477900),
    i = l(582128),
    a = l(855986),
    r = l(789645),
    s = l(442433),
    c = l(738876),
    o = l(323073),
    u = l(149468),
    d = l(889812),
    h = l(973854),
    g = l(954040),
    A = l(165862),
    m = l(477782),
    p = l(365199),
    x = l(58736),
    j = l(287074),
    f = l(976860),
    N = l(494208),
    C = l(964167),
    b = l(146587);
function I() {
    let [e, n] = i.useState(!1),
        l = i.useRef(null),
        a = b.intl.string(b.t["UKOtz+"]);
    return (0, t.jsx)(g.Y, {
        targetElementRef: l,
        shouldShow: e,
        animation: g.Y.Animation.NONE,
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
                "aria-label": b.intl.string(b.t.Xm41aV),
                children: (0, t.jsx)(m.rX, {
                    children: (0, t.jsx)(m.Dr, {
                        id: "app-channel-open-in-full-view",
                        label: b.intl.string(b.t.IxVmZi),
                        action: () => (0, f.pX)((0, C.gu)((0, f.JK)().location.pathname)),
                    }),
                }),
            });
        },
        children: (e, i) => {
            let { isShown: r } = i;
            return (0, t.jsx)(x.Ay.Icon, {
                ...e,
                ref: l,
                onClick: () => n((e) => !e),
                tooltip: r ? null : a,
                icon: p.MoreHorizontalIcon,
                "aria-label": a,
                selected: r,
            });
        },
    });
}
function E(e) {
    let { channel: n } = e;
    return (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsx)(N.A, { channel: n }), (0, t.jsx)(j.A, { channel: n }), (0, t.jsx)(I, {})],
    });
}
var y = l(355622),
    T = l(225142),
    _ = l(701785),
    v = l(885071),
    S = l(187360),
    k = l(353428),
    R = l(857071),
    G = l(138298),
    L = l(288254),
    w = l(873614),
    D = l(522556),
    B = l(734057),
    F = l(31717),
    O = l(71393),
    P = l(596344),
    H = l(203982),
    V = l(47167),
    U = l(5206),
    X = l(652215),
    Y = l(172039);
function q(e) {
    let { channelId: n, baseChannelId: g, channelViewSource: A = "Split View", isResourceChannelView: m } = e,
        p = (0, a.bG)([B.A], () => B.A.getChannel(n)),
        j = (0, a.bG)([O.A], () => O.A.getGuild(p?.getGuildId())),
        N = (0, V.Ay)(p),
        C = (0, a.bG)([R.A], () => j?.id != null && R.A.isLurking(j.id), [j]),
        I = (0, v.A)(n),
        q = (0, a.bG)([_.h], () => _.h.getResourceForChannel(j?.id, n)?.title),
        M = (0, o.vL)(p),
        z = (0, L.Uf)(p),
        K = i.useRef(!1);
    if (
        (i.useEffect(() => {
            null == p ||
                K.current ||
                ((K.current = !0),
                (0, u.zV)(X.HAw.CHANNEL_OPENED, { ...(0, d.q)(p.id), channel_view: A }),
                (0, h.A)({ channelId: p.id }));
        }, [p, A]),
        null == p || (null == j && !p.isPrivate()))
    )
        return null;
    let W = n === g,
        $ = [];
    C || W || $.push((0, t.jsx)(S.A, { channel: p }, "notifications"));
    let Z = W && p.type === X.rbe.GUILD_APP;
    return (Z && $.push((0, t.jsx)(E, { channel: p }, "app-channel")),
    $.push(
        (0, t.jsx)(
            x.Ay.Icon,
            {
                icon: r.XSmallIcon,
                tooltip: b.intl.string(b.t.cpT0Cq),
                onClick: () => {
                    (G.A.closeChannelSidebar(g), Z && H._.dispatch(X.jej.FOCUS_CHAT_BUTTON));
                },
            },
            "close",
        ),
    ),
    M)
        ? (0, t.jsx)(D.A, { guild: j, channelId: p.id })
        : null != z
          ? (0, t.jsx)(w.A, { guild: j, channelId: z })
          : (0, t.jsxs)(t.Fragment, {
                children: [
                    (0, t.jsx)(c.A, { channel: p, draftType: F.C.ChannelMessage }),
                    (0, t.jsx)(x.Ay, {
                        toolbar: $,
                        "aria-label": b.intl.string(b.t.BIYAqa),
                        children: (0, k.zF)({
                            channel: p,
                            channelName: I ? q : N,
                            guild: j,
                            inSidebar: !0,
                            handleContextMenu: function (e) {
                                null != p &&
                                    null != j &&
                                    (0, s.L3)(e, async () => {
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
                            handleClick: W
                                ? void 0
                                : function () {
                                      if (null == p) return;
                                      let e = P.A.getMessages(p.id);
                                      if (m) {
                                          ((0, f.pX)(X.BVt.CHANNEL(p.guild_id, p.id)), (0, T.bN)(p.guild_id, null));
                                          return;
                                      }
                                      (0, f.uh)(p.guild_id, p.id, e.jumpTargetId);
                                  },
                        }),
                    }),
                    (0, t.jsx)("div", {
                        className: Y.T,
                        children: (0, t.jsx)(U.A, { channel: p, guild: j, chatInputType: y.oU.SIDEBAR }, n),
                    }),
                ],
            });
}
