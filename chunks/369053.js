var i,
    a = t(582128),
    d = t(284009),
    r = t.n(d),
    _ = t(2110),
    o = t(517846),
    l = t(620632),
    u = t(73153),
    c = t(149468),
    s = t(865116),
    E = t(669700),
    m = t(440121),
    T = t(495867),
    I = t(17372),
    S = t(652215),
    h = t(835002);
async function g(e, n) {
    let t = R(e),
        i = await l.Bo.get({
            url: S.Rsh.GET_REPORT_MENU(t),
            query: n?.variant != null ? { variant: n.variant } : void 0,
            rejectWithError: !1,
        });
    return i.body ?? JSON.parse(i.text);
}
function A(e) {
    let n = e.name;
    return (r()(Object.values(I.tY).includes(n), `Invalid report type ${e.name}`), n);
}
function R(e) {
    let n = e.name;
    return (r()(Object.values(I.t0).includes(n), `Invalid report type ${e.name}`), n);
}
function O(e, n, t, i) {
    let { version: a, variant: d, language: r } = e,
        _ = {
            channel_id: void 0,
            message_id: void 0,
            stage_instance_id: void 0,
            guild_id: void 0,
            guild_scheduled_event_id: void 0,
            user_id: void 0,
            email_token: void 0,
            application_id: void 0,
            entrypoint: void 0,
            widget_id: void 0,
        },
        o = {
            version: a,
            variant: d,
            language: r ?? "en",
            breadcrumbs: t.map((e) => e.nodeRef),
            elements: t.reduce((e, n) => {
                let { multiSelect: t, textInput: i } = n;
                return {
                    ...e,
                    ...(null != t && { [t.name]: Object.keys(t.state) }),
                    ...Object.fromEntries(
                        Object.entries(i ?? {}).map((e) => {
                            let [n, { value: t }] = e;
                            return [n, t];
                        }),
                    ),
                };
            }, {}),
        };
    if (n.name === I.t0.MESSAGE || n.name === I.t0.FIRST_DM) {
        let { channel_id: e, id: t } = n.record;
        return { ...o, ..._, name: n.name, channel_id: e, message_id: t };
    }
    if (n.name === I.t0.GUILD || n.name === I.t0.GUILD_DISCOVERY) {
        let { id: e } = n.record;
        return { ...o, ..._, name: n.name, guild_id: e };
    }
    if (n.name === I.t0.GUILD_DIRECTORY_ENTRY) {
        let { guildId: e, channelId: t } = n.record;
        return { ...o, ..._, name: n.name, channel_id: t, guild_id: e };
    }
    if (n.name === I.t0.VOICE_CALL) {
        let { id: e, guild_id: t } = n.record;
        return {
            ...o,
            ..._,
            name: n.name,
            channel_id: e,
            guild_id: t,
            media_session_id: T.A.getChannelId() === e ? (T.A.getMediaSessionId() ?? void 0) : void 0,
        };
    }
    if (n.name === I.t0.STAGE_CHANNEL) {
        let { id: e, guild_id: t, channel_id: i } = n.record;
        return { ...o, ..._, name: n.name, channel_id: i, guild_id: t, stage_instance_id: e };
    } else if (n.name === I.t0.GUILD_SCHEDULED_EVENT) {
        let { id: e, guild_id: t } = n.record;
        return { ...o, ..._, name: n.name, guild_id: t, guild_scheduled_event_id: e };
    } else if (n.name === I.t0.USER)
        return { ...o, ..._, name: n.name, user_id: n.record.id, guild_id: n.contextualGuildId };
    else if (n.name === I.tY.USER)
        return { ...o, ..._, name: n.name, user_id: n.record.id, guild_id: n.contextualGuildId, email_token: i };
    else if (n.name === I.tY.MESSAGE) return { ...o, ..._, name: n.name, message_id: n.record.id, email_token: i };
    else if (n.name === I.tY.GUILD) return { ...o, ..._, name: n.name, guild_id: n.record.id, email_token: i };
    else if (n.name === I.t0.APPLICATION)
        return {
            ...o,
            ..._,
            name: n.name,
            application_id: n.record.id,
            guild_id: n.contextualGuildId,
            channel_id: n.contextualChannelId,
            entrypoint: n.entrypoint,
        };
    else if (n.name === I.t0.WIDGET) return { ...o, ..._, name: n.name, user_id: n.user_id, widget_id: n.widget_id };
    else if (n.name === I.tY.MEDIA_TAKEDOWN) return { ...o, ..._, name: n.name, email_token: i };
    return null;
}
var p =
    (((i = {}).SETTINGS_UPSELLS_VIEWED = "SETTINGS_UPSELLS_VIEWED"),
    (i.SETTINGS_UPSELLS_APPLY_CLICKED = "SETTINGS_UPSELLS_APPLY_CLICKED"),
    (i.SETTINGS_UPSELLS_GO_TO_SETTINGS_LINK_CLICKED = "SETTINGS_UPSELLS_GO_TO_SETTINGS_LINK_CLICKED"),
    i);
t.d(
    n,
    {},
    {
        G_: async function (e, n, t) {
            return (
                await l.Bo.post({
                    url: S.Rsh.VERIFY_UNAUTHENTICATED_REPORT(e),
                    body: { name: e, email: n, code: t },
                    rejectWithError: !1,
                })
            ).body;
        },
        Hl: function (e, n, t) {
            c.Ay.trackWithMetadata(S.HAw.IAR_MODAL_CLOSE, {
                report_type: e.name,
                report_id: t,
                navigation_history: n,
                message_id: e.name === I.t0.MESSAGE || e.name === I.t0.FIRST_DM ? e.record.id : void 0,
                stage_instance_id: e.name === I.t0.STAGE_CHANNEL ? e.record.id : void 0,
                guild_scheduled_event_id: e.name === I.t0.GUILD_SCHEDULED_EVENT ? e.record.id : void 0,
                guild_id:
                    e.name === I.t0.GUILD || e.name === I.t0.GUILD_DISCOVERY
                        ? e.record.id
                        : e.name === I.t0.GUILD_DIRECTORY_ENTRY
                          ? e.record.guildId
                          : e.name === I.t0.GUILD_SCHEDULED_EVENT || e.name === I.t0.VOICE_CALL
                            ? e.record.guild_id
                            : void 0,
                channel_id:
                    e.name === I.t0.VOICE_CALL
                        ? e.record.id
                        : e.name === I.t0.GUILD_SCHEDULED_EVENT
                          ? e.record.channel_id
                          : e.name === I.t0.GUILD_DIRECTORY_ENTRY
                            ? e.record.channelId
                            : void 0,
                application_id: e.name === I.t0.APPLICATION ? e.record.id : void 0,
            });
        },
        IM: async function (e, n) {
            let t = A(e),
                i = await l.Bo.get({
                    url: S.Rsh.GET_UNAUTHENTICATED_REPORT_MENU(t),
                    query: n?.variant != null ? { variant: n.variant } : void 0,
                    rejectWithError: !1,
                });
            return i.body ?? JSON.parse(i.text);
        },
        Mw: function (e, n, t) {
            return a.useCallback(
                (i) => (a) => {
                    c.Ay.trackWithMetadata(S.HAw.IAR_SETTINGS_UPSELLS_ACTION, {
                        report_id: t,
                        report_type: e.name,
                        report_subtype: n,
                        settings_upsells_type: i,
                        action: a,
                    });
                },
                [t, e, n],
            );
        },
        OY: async function () {
            let { capabilities: e, media_takedown_regulation: n } = (
                await l.Bo.get({ url: S.Rsh.DSA_CAPABILITIES, rejectWithError: !1 })
            ).body;
            return { capabilities: e, media_takedown_regulation: (0, I.c7)(n) ? n : null };
        },
        Op: async function (e, n) {
            var t;
            let i,
                a = ((i = (t = e).name), r()(Object.values(I.Yw).includes(i), `Invalid report type ${t.name}`), i),
                d = await l.Bo.get({
                    url: S.Rsh.GET_REPORT_MENU(a),
                    query: n?.variant != null ? { variant: n.variant } : void 0,
                    rejectWithError: !1,
                });
            return d.body ?? JSON.parse(d.text);
        },
        TP: function (e, n) {
            return l.Bo.post({
                url: `${S.Rsh.SEND_UNAUTHENTICATED_REPORT_PINCODE(e)}?b=${(function (e) {
                    let n = 5381;
                    for (let t = 0; t < e.length; t++) n = ((n << 5) + n + e.charCodeAt(t)) | 0;
                    return (n >>> 0).toString(36);
                })(n)}`,
                body: { name: e, email: n },
                rejectWithError: !1,
                failImmediatelyWhenRateLimited: !0,
            });
        },
        Zv: function (e, n) {
            u.h.dispatch({ type: "IN_APP_REPORTS_SHOW_FEEDBACK", reportId: n, reportType: e.name });
        },
        bo: function (e, n, t, i) {
            if (s.Ay.get("iar_skip_api_report_submit")) return Promise.resolve();
            let a = A(n);
            return l.Bo.post({
                url: S.Rsh.SUBMIT_UNAUTHENTICATED_REPORT_MENU(a),
                body: O(e, n, t, i),
                rejectWithError: !0,
            });
        },
        gP: async function (e, n) {
            let t = R(e),
                i = await g(e, n);
            await l.Bo.post({
                url: S.Rsh.SUBMIT_REPORT_MENU(t),
                body: O(i, e, [{ nodeRef: i.root_node_id, destination: ["", i.success_node_id] }]),
                rejectWithError: !1,
            });
        },
        ks: function (e, n) {
            let {
                    freeTextElements: t,
                    dropdownElements: i,
                    countrySelectElement: a,
                    radioGroupElements: d,
                    multiSelectElement: r,
                    contentUrlInputElement: _,
                } = e,
                { textInput: o, multiSelect: l } = n;
            return (
                t.some(
                    (e) =>
                        !0 === e.should_submit_data &&
                        (o?.[e.name] == null || o?.[e.name].value === "" || !o?.[e.name]?.isValid),
                ) ||
                i.some((e) => !0 === e.should_submit_data && (o?.[e.name] == null || o?.[e.name].value === "")) ||
                (a?.should_submit_data === !0 && (o?.[a.name] == null || o?.[a.name].value === "")) ||
                d.some((e) => !0 === e.should_submit_data && (o?.[e.name] == null || o?.[e.name].value === "")) ||
                (r?.should_submit_data === !0 && (null == l || 0 === Object.keys(l).length)) ||
                (r?.require_all_options === !0 &&
                    r.data.some((e) => {
                        let [n] = e;
                        return l?.[n] == null;
                    })) ||
                (_?.should_submit_data === !0 &&
                    (o?.[_.name] == null || o?.[_.name].value === "" || !o?.[_.name]?.isValid))
            );
        },
        lJ: p,
        m9: g,
        q: async function (e) {
            return (await l.Bo.post({ url: S.Rsh.SUBMIT_REPORT_SECOND_LOOK, body: { token: e }, rejectWithError: !1 }))
                .body;
        },
        zC: function (e, n, t) {
            var i, a, d, c;
            let T;
            return s.Ay.get("iar_skip_api_report_submit")
                ? Promise.resolve()
                : (_.x.REPORT_TO_MOD.has(n.name)
                      ? ((T = (function (e, n, t) {
                            let { version: i, variant: a, language: d } = e,
                                r = {
                                    version: i,
                                    variant: a,
                                    language: d ?? "en",
                                    breadcrumbs: t.map((e) => e.nodeRef),
                                    elements: t.reduce((e, n) => {
                                        let { multiSelect: t, textInput: i } = n;
                                        return {
                                            ...e,
                                            ...(null != t && { [t.name]: Object.keys(t.state) }),
                                            ...Object.fromEntries(
                                                Object.entries(i ?? {}).map((e) => {
                                                    let [n, { value: t }] = e;
                                                    return [n, t];
                                                }),
                                            ),
                                        };
                                    }, {}),
                                };
                            if (n.name === I.Yw.MESSAGE) {
                                let { channel_id: e, id: t } = n.record;
                                return {
                                    ...r,
                                    ...{ channel_id: void 0, message_id: void 0, guild_id: void 0 },
                                    name: n.name,
                                    channel_id: e,
                                    message_id: t,
                                };
                            }
                            return null;
                        })(e, (i = n), t)),
                        l.Bo.post({
                            url: (function (e) {
                                if (
                                    (r()(_.x.REPORT_TO_MOD.has(e.name), `Invalid report type ${e.name}`),
                                    e.name === I.Yw.MESSAGE)
                                )
                                    return S.Rsh.SUBMIT_MODERATOR_MESSAGE_REPORT(e.record.channel_id, e.record.id);
                                throw Error(`Invalid report type ${e.name}`);
                            })(i),
                            body: T,
                            rejectWithError: !1,
                        }).then(
                            (e) => (
                                m.A.showSuccessToast(h.OB.REPORT_TO_MOD_SUCCESS),
                                T?.channel_id != null &&
                                    T?.message_id != null &&
                                    u.h.dispatch({
                                        type: "REPORT_TO_MOD_REPORT_MESSAGE_SUCCESS",
                                        channelId: T.channel_id,
                                        messageId: T.message_id,
                                    }),
                                e
                            ),
                        ))
                      : ((a = e),
                        (d = n),
                        (c = t),
                        l.Bo.post({ url: S.Rsh.SUBMIT_REPORT_MENU(R(d)), body: O(a, d, c), rejectWithError: !1 }))
                  ).then((e) => (E.Ay.fireSurveyAction(o.w.REPORT_SUBMITTED), e));
        },
    },
);
