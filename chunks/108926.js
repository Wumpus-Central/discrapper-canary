(l.d(n, { A: () => q }), l(321073));
var t = l(477900),
    i = l(582128),
    a = l(855986),
    s = l(789645),
    r = l(442433),
    c = l(738876),
    o = l(323073),
    u = l(149468),
    d = l(889812),
    h = l(973854),
    g = l(265872),
    m = l(165862),
    A = l(477782),
    p = l(365199),
    j = l(58736),
    f = l(287074),
    x = l(976860),
    N = l(494208),
    b = l(964167),
    C = l(146587);
function I() {
    let [e, n] = i.useState(!1),
        l = i.useRef(null),
        a = C.intl.string(C.t["UKOtz+"]);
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
            return (0, t.jsx)(m.W, {
                "data-menu-migrated": !0,
                navId: "app-channel-chat-panel-overflow",
                onClose: n,
                onSelect: n,
                "aria-label": C.intl.string(C.t.Xm41aV),
                children: (0, t.jsx)(A.rX, {
                    children: (0, t.jsx)(A.Dr, {
                        id: "app-channel-open-in-full-view",
                        label: C.intl.string(C.t.IxVmZi),
                        action: () => (0, x.pX)((0, b.gu)((0, x.JK)().location.pathname)),
                    }),
                }),
            });
        },
        children: (e, i) => {
            let { isShown: s } = i;
            return (0, t.jsx)(j.Ay.Icon, {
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
        children: [(0, t.jsx)(N.A, { channel: n }), (0, t.jsx)(f.A, { channel: n }), (0, t.jsx)(I, {})],
    });
}
var _ = l(355622),
    y = l(225142),
    T = l(701785),
    S = l(885071),
    v = l(187360),
    k = l(353428),
    R = l(857071),
    G = l(138298),
    L = l(288254),
    P = l(873614),
    O = l(522556),
    w = l(734057),
    D = l(31717),
    B = l(71393),
    H = l(596344),
    F = l(203982),
    U = l(47167),
    V = l(5206),
    Y = l(652215),
    M = l(172039);
function q(e) {
    let { channelId: n, baseChannelId: g, channelViewSource: m = "Split View", isResourceChannelView: A } = e,
        p = (0, a.bG)([w.A], () => w.A.getChannel(n)),
        f = (0, a.bG)([B.A], () => B.A.getGuild(p?.getGuildId())),
        N = (0, U.Ay)(p),
        b = (0, a.bG)([R.A], () => f?.id != null && R.A.isLurking(f.id), [f]),
        I = (0, S.A)(n),
        q = (0, a.bG)([T.h], () => T.h.getResourceForChannel(f?.id, n)?.title),
        X = (0, o.vL)(p),
        z = (0, L.Uf)(p),
        K = i.useRef(!1);
    if (
        (i.useEffect(() => {
            null == p ||
                K.current ||
                ((K.current = !0),
                (0, u.zV)(Y.HAw.CHANNEL_OPENED, { ...(0, d.q)(p.id), channel_view: m }),
                (0, h.A)({ channelId: p.id }));
        }, [p, m]),
        null == p || (null == f && !p.isPrivate()))
    )
        return null;
    let W = n === g,
        $ = [];
    b || W || $.push((0, t.jsx)(v.A, { channel: p }, "notifications"));
    let J = W && p.type === Y.rbe.GUILD_APP;
    return (J && $.push((0, t.jsx)(E, { channel: p }, "app-channel")),
    $.push(
        (0, t.jsx)(
            j.Ay.Icon,
            {
                icon: s.XSmallIcon,
                tooltip: C.intl.string(C.t.cpT0Cq),
                onClick: () => {
                    (G.A.closeChannelSidebar(g), J && F._.dispatch(Y.jej.FOCUS_CHAT_BUTTON));
                },
            },
            "close",
        ),
    ),
    X)
        ? (0, t.jsx)(O.A, { guild: f, channelId: p.id })
        : null != z
          ? (0, t.jsx)(P.A, { guild: f, channelId: z })
          : (0, t.jsxs)(t.Fragment, {
                children: [
                    (0, t.jsx)(c.A, { channel: p, draftType: D.C.ChannelMessage }),
                    (0, t.jsx)(j.Ay, {
                        toolbar: $,
                        "aria-label": C.intl.string(C.t.BIYAqa),
                        children: (0, k.zF)({
                            channel: p,
                            channelName: I ? q : N,
                            guild: f,
                            inSidebar: !0,
                            handleContextMenu: function (e) {
                                null != p &&
                                    null != f &&
                                    (0, r.L3)(e, async () => {
                                        let { default: e } = await Promise.all([
                                            l.e(926132),
                                            l.e(363709),
                                            l.e(947502),
                                            l.e(343266),
                                            l.e(309004),
                                            l.e(412255),
                                            l.e(63340),
                                            l.e(430997),
                                            l.e(379995),
                                            l.e(544058),
                                            l.e(591377),
                                            l.e(35723),
                                            l.e(256372),
                                            l.e(29542),
                                            l.e(135610),
                                        ]).then(l.bind(l, 834881));
                                        return (n) => (0, t.jsx)(e, { ...n, channel: p, guild: f });
                                    });
                            },
                            handleClick: W
                                ? void 0
                                : function () {
                                      if (null == p) return;
                                      let e = H.A.getMessages(p.id);
                                      if (A) {
                                          ((0, x.pX)(Y.BVt.CHANNEL(p.guild_id, p.id)), (0, y.bN)(p.guild_id, null));
                                          return;
                                      }
                                      (0, x.uh)(p.guild_id, p.id, e.jumpTargetId);
                                  },
                        }),
                    }),
                    (0, t.jsx)("div", {
                        className: M.T,
                        children: (0, t.jsx)(V.A, { channel: p, guild: f, chatInputType: _.oU.SIDEBAR }, n),
                    }),
                ],
            });
}
