n.d(t, {
    LK: () => eI,
    rW: () => ec,
    od: () => eT,
    su: () => e_,
    tk: () => eA,
    Ue: () => eh,
    _H: () => eE,
    gk: () => em,
    i5: () => eg,
    CS: () => ef,
    Ir: () => ep,
});
var i = n(404598),
    r = n(344351),
    a = n(991690),
    s = n(294630),
    l = n(620632),
    o = n(554146),
    d = n(73153),
    u = n(157559),
    c = n(308528),
    _ = n(367513),
    E = n(287912),
    f = n(966608),
    A = n(181658),
    h = n(155718),
    I = n(323073),
    p = n(264322),
    m = n(545152),
    g = n(361926),
    T = n(587895),
    S = n(972995),
    N = n(878014),
    C = n(568598),
    O = n(628983),
    R = n(577483),
    y = n(543862),
    L = n(982844),
    b = n(744230),
    D = n(113267),
    v = n(625180),
    P = n(25451),
    M = n(451909),
    U = n(195880),
    w = n(293432),
    G = n(192552),
    x = n(46653),
    k = n(734057),
    F = n(71393),
    B = n(576705),
    V = n(287809),
    H = n(977997),
    j = n(129230),
    W = n(499785),
    Y = n(811024),
    K = n(933958),
    $ = n(730602),
    z = n(181855),
    X = n(969151),
    q = n(817636),
    Q = n(782091),
    J = n(536467),
    Z = n(392054),
    ee = n(5867),
    et = n(108959),
    en = n(400115),
    ei = n(90804),
    er = n(946255),
    ea = n(10532),
    es = n(487887),
    el = n(652215),
    eo = n(705751),
    ed = n(49999),
    eu = n(146587);
function ec(e) {
    let t = K.Ay.getSelfEmbeddedActivityForLocation(e);
    null != t && eE({ location: t.location, applicationId: t.applicationId, showFeedback: !1 });
}
async function e_(e) {
    let {
            channelId: t,
            applicationId: s,
            isStart: l,
            analyticsLocations: o,
            locationObject: c,
            componentId: _,
            commandOrigin: E,
            sectionName: f,
            source: C,
            onExecutedCallback: O,
            referrerId: y,
            customId: M,
            inviterUserId: X,
            renderInFramePool: ed,
            onConfirmActivityLaunchChecksAlertOpen: ec,
            launchApplication: e_,
        } = e,
        eE = k.A.getChannel(t),
        ef = eE?.getGuildId() ?? void 0;
    if (null == ef && !eE?.isPrivate()) return !1;
    let eA = T.A.getApplication(s),
        eh = null != eA && (0, P.X)(eA),
        eI = (0, U.m)();
    try {
        if (w.A.getWindowOpen(el.MLl.ACTIVITY_POPOUT)) {
            let { close: e } = n(574172);
            e(el.MLl.ACTIVITY_POPOUT);
        }
        if (
            (!0 !== ed && v.A.clearMainFrameSlot(),
            eh && (0, R.A)(t),
            (0, ea.y)({ applicationId: s, launch: { customId: M, referrerId: y } }))
        ) {
            if (!eh) return !0;
            return (
                (0, en.j)(s, {
                    isStart: l,
                    inviterUserId: X,
                    channelId: t ?? null,
                    guildId: ef ?? null,
                    locationKind: null != ef ? r.T.GUILD_CHANNEL : r.T.PRIVATE_CHANNEL,
                }),
                !0
            );
        }
        d.h.dispatch({
            type: "EMBEDDED_ACTIVITY_LAUNCH_START",
            nonce: eI,
            applicationId: s,
            channelId: t ?? null,
            componentId: _,
            analyticsLocations: o,
            source: C,
            commandOrigin: E,
            inviterUserId: X,
            launchParams: { customId: M, referrerId: y, renderInFramePool: ed },
            focusedActivityLayout: (function (e) {
                let { commandOrigin: t, embeddedActivityConfig: n } = e;
                return t === Z.iw.APP_DMS_ENTRY_POINT_COMMAND_BUTTON || n?.default_focused_layout === J.V.NO_CHAT
                    ? ee.E8.NO_CHAT
                    : ee.E8.RESIZABLE;
            })({ commandOrigin: E, embeddedActivityConfig: (e_ ?? eA)?.embeddedActivityConfig }),
        });
        let [e] = await Promise.all([(0, $.D2)(s, t ?? void 0), (0, L.Ay)(s)]);
        d.h.dispatch({
            type: "EMBEDDED_ACTIVITY_LAUNCH_SET_PROXY_TICKET",
            applicationId: s,
            channelId: t ?? null,
            proxyTicket: e,
        });
        let P = V.default.getCurrentUser();
        if (
            (null != P &&
                (0, er.A)({
                    type: l ? el.UqL.LAUNCH : el.UqL.JOIN,
                    userId: P?.id,
                    guildId: ef,
                    channelId: t,
                    channelType: eE?.type,
                    applicationId: s,
                    locationObject: c,
                    analyticsLocations: o ?? [],
                    source: C,
                    referrerId: y,
                    inviterUserId: X,
                }),
            l)
        ) {
            var ep, em;
            let e, n, i, r;
            if (
                null == t ||
                ((ep = s),
                (em = eE),
                (e = em?.type === el.rbe.GUILD_VOICE),
                (n = T.A.getApplication(ep)),
                (i = (0, N.W)(n, a.U.MAIN)),
                (r = (0, Y.AX)(em)),
                (!e || !i) && !r)
            )
                throw new b.A(b.A.Reasons.INVALID_CHANNEL);
            let l = await (async function (e) {
                let {
                        applicationId: t,
                        nonce: n,
                        channelId: i,
                        guildId: r,
                        commandOrigin: a,
                        sectionName: s,
                        source: l,
                        onExecutedCallback: o,
                        onConfirmActivityLaunchChecksAlertOpen: d,
                    } = e,
                    u = null;
                try {
                    u = await (0, g.Ay)(i, t);
                } catch (e) {
                    if (e.message === g.c5) return { result: "failure", reason: 1 };
                    throw e;
                }
                let c = u.handler !== h.Ys.APP_HANDLER;
                if (!(c || eo.TR.includes(t))) {
                    (null != i && (await (0, p.Zn)({ type: "channel", channelId: i })),
                        await (0, p.Zn)({ type: "user" }));
                    let e = k.A.getChannel(i),
                        { isAuthorized: n } = await (0, S.q)({
                            applicationId: t,
                            channel: e,
                            commandIntegrationTypes: u.integration_types,
                        });
                    if (!n) return { result: "failure", reason: 2 };
                }
                let _ = k.A.getChannel(i),
                    E = null != r ? F.A.getGuild(r) : null;
                if (null == _) return { result: "failure", reason: 3 };
                if (c) {
                    let e,
                        n = T.A.getApplication(t),
                        i = K.Ay.getCurrentEmbeddedActivity();
                    i?.applicationId != null && (e = T.A.getApplication(i?.applicationId));
                    let r = V.default.getCurrentUser();
                    if (
                        null != r &&
                        !(await (0, z.O)({
                            applicationId: t,
                            application: n,
                            channel: _,
                            currentEmbeddedApplication: e,
                            user: r,
                            onConfirmActivityLaunchChecksAlertOpen: d,
                            shouldClosePopoutOnLeaveCurrentEmbeddedApplication: !1,
                        }))
                    )
                        return { result: "failure", reason: 4 };
                }
                return (
                    await new Promise((e, d) => {
                        (0, m.A)({
                            command: u,
                            optionValues: {},
                            context: { channel: _, guild: E },
                            commandOrigin: a,
                            sectionName: s,
                            source: l,
                            interactionLifecycleOptionsFactory: () => ({
                                nonce: n,
                                onSuccess: () => {
                                    (o?.(), e());
                                },
                                onFailure: (e, n, a, s) => {
                                    (o?.(),
                                        j.default.track(el.HAw.ACTIVITY_INTERACTION_CALLBACK_ERROR, {
                                            channel_id: i,
                                            guild_id: r,
                                            application_id: t,
                                            channel_type: _?.type,
                                            error_code: e,
                                            error_message: n,
                                            error_status: a,
                                            error_reason_code: s,
                                            source: l,
                                        }),
                                        null != e && null != n && null != a
                                            ? d(new A.A({ status: a, body: { message: n, code: e } }))
                                            : null != s && s in D.A.ReasonCodes
                                              ? d(new D.A(s))
                                              : d(new D.A(D.A.ReasonCodes.UNKNOWN)));
                                },
                            }),
                        });
                    }),
                    { result: "success" }
                );
            })({
                applicationId: s,
                nonce: eI,
                channelId: t,
                guildId: ef,
                commandOrigin: E,
                sectionName: f,
                source: C,
                onExecutedCallback: O,
                onConfirmActivityLaunchChecksAlertOpen: ec,
            });
            if ("failure" === l.result)
                if (4 === l.reason)
                    return (
                        d.h.dispatch({
                            type: "EMBEDDED_ACTIVITY_LAUNCH_CANCEL",
                            nonce: eI,
                            applicationId: s,
                            channelId: t ?? null,
                        }),
                        !1
                    );
                else throw new b.A(b.A.Reasons.PRIMARY_APP_COMMAND_NOT_FOUND);
        } else {
            let e = await (async function (e) {
                let t,
                    { applicationId: n, channelId: r, isStart: a, guildId: s } = e,
                    l = x.default.getSessionId(),
                    o = V.default.getCurrentUser();
                if (null == n) return { result: "failure", reason: 1 };
                let d = await (0, q.A)(n, r);
                if (null == o || null == d) return { result: "failure", reason: 2 };
                if (null == r) return { result: "failure", reason: 3 };
                let c = k.A.getChannel(r);
                if (null == c) return { result: "failure", reason: 3 };
                let _ = (0, Q.JH)({
                    channelId: r,
                    isContentGated: (0, I.qR)(c),
                    ChannelStore: k.A,
                    GuildStore: F.A,
                    PermissionStore: B.A,
                    VoiceStateStore: H.A,
                });
                if (_ !== Q.xy.CAN_LAUNCH) {
                    let e = 4;
                    return (
                        _ === Q.xy.NO_USE_EMBEDDED_ACTIVITIES_PERMISSION
                            ? ((e = 5), (0, G.i)())
                            : _ === Q.xy.ACTIVITIES_FEATURE_NOT_ENABLED_FOR_OS
                              ? ((e = 6),
                                u.A.show({
                                    title: eu.intl.string(eu.t["IOy+I5"]),
                                    body: eu.intl.string(eu.t.UXoQTp),
                                    hideActionSheet: !1,
                                }))
                              : _ === Q.xy.CHANNEL_CONTENT_GATED &&
                                ((e = 10),
                                u.A.show({
                                    title: eu.intl.string(eu.t["IOy+I5"]),
                                    body: eu.intl.string(eu.t.pKLV22),
                                    hideActionSheet: !1,
                                })),
                        { result: "failure", reason: e }
                    );
                }
                let E = K.Ay.getCurrentEmbeddedActivity();
                if (
                    (E?.applicationId != null && (t = T.A.getApplication(E?.applicationId)),
                    !(
                        !a ||
                        (await (0, z.O)({
                            applicationId: n,
                            application: d,
                            channel: c,
                            currentEmbeddedApplication: t,
                            user: o,
                        }))
                    ))
                )
                    return { result: "failure", reason: 7 };
                if (null != c) {
                    let e = (0, et.A)(c.id),
                        n = es.lk.includes(c.type);
                    if (e) {
                        if (!(await (0, ei.A)({ channelId: c.id, bypassChangeModal: null != t })))
                            return { result: "failure", reason: 8 };
                    } else if (!(0, Y.pE)(c) || !n) return { result: "failure", reason: 9 };
                }
                let f = {
                    trackedActionData: {
                        event: i.NetworkActionNames.EMBEDDED_ACTIVITIES_LAUNCH,
                        properties: { guild_id: s, channel_id: r, application_id: n, session_id: l },
                    },
                    retries: 3,
                    oldFormErrors: !0,
                    rejectWithError: !0,
                };
                return null != r
                    ? (await W.A.post({
                          url: el.Rsh.ACTIVITY_CHANNEL_LAUNCH(r, n),
                          body: { session_id: l, guild_id: s ?? void 0 },
                          ...f,
                      }),
                      { result: "success" })
                    : { result: "failure", reason: 0 };
            })({ applicationId: s, channelId: t, isStart: l, guildId: ef });
            if ((O?.(), "failure" === e.result))
                throw new b.A(b.A.Reasons.LEGACY_LAUNCH_CLIENT_VALIDATION_FAILED, e.reason);
        }
        d.h.dispatch({ type: "EMBEDDED_ACTIVITY_LAUNCH_SUCCESS", nonce: eI, applicationId: s, channelId: t ?? null });
    } catch (n) {
        if (eh) return !1;
        let e = null != ef ? r.T.GUILD_CHANNEL : r.T.PRIVATE_CHANNEL;
        return (
            d.h.dispatch({
                type: "EMBEDDED_ACTIVITY_LAUNCH_FAIL",
                nonce: eI,
                applicationId: s,
                channelId: t ?? null,
                guildId: ef ?? null,
                isStart: l,
                error: n instanceof b.A || n instanceof A.A || n instanceof D.A ? n : new A.A(n),
                locationKind: e,
            }),
            !1
        );
    }
    return !0;
}
function eE(e) {
    let { location: t, applicationId: n, showFeedback: i = !0 } = e,
        r = K.Ay.getSelfEmbeddedActivityForLocation(t);
    d.h.dispatch({
        type: "EMBEDDED_ACTIVITY_CLOSE",
        applicationId: n,
        location: t,
        instanceId: r?.launchId,
        showFeedback: i,
    });
    let a = (0, X.H)(t);
    if (null != a) {
        let e = O.A.getSelectedParticipantId(a),
            t = V.default.getCurrentUser()?.id,
            i = K.Ay.getEmbeddedActivitiesForChannel(a).find((e) => e.applicationId === n);
        if (null == i || null == t || "" === t) return;
        e === (0, C.Qt)({ applicationId: n, instanceId: i?.compositeInstanceId }) && _.A.selectParticipant(a, null);
    }
}
async function ef(e, t, n) {
    try {
        d.h.dispatch({ type: "UPLOAD_ACTIVITY_IMAGE_ATTACHMENT_START" });
        let i = await l.Bo.post({
            url: el.Rsh.APPLICATION_UPLOAD_ATTACHMENT(e),
            query: null != t ? { channel_id: t } : void 0,
            attachments: [{ name: "file", file: n }],
            rejectWithError: !0,
        });
        return (
            d.h.dispatch({ type: "UPLOAD_ACTIVITY_IMAGE_ATTACHMENT_SUCCESS", attachment: i.body.attachment }),
            i.body.attachment
        );
    } catch (e) {
        return (d.h.dispatch({ type: "UPLOAD_ACTIVITY_IMAGE_ATTACHMENT_FAIL" }), new A.A(e));
    }
}
async function eA(e) {
    let { activityChannelId: t, invitedChannelId: n, applicationId: i, location: r, inviteAnalyticsMetadata: a } = e,
        l = await E.Ay.createInvite(t, { target_type: s.y.EMBEDDED_APPLICATION, target_application_id: i }, r);
    null != k.A.getChannel(n) && f.A.sendInvite(n, l.code, r, a);
}
async function eh(e) {
    let t,
        { channelId: n, applicationId: i, userId: r, location: a, inviteAnalyticsMetadata: l, prefixedContent: o } = e,
        d = await E.Ay.createInvite(n, { target_type: s.y.EMBEDDED_APPLICATION, target_application_id: i }, a),
        u = await c.default.ensurePrivateChannel(r),
        _ = k.A.getChannel(u);
    if (null == _) throw Error("Private channel not found");
    (null != o && (t = M.Ay.parse(_, o).content), f.A.sendInvite(u, d.code, a, l, t));
}
function eI() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ed.i.INDIRECT_ACTION;
    (0, y.$l)(o.M.ACTIVITIES_VOICE_LAUNCHER_BADGE, Math.floor(new Date().getTime() / 1e3), { dismissAction: e });
}
async function ep(e) {
    let t = el.Rsh.ACTIVITY_TEST_MODE(e);
    try {
        return (await l.Bo.get({ url: t, oldFormErrors: !0, rejectWithError: !0 }), !0);
    } catch (e) {
        return !1;
    }
}
function em(e) {
    d.h.dispatch({ type: "EMBEDDED_ACTIVITY_SET_PANEL_MODE", activityPanelMode: e });
}
function eg(e) {
    d.h.dispatch({ type: "EMBEDDED_ACTIVITY_SET_FOCUSED_LAYOUT", focusedActivityLayout: e });
}
async function eT(e, t) {
    d.h.dispatch({ type: "EMBEDDED_ACTIVITY_SET_PROXY_TICKET_REFRESHING", applicationId: e, refreshing: !0 });
    try {
        let n = await (0, $.D2)(e, t ?? void 0);
        (d.h.dispatch({
            type: "EMBEDDED_ACTIVITY_LAUNCH_SET_PROXY_TICKET",
            applicationId: e,
            channelId: t,
            proxyTicket: n,
        }),
            d.h.dispatch({
                type: "EMBEDDED_ACTIVITY_UPDATE_CONNECTED_PROXY_TICKET",
                applicationId: e,
                proxyTicket: n,
            }));
    } catch (s) {
        let n = k.A.getChannel(t),
            i = n?.guild_id ?? null,
            a = null != i ? r.T.GUILD_CHANNEL : r.T.PRIVATE_CHANNEL;
        return (
            d.h.dispatch({
                type: "EMBEDDED_ACTIVITY_LAUNCH_FAIL",
                nonce: (0, U.m)(),
                applicationId: e,
                channelId: t,
                guildId: i,
                locationKind: a,
                error: s instanceof b.A || s instanceof A.A || s instanceof D.A ? s : new A.A(s),
            }),
            !1
        );
    } finally {
        d.h.dispatch({ type: "EMBEDDED_ACTIVITY_SET_PROXY_TICKET_REFRESHING", applicationId: e, refreshing: !1 });
    }
    return !0;
}
