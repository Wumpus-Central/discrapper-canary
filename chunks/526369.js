n(321073);
var i = n(477900),
    l = n(582128),
    a = n(613412),
    s = n(121894),
    r = n(855986),
    o = n(554146),
    c = n(933958),
    d = n(782091),
    u = n(139286),
    p = n(628983),
    h = n(826673),
    A = n(855687),
    m = n(267102),
    g = n(511205),
    x = n(530804),
    C = n(71393),
    f = n(576705),
    I = n(686502),
    N = n(175203),
    E = n(263854),
    y = n(652215),
    j = n(886179);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    participants: t,
                    onClick: n,
                    onDoubleClick: T,
                    onContextMenu: _,
                    channel: v,
                    className: S,
                    inCall: P,
                    totalNumberOfParticipants: O,
                    popoutType: R,
                } = e,
                L = (0, m.Us)() === y.BRT.POPOUT,
                b = (0, r.bG)([C.A], () => C.A.getGuild(v.guild_id), [v.guild_id]),
                { dismissedActivityEntryPointTileChannel: U } = (0, E.P)(),
                M = (0, r.bG)([p.A], () => p.A.getUserParticipantCount(v.id), [v]),
                w = (0, x.vp)(v.id, t),
                D = l.useCallback(() => {
                    (0, s.r)(() => {
                        E.P.setState({ dismissedActivityEntryPointTileChannel: v.id });
                    });
                }, [v.id]);
            l.useEffect(() => {
                null != U &&
                    v.id !== U &&
                    (0, s.r)(() => {
                        E.P.setState({ dismissedActivityEntryPointTileChannel: null });
                    });
            }, [v.id, U]);
            let V = (0, r.bG)([f.A], () => v.isPrivate() || (0, A.K)(f.A, b, v), [b, v]),
                G = b?.afkChannelId === v.id,
                k = v.userLimit <= 0 || v.userLimit > 1,
                B = (0, r.bG)([c.Ay], () => c.Ay.getEmbeddedActivitiesForChannel(v.id).length <= 0),
                F = (0, h.HX)(o.M.VC_TILE_ACTIVITIES_ENTRY_POINT),
                H = (0, d.et)(v.id) !== d.xy.CAN_LAUNCH,
                z = null != U && U === v.id,
                W = w.map(
                    (e) => (t) =>
                        (0, i.jsx)(
                            N.Ay,
                            {
                                participant: e,
                                channel: v,
                                className: j.V,
                                onClick: n,
                                onDoubleClick: T,
                                onContextMenu: _,
                                inCall: P,
                                width: t,
                                popoutType: R,
                            },
                            e.id,
                        ),
                );
            (0, u.A)(
                {
                    type: a.ImpressionTypes.VIEW,
                    name: a.ImpressionNames.CHANNEL_CALL_VIDEO_GRID_VIEW,
                    properties: {
                        total_participants: O,
                        can_invite: V,
                        is_afk_channel: G,
                        channel_user_limit: v.userLimit,
                    },
                },
                { trackOnInitialLoad: !0 },
                [],
            );
            let Y = B && !H;
            null != b &&
                !G &&
                !v.isGuildStageVoice() &&
                (M >= 2 && Y && !F && !z
                    ? W.push((e) =>
                          (0, i.jsx)(I.y, {
                              channel: v,
                              guild: b,
                              width: e,
                              inPopout: L,
                              handleClose: D,
                              userParticipantCount: M,
                          }),
                      )
                    : k &&
                      1 === M &&
                      V &&
                      W.push((e) =>
                          (0, i.jsx)(I.y, {
                              channel: v,
                              guild: b,
                              width: e,
                              inPopout: L,
                              handleClose: D,
                              userParticipantCount: M,
                              activitiesEnabled: Y,
                          }),
                      ));
            let X = l.useCallback((e) => w[e]?.id ?? "empty-tile", [w]);
            return (0, i.jsx)(g.A, { className: S, keyExtractor: X, paddingTop: 64, paddingBottom: 64, children: W });
        },
    },
);
