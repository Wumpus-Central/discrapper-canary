var i = t(477900),
    l = t(582128),
    s = t(554146),
    a = t(789645),
    r = t(534890),
    o = t(367513),
    c = t(738876),
    u = t(47167),
    d = t(5206),
    A = t(812771),
    h = t(355622),
    m = t(826673),
    g = t(58736),
    C = t(31717),
    x = t(203982),
    f = t(43189),
    p = t(652215),
    E = t(49999),
    I = t(792996),
    j = t(62502);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n, guild: t, maxWidth: v, minWidth: N, canFloat: _ } = e,
                T = (0, u.Ay)(n);
            l.useEffect(() => {
                (0, m.Dr)(s.M.CALL_CHAT_BUTTON_TEXT_IN_VOICE_COACH_MARK, { dismissAction: E.i.AUTO });
            }, []);
            let S = l.useCallback(() => {
                    (o.A.updateChatOpen(n.id, !1), x._.safeDispatch(p.jej.FOCUS_CHAT_BUTTON));
                }, [n.id]),
                b = (0, i.jsx)(g.Ay.Icon, { icon: a.XSmallIcon, tooltip: I.intl.string(I.t.cpT0Cq), onClick: S });
            return (0, i.jsxs)(A.A, {
                sidebarType: A.X.CallChatSidebar,
                maxWidth: v,
                minWidth: N,
                canFloat: _,
                floatingLayer: f.Ay,
                children: [
                    (0, i.jsx)(c.A, { channel: n, draftType: C.C.ChannelMessage }),
                    (0, i.jsxs)(g.Ay, {
                        toolbar: b,
                        "aria-label": I.intl.string(I.t.BIYAqa),
                        children: [
                            (0, i.jsx)(g.Ay.ChannelIcon, { icon: r.ChatIcon, "aria-label": I.intl.string(I.t.Kx5kCN) }),
                            (0, i.jsx)(g.Ay.Title, { children: T }),
                        ],
                    }),
                    (0, i.jsx)("div", {
                        className: j.T,
                        children: (0, i.jsx)(d.A, { channel: n, guild: t, chatInputType: h.oU.SIDEBAR }, n.id),
                    }),
                ],
            });
        },
    },
);
