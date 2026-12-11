n.d(t, { l: () => B });
var i = n(582128),
    r = n(855986),
    a = n(308368),
    s = n(273626),
    l = n(597798),
    o = n(212245),
    d = n(933958),
    c = n(211449),
    u = n(969151),
    _ = n(95701),
    E = n(734057),
    A = n(977997),
    f = n(776677),
    h = n(550151),
    I = n(55730),
    p = n(874546),
    m = n(765379),
    g = n(946255),
    T = n(323073),
    S = n(688810),
    N = n(429913),
    C = n(878014),
    O = n(366430),
    R = n(498642),
    y = n(71393),
    L = n(491009),
    b = n(576705),
    D = n(994500),
    v = n(309010),
    P = n(894768),
    M = n(287809),
    U = n(689168),
    w = n(723702),
    G = n(928550),
    x = n(652215),
    k = n(917550),
    F = n(146587);
function B(e) {
    let t,
        {
            activity: n,
            embeddedActivity: B,
            user: V,
            onGameJoin: H,
            onClose: j,
            location: W,
            supportsAskToJoin: Y = !0,
        } = e,
        { analyticsLocations: K } = (0, S.Ay)(W ?? []),
        [$, z] = i.useState(!1),
        X = B?.applicationId ?? n?.application_id,
        q = null != B || (0, m.A)(n),
        Q = (0, r.bG)([M.default], () => M.default.getCurrentUser()),
        Z = V.id === Q?.id,
        J = (function (e) {
            let { channelId: t, userId: n, activity: i } = e,
                r = E.A.getChannel(t);
            return (
                (i?.session_id == null || (null != r && (0, _.pQ)(r.type))
                    ? t
                    : A.A.getVoiceStateForSession(n, i?.session_id)?.channelId) ?? void 0
            );
        })({ channelId: (0, u.H)(B?.location), userId: V.id, activity: n }),
        ee = (0, G.au)(X),
        et = q || (0, I.A)(n, x.jUm.SUPPORTS_JOIN_URL) || null != ee,
        en = (0, r.bG)([d.Ay], () =>
            Array.from(d.Ay.getSelfEmbeddedActivities().values()).some((e) => {
                let { applicationId: t, location: i } = e;
                return (t === n?.application_id || t === B?.applicationId) && (0, u.H)(i) === J;
            }),
        ),
        ei = (0, r.bG)(
            [U.A],
            () => null != n && null != n.application_id && U.A.getState(n.application_id, x.xL.JOIN) === x.eAD.LOADING,
        ),
        er = (0, N.h)(X),
        ea = (0, O.VS)(er),
        es = (0, h.vG)({ userId: V.id, activity: n, channelId: J, application: er }),
        el = (0, r.bG)([E.A], () => E.A.getChannel(J), [J]),
        eo = (0, T.vL)(el),
        ed = (0, r.bG)([E.A, y.A, R.A, D.A, v.Ay, A.A, b.A, L.A, P.A, d.Ay], () =>
            null != B
                ? es === h.Gy.CAN_JOIN
                    ? f.o.CAN_JOIN
                    : f.o.CANNOT_JOIN
                : (0, f.A)({
                      user: V,
                      activity: n,
                      application: er,
                      channelId: J,
                      currentUser: Q,
                      isContentGated: eo,
                      isEmbedded: q,
                      ChannelStore: E.A,
                      GuildStore: y.A,
                      GuildMemberCountStore: R.A,
                      RelationshipStore: D.A,
                      SelectedChannelStore: v.Ay,
                      VoiceStateStore: A.A,
                      PermissionStore: b.A,
                      LocalActivityStore: L.A,
                      SelfPresenceStore: P.A,
                      EmbeddedActivitiesStore: d.Ay,
                  }),
        ),
        ec = (0, r.bG)(
            [d.Ay],
            () =>
                !!Array.from(d.Ay.getSelfEmbeddedActivities().values()).some(
                    (e) => e.applicationId === B?.applicationId && e.location.id === B?.location.id,
                ),
        ),
        eu = (0, o.p)();
    if ((!q && !(0, p.Ay)(n)) || (q && null == B && (null == n || !(0, I.A)(n, x.jUm.CONTEXTLESS)))) return null;
    let e_ = !w.isPlatformEmbedded;
    if (!((0, I.A)(n, x.jUm.JOIN) || q) || null == X) return null;
    let eE = (!q && ed === f.o.JOINED) || (q && ec),
        eA = !Z || q,
        ef = eA && !eE && (e_ || et) && !$ && !en;
    eE
        ? (t = F.intl.string(F.t.TYSymS))
        : eA
          ? e_ || et || null == n || (t = F.intl.formatToPlainString(F.t.SqJBnN, { name: n.name }))
          : (t = F.intl.string(F.t["0OiwfH"]));
    let eh = B?.launchId ?? n?.session_id;
    if ((ed === f.o.CANNOT_JOIN && !Y) || (ed === f.o.CANNOT_JOIN && (0, C.D)(er)) || (!ef && !$ && null == t))
        return null;
    let eI = ed === f.o.CAN_JOIN ? F.intl.string(F.t.VJlc0S) : F.intl.string(F.t.OKsSCR);
    return (
        eE && (eI = F.intl.string(F.t.DPfdsq)),
        {
            buttonCTA: eI,
            tooltip: t,
            handleJoinRequest: async function () {
                let e = !1;
                async function t() {
                    let e;
                    (z(!0),
                        null != n &&
                            (e = await a.A.sendActivityInviteUser({
                                type: x.xL.JOIN_REQUEST,
                                userId: V.id,
                                activity: n,
                                location: x.ThZ.USER_ACTIVITY_ACTIONS,
                            })),
                        null != e && l.default.selectPrivateChannel(e.id));
                }
                if (q && !ea) {
                    if (null == X) return;
                    if (ed !== f.o.CAN_JOIN) return t();
                    if (
                        (e = await (0, c.A)({
                            applicationId: X,
                            activityChannelId: J,
                            locationObject: eu.location,
                            analyticsLocations: K,
                        }))
                    )
                        return void j?.();
                }
                if (!e) {
                    if (ed === f.o.CAN_JOIN) {
                        (H?.(),
                            (async function (e, t) {
                                if (null == eh || null == X) return;
                                let n = (0, I.A)(t, x.jUm.EMBEDDED),
                                    i = v.Ay.getVoiceChannelId(),
                                    r = E.A.getChannel(i);
                                (await s.A.join({
                                    userId: e.id,
                                    sessionId: eh,
                                    applicationId: X,
                                    channelId: i,
                                    messageId: null,
                                    intent: k.W.PLAY,
                                    embedded: n,
                                    locationObject: eu.location,
                                    analyticsLocations: K,
                                }),
                                    n ||
                                        (0, g.A)({
                                            type: x.UqL.JOIN,
                                            userId: e.id,
                                            guildId: r?.guild_id,
                                            channelId: i,
                                            channelType: r?.type,
                                            applicationId: X,
                                            partyId: null != t ? t?.party?.id : "",
                                            locationObject: eu.location,
                                            analyticsLocations: K,
                                        }));
                            })(V, n),
                            j?.());
                        return;
                    }
                    await t();
                }
            },
            isEnabled: ef,
            isJoining: ei,
            isEmbedded: q,
        }
    );
}
