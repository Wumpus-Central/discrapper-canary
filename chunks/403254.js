(n.r(t), n.d(t, { default: () => v }));
var l = n(477900),
    s = n(582128),
    a = n(503698),
    r = n.n(a),
    i = n(164636),
    o = n(821609),
    u = n(367513),
    d = n(401843),
    c = n(552992),
    h = n(386467),
    A = n(853757),
    I = n(574172),
    T = n(203736),
    p = n(175203),
    C = n(461782),
    L = n(616356),
    m = n(734057),
    E = n(309010),
    P = n(628983),
    U = n(164617),
    M = n(284009),
    _ = n.n(M),
    w = n(442433),
    y = n(793574),
    O = n(326567),
    b = n(287809),
    f = n(480890),
    x = n(806931),
    R = n(652215),
    g = n(146587),
    S = n(344624);
let D = [c.z];
function v(e) {
    let { windowKey: t, channelId: a, participantId: c } = e,
        M = (0, i.bG)([m.A], () => m.A.getChannel(a)),
        v = (0, i.bG)([P.A], () => P.A.getParticipant(a, c), [a, c]),
        G = null != M && null != v,
        j = (0, i.bG)([E.Ay], () => E.Ay.getVoiceChannelId() === a);
    s.useEffect(() => {
        (G && j) || I.close(t);
    }, [G, j, t]);
    let k = s.useCallback(
            (e) => {
                let { unmountWindow: t } = e;
                (u.A.returnParticipant(a, c), t());
            },
            [a, c],
        ),
        B = (function (e) {
            let { channel: t } = e;
            return s.useCallback(
                (e, s, a, r) => {
                    if (null == t) return;
                    let i = { context: R.BRT.CALL_TILE_POPOUT };
                    switch (e.type) {
                        case x.lp.HIDDEN_STREAM:
                        case x.lp.STREAM:
                            (0, w.L3)(
                                s,
                                async () => {
                                    let { default: t } = await Promise.all([
                                        n.e(713708),
                                        n.e(189673),
                                        n.e(245996),
                                        n.e(700792),
                                        n.e(529422),
                                        n.e(309291),
                                        n.e(606913),
                                        n.e(58315),
                                        n.e(338618),
                                    ]).then(n.bind(n, 16001));
                                    return (n) =>
                                        (0, l.jsx)(t, {
                                            stream: e.stream,
                                            appContext: R.BRT.CALL_TILE_POPOUT,
                                            minimal: a,
                                            exitFullscreen: () => {},
                                            onInteraction: (0, f.s)("StreamContextMenu", y.A.CALL_TILE_POPOUT, {
                                                entrypoint: r,
                                                tileType: x.qs.STREAM,
                                                targetUserId: e.user.id,
                                            }),
                                            ...n,
                                        });
                                },
                                i,
                            );
                            return;
                        case x.lp.USER:
                            let o = b.default.getUser(e.id);
                            if (null != o) {
                                if (a)
                                    return (0, O.r)(s, o, t, i, (e, t) => {
                                        (0, f.s)(e, y.A.CALL_TILE_POPOUT, {
                                            entrypoint: x.GK.THREE_DOT,
                                            tileType: x.qs.USER,
                                            targetUserId: o.id,
                                        })(t);
                                    });
                                switch (t.type) {
                                    case R.rbe.DM:
                                        return (0, w.L3)(
                                            s,
                                            async () => {
                                                let { default: e } = await Promise.all([
                                                    n.e(790484),
                                                    n.e(24312),
                                                    n.e(622936),
                                                    n.e(216947),
                                                    n.e(463317),
                                                    n.e(926132),
                                                    n.e(393336),
                                                    n.e(723625),
                                                    n.e(776273),
                                                    n.e(713708),
                                                    n.e(893190),
                                                    n.e(146652),
                                                    n.e(391763),
                                                    n.e(491001),
                                                    n.e(571210),
                                                    n.e(375441),
                                                    n.e(88342),
                                                    n.e(189673),
                                                    n.e(311802),
                                                    n.e(698965),
                                                    n.e(797558),
                                                    n.e(576432),
                                                    n.e(229787),
                                                    n.e(451162),
                                                    n.e(235313),
                                                    n.e(576665),
                                                    n.e(947502),
                                                    n.e(579245),
                                                    n.e(965789),
                                                    n.e(245996),
                                                    n.e(935483),
                                                    n.e(700792),
                                                    n.e(552172),
                                                    n.e(838056),
                                                    n.e(150773),
                                                    n.e(529422),
                                                    n.e(823427),
                                                    n.e(508829),
                                                    n.e(309291),
                                                    n.e(97009),
                                                    n.e(307059),
                                                    n.e(516054),
                                                    n.e(17244),
                                                    n.e(298199),
                                                    n.e(861649),
                                                    n.e(439778),
                                                ]).then(n.bind(n, 385913));
                                                return (n) =>
                                                    (0, l.jsx)(e, {
                                                        ...n,
                                                        showChannelCallItems: !0,
                                                        showMediaItems: !0,
                                                        user: o,
                                                        channel: t,
                                                        showModalItems: !0,
                                                        onInteraction: (0, f.s)(
                                                            "DMUserContextMenu",
                                                            y.A.CALL_TILE_POPOUT,
                                                            { entrypoint: r, tileType: x.qs.USER, targetUserId: o.id },
                                                        ),
                                                    });
                                            },
                                            i,
                                        );
                                    case R.rbe.GROUP_DM:
                                        return (0, w.L3)(
                                            s,
                                            async () => {
                                                let { default: e } = await Promise.all([
                                                    n.e(790484),
                                                    n.e(24312),
                                                    n.e(622936),
                                                    n.e(216947),
                                                    n.e(463317),
                                                    n.e(926132),
                                                    n.e(723625),
                                                    n.e(776273),
                                                    n.e(713708),
                                                    n.e(893190),
                                                    n.e(146652),
                                                    n.e(166495),
                                                    n.e(571210),
                                                    n.e(88342),
                                                    n.e(189673),
                                                    n.e(311802),
                                                    n.e(698965),
                                                    n.e(797558),
                                                    n.e(576432),
                                                    n.e(229787),
                                                    n.e(451162),
                                                    n.e(235313),
                                                    n.e(576665),
                                                    n.e(579245),
                                                    n.e(624198),
                                                    n.e(245996),
                                                    n.e(700792),
                                                    n.e(552172),
                                                    n.e(529422),
                                                    n.e(823427),
                                                    n.e(309291),
                                                    n.e(307059),
                                                    n.e(843326),
                                                ]).then(n.bind(n, 183245));
                                                return (n) =>
                                                    (0, l.jsx)(e, {
                                                        ...n,
                                                        showChannelCallItems: !0,
                                                        showMediaItems: !0,
                                                        showChatItems: !1,
                                                        user: o,
                                                        channel: t,
                                                        showModalItems: !0,
                                                        onInteraction: (0, f.s)(
                                                            "GroupDMUserContextMenu",
                                                            y.A.CALL_TILE_POPOUT,
                                                            { entrypoint: r, tileType: x.qs.USER, targetUserId: o.id },
                                                        ),
                                                    });
                                            },
                                            i,
                                        );
                                    case R.rbe.GUILD_VOICE:
                                    case R.rbe.PUBLIC_THREAD:
                                    case R.rbe.PRIVATE_THREAD:
                                        let e = t.getGuildId();
                                        return (
                                            _()(null != e, "GuildID null for guild voice channel"),
                                            (0, w.L3)(
                                                s,
                                                async () => {
                                                    let { default: s } = await Promise.all([
                                                        n.e(24312),
                                                        n.e(622936),
                                                        n.e(216947),
                                                        n.e(463317),
                                                        n.e(723625),
                                                        n.e(713708),
                                                        n.e(893190),
                                                        n.e(21921),
                                                        n.e(676418),
                                                        n.e(166495),
                                                        n.e(571210),
                                                        n.e(88342),
                                                        n.e(189673),
                                                        n.e(311802),
                                                        n.e(698965),
                                                        n.e(797558),
                                                        n.e(576432),
                                                        n.e(229787),
                                                        n.e(451162),
                                                        n.e(235313),
                                                        n.e(576665),
                                                        n.e(579245),
                                                        n.e(624198),
                                                        n.e(939171),
                                                        n.e(144472),
                                                        n.e(245996),
                                                        n.e(700792),
                                                        n.e(552172),
                                                        n.e(529422),
                                                        n.e(823427),
                                                        n.e(495861),
                                                        n.e(309291),
                                                        n.e(307059),
                                                        n.e(343116),
                                                        n.e(470314),
                                                        n.e(70515),
                                                        n.e(404524),
                                                        n.e(654148),
                                                        n.e(666939),
                                                        n.e(281165),
                                                        n.e(184841),
                                                    ]).then(n.bind(n, 107632));
                                                    return (n) =>
                                                        (0, l.jsx)(s, {
                                                            ...n,
                                                            showMediaItems: !0,
                                                            showChannelCallItems: !0,
                                                            showChatItems: !1,
                                                            user: o,
                                                            channel: t,
                                                            guildId: e,
                                                            showModalItems: !0,
                                                            onInteraction: (0, f.s)(
                                                                "GuildChannelUserContextMenu",
                                                                y.A.CALL_TILE_POPOUT,
                                                                {
                                                                    entrypoint: r,
                                                                    tileType: x.qs.USER,
                                                                    targetUserId: o.id,
                                                                },
                                                            ),
                                                        });
                                                },
                                                i,
                                            )
                                        );
                                }
                            }
                            return;
                        case x.lp.ACTIVITY:
                            return;
                    }
                },
                [t],
            );
        })({ channel: M }),
        N = (0, i.bG)([L.A], () => !!(0, x.Ay)(v) && null == L.A.getActiveStreamForApplicationStream(v.stream)),
        V = s.useCallback(() => {
            (0, x.Ay)(v) && (0, d.A9)(v.stream, { forceMultiple: !0 });
        }, [v]),
        q = s.useMemo(
            () =>
                null == v
                    ? g.intl.string(g.t.lfzt24)
                    : v.type === x.lp.USER
                      ? v.user.username
                      : v.type === x.lp.STREAM
                        ? g.intl.formatToPlainString(g.t["/DC1y9"], { username: v.user.username })
                        : g.intl.string(g.t["8vlBo7"]),
            [v],
        ),
        H = (0, T.A)();
    return (0, l.jsx)(A.A, {
        withTitleBar: !0,
        keybinds: D,
        windowKey: t,
        title: q,
        channelId: a,
        onBeforeUnload: k,
        appContext: R.BRT.CALL_TILE_POPOUT,
        hideModals: !0,
        children: G
            ? (0, l.jsx)(h.A.Provider, {
                  value: M.guild_id,
                  children: (0, l.jsx)(o.N, {
                      theme: R.NJ8.ONYX,
                      children: (e) =>
                          (0, l.jsx)(C.Ay, {
                              timeout: 2e3,
                              children: (t) =>
                                  (0, l.jsx)("div", {
                                      className: r()(S.V, e),
                                      onMouseMove: t.onActive,
                                      onMouseDown: t.onActive,
                                      onMouseLeave: t.onForceIdle,
                                      children: (0, l.jsx)(p.Ay, {
                                          className: S.V,
                                          participant: v,
                                          channel: M,
                                          width: H.width,
                                          inCall: !0,
                                          popoutType: U.N.CALL_TILE,
                                          focused: !0,
                                          noBorder: !0,
                                          onContextMenu: B,
                                          onClick: N ? V : void 0,
                                      }),
                                  }),
                          }),
                  }),
              })
            : null,
    });
}
