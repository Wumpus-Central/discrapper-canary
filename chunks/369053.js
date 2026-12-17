var i,
    r = n(582128),
    a = n(284009),
    d = n.n(a),
    _ = n(2110),
    o = n(517846),
    l = n(620632),
    u = n(73153),
    c = n(149468),
    s = n(865116),
    E = n(669700),
    m = n(440121),
    S = n(495867),
    T = n(17372),
    I = n(652215),
    h = n(835002);
async function A(e, t) {
    let n = R(e),
        i = await l.Bo.get({
            url: I.Rsh.GET_REPORT_MENU(n),
            query: t?.variant != null ? { variant: t.variant } : void 0,
            rejectWithError: !1,
        });
    return i.body ?? JSON.parse(i.text);
}
function g(e) {
    let t = e.name;
    return (d()(Object.values(T.tY).includes(t), `Invalid report type ${e.name}`), t);
}
function R(e) {
    let t = e.name;
    return (d()(Object.values(T.t0).includes(t), `Invalid report type ${e.name}`), t);
}
function p(e, t, n, i) {
    let { version: r, variant: a, language: d } = e,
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
            version: r,
            variant: a,
            language: d ?? "en",
            breadcrumbs: n.map((e) => e.nodeRef),
            elements: n.reduce((e, t) => {
                let { multiSelect: n, textInput: i } = t;
                return {
                    ...e,
                    ...(null != n && { [n.name]: Object.keys(n.state) }),
                    ...Object.fromEntries(
                        Object.entries(i ?? {}).map((e) => {
                            let [t, { value: n }] = e;
                            return [t, n];
                        }),
                    ),
                };
            }, {}),
        };
    if (t.name === T.t0.MESSAGE || t.name === T.t0.FIRST_DM) {
        let { channel_id: e, id: n } = t.record;
        return { ...o, ..._, name: t.name, channel_id: e, message_id: n };
    }
    if (t.name === T.t0.GUILD || t.name === T.t0.GUILD_DISCOVERY) {
        let { id: e } = t.record;
        return { ...o, ..._, name: t.name, guild_id: e };
    }
    if (t.name === T.t0.GUILD_DIRECTORY_ENTRY) {
        let { guildId: e, channelId: n } = t.record;
        return { ...o, ..._, name: t.name, channel_id: n, guild_id: e };
    }
    if (t.name === T.t0.VOICE_CALL) {
        let { id: e, guild_id: n } = t.record;
        return {
            ...o,
            ..._,
            name: t.name,
            channel_id: e,
            guild_id: n,
            media_session_id: S.A.getChannelId() === e ? (S.A.getMediaSessionId() ?? void 0) : void 0,
            location: t.location,
        };
    }
    if (t.name === T.t0.STAGE_CHANNEL) {
        let { id: e, guild_id: n, channel_id: i } = t.record;
        return { ...o, ..._, name: t.name, channel_id: i, guild_id: n, stage_instance_id: e };
    } else if (t.name === T.t0.GUILD_SCHEDULED_EVENT) {
        let { id: e, guild_id: n } = t.record;
        return { ...o, ..._, name: t.name, guild_id: n, guild_scheduled_event_id: e };
    } else if (t.name === T.t0.USER)
        return { ...o, ..._, name: t.name, user_id: t.record.id, guild_id: t.contextualGuildId };
    else if (t.name === T.tY.USER)
        return { ...o, ..._, name: t.name, user_id: t.record.id, guild_id: t.contextualGuildId, email_token: i };
    else if (t.name === T.tY.MESSAGE) return { ...o, ..._, name: t.name, message_id: t.record.id, email_token: i };
    else if (t.name === T.tY.GUILD) return { ...o, ..._, name: t.name, guild_id: t.record.id, email_token: i };
    else if (t.name === T.t0.APPLICATION)
        return {
            ...o,
            ..._,
            name: t.name,
            application_id: t.record.id,
            guild_id: t.contextualGuildId,
            channel_id: t.contextualChannelId,
            entrypoint: t.entrypoint,
        };
    else if (t.name === T.t0.WIDGET) return { ...o, ..._, name: t.name, user_id: t.user_id, widget_id: t.widget_id };
    else if (t.name === T.tY.MEDIA_TAKEDOWN) return { ...o, ..._, name: t.name, email_token: i };
    return null;
}
var O =
    (((i = {}).SETTINGS_UPSELLS_VIEWED = "SETTINGS_UPSELLS_VIEWED"),
    (i.SETTINGS_UPSELLS_APPLY_CLICKED = "SETTINGS_UPSELLS_APPLY_CLICKED"),
    (i.SETTINGS_UPSELLS_GO_TO_SETTINGS_LINK_CLICKED = "SETTINGS_UPSELLS_GO_TO_SETTINGS_LINK_CLICKED"),
    i);
n.d(
    t,
    {},
    {
        G_: async function (e, t, n) {
            return (
                await l.Bo.post({
                    url: I.Rsh.VERIFY_UNAUTHENTICATED_REPORT(e),
                    body: { name: e, email: t, code: n },
                    rejectWithError: !1,
                })
            ).body;
        },
        Hl: function (e, t, n, i) {
            c.Ay.trackWithMetadata(I.HAw.IAR_MODAL_CLOSE, {
                report_type: e.name,
                report_id: n,
                navigation_history: t,
                message_id: e.name === T.t0.MESSAGE || e.name === T.t0.FIRST_DM ? e.record.id : void 0,
                stage_instance_id: e.name === T.t0.STAGE_CHANNEL ? e.record.id : void 0,
                guild_scheduled_event_id: e.name === T.t0.GUILD_SCHEDULED_EVENT ? e.record.id : void 0,
                guild_id:
                    e.name === T.t0.GUILD || e.name === T.t0.GUILD_DISCOVERY
                        ? e.record.id
                        : e.name === T.t0.GUILD_DIRECTORY_ENTRY
                          ? e.record.guildId
                          : e.name === T.t0.GUILD_SCHEDULED_EVENT || e.name === T.t0.VOICE_CALL
                            ? e.record.guild_id
                            : void 0,
                channel_id:
                    e.name === T.t0.VOICE_CALL
                        ? e.record.id
                        : e.name === T.t0.GUILD_SCHEDULED_EVENT
                          ? e.record.channel_id
                          : e.name === T.t0.GUILD_DIRECTORY_ENTRY
                            ? e.record.channelId
                            : void 0,
                application_id: e.name === T.t0.APPLICATION ? e.record.id : void 0,
                media_session_id: i,
            });
        },
        IM: async function (e, t) {
            let n = g(e),
                i = await l.Bo.get({
                    url: I.Rsh.GET_UNAUTHENTICATED_REPORT_MENU(n),
                    query: t?.variant != null ? { variant: t.variant } : void 0,
                    rejectWithError: !1,
                });
            return i.body ?? JSON.parse(i.text);
        },
        Mw: function (e, t, n) {
            return r.useCallback(
                (i) => (r) => {
                    c.Ay.trackWithMetadata(I.HAw.IAR_SETTINGS_UPSELLS_ACTION, {
                        report_id: n,
                        report_type: e.name,
                        report_subtype: t,
                        settings_upsells_type: i,
                        action: r,
                    });
                },
                [n, e, t],
            );
        },
        OY: async function () {
            let { capabilities: e, media_takedown_regulation: t } = (
                await l.Bo.get({ url: I.Rsh.DSA_CAPABILITIES, rejectWithError: !1 })
            ).body;
            return { capabilities: e, media_takedown_regulation: (0, T.c7)(t) ? t : null };
        },
        Op: async function (e, t) {
            var n;
            let i,
                r = ((i = (n = e).name), d()(Object.values(T.Yw).includes(i), `Invalid report type ${n.name}`), i),
                a = await l.Bo.get({
                    url: I.Rsh.GET_REPORT_MENU(r),
                    query: t?.variant != null ? { variant: t.variant } : void 0,
                    rejectWithError: !1,
                });
            return a.body ?? JSON.parse(a.text);
        },
        TP: function (e, t) {
            return l.Bo.post({
                url: `${I.Rsh.SEND_UNAUTHENTICATED_REPORT_PINCODE(e)}?b=${(function (e) {
                    let t = 5381;
                    for (let n = 0; n < e.length; n++) t = ((t << 5) + t + e.charCodeAt(n)) | 0;
                    return (t >>> 0).toString(36);
                })(t)}`,
                body: { name: e, email: t },
                rejectWithError: !1,
                failImmediatelyWhenRateLimited: !0,
            });
        },
        Zv: function (e, t) {
            u.h.dispatch({ type: "IN_APP_REPORTS_SHOW_FEEDBACK", reportId: t, reportType: e.name });
        },
        bo: function (e, t, n, i) {
            if (s.Ay.get("iar_skip_api_report_submit")) return Promise.resolve();
            let r = g(t);
            return l.Bo.post({
                url: I.Rsh.SUBMIT_UNAUTHENTICATED_REPORT_MENU(r),
                body: p(e, t, n, i),
                rejectWithError: !0,
            });
        },
        gP: async function (e, t) {
            let n = R(e),
                i = await A(e, t);
            await l.Bo.post({
                url: I.Rsh.SUBMIT_REPORT_MENU(n),
                body: p(i, e, [{ nodeRef: i.root_node_id, destination: ["", i.success_node_id] }]),
                rejectWithError: !1,
            });
        },
        ks: function (e, t) {
            let {
                    freeTextElements: n,
                    dropdownElements: i,
                    countrySelectElement: r,
                    radioGroupElements: a,
                    multiSelectElement: d,
                    contentUrlInputElement: _,
                } = e,
                { textInput: o, multiSelect: l } = t;
            return (
                n.some(
                    (e) =>
                        !0 === e.should_submit_data &&
                        (o?.[e.name] == null || o?.[e.name].value === "" || !o?.[e.name]?.isValid),
                ) ||
                i.some((e) => !0 === e.should_submit_data && (o?.[e.name] == null || o?.[e.name].value === "")) ||
                (r?.should_submit_data === !0 && (o?.[r.name] == null || o?.[r.name].value === "")) ||
                a.some((e) => !0 === e.should_submit_data && (o?.[e.name] == null || o?.[e.name].value === "")) ||
                (d?.should_submit_data === !0 && (null == l || 0 === Object.keys(l).length)) ||
                (d?.require_all_options === !0 &&
                    d.data.some((e) => {
                        let [t] = e;
                        return l?.[t] == null;
                    })) ||
                (_?.should_submit_data === !0 &&
                    (o?.[_.name] == null || o?.[_.name].value === "" || !o?.[_.name]?.isValid))
            );
        },
        lJ: O,
        m9: A,
        q: async function (e) {
            return (await l.Bo.post({ url: I.Rsh.SUBMIT_REPORT_SECOND_LOOK, body: { token: e }, rejectWithError: !1 }))
                .body;
        },
        zC: function (e, t, n) {
            var i, r, a, c;
            let S;
            return s.Ay.get("iar_skip_api_report_submit")
                ? Promise.resolve()
                : (_.x.REPORT_TO_MOD.has(t.name)
                      ? ((S = (function (e, t, n) {
                            let { version: i, variant: r, language: a } = e,
                                d = {
                                    version: i,
                                    variant: r,
                                    language: a ?? "en",
                                    breadcrumbs: n.map((e) => e.nodeRef),
                                    elements: n.reduce((e, t) => {
                                        let { multiSelect: n, textInput: i } = t;
                                        return {
                                            ...e,
                                            ...(null != n && { [n.name]: Object.keys(n.state) }),
                                            ...Object.fromEntries(
                                                Object.entries(i ?? {}).map((e) => {
                                                    let [t, { value: n }] = e;
                                                    return [t, n];
                                                }),
                                            ),
                                        };
                                    }, {}),
                                };
                            if (t.name === T.Yw.MESSAGE) {
                                let { channel_id: e, id: n } = t.record;
                                return {
                                    ...d,
                                    ...{ channel_id: void 0, message_id: void 0, guild_id: void 0 },
                                    name: t.name,
                                    channel_id: e,
                                    message_id: n,
                                };
                            }
                            return null;
                        })(e, (i = t), n)),
                        l.Bo.post({
                            url: (function (e) {
                                if (
                                    (d()(_.x.REPORT_TO_MOD.has(e.name), `Invalid report type ${e.name}`),
                                    e.name === T.Yw.MESSAGE)
                                )
                                    return I.Rsh.SUBMIT_MODERATOR_MESSAGE_REPORT(e.record.channel_id, e.record.id);
                                throw Error(`Invalid report type ${e.name}`);
                            })(i),
                            body: S,
                            rejectWithError: !1,
                        }).then(
                            (e) => (
                                m.A.showSuccessToast(h.OB.REPORT_TO_MOD_SUCCESS),
                                S?.channel_id != null &&
                                    S?.message_id != null &&
                                    u.h.dispatch({
                                        type: "REPORT_TO_MOD_REPORT_MESSAGE_SUCCESS",
                                        channelId: S.channel_id,
                                        messageId: S.message_id,
                                    }),
                                e
                            ),
                        ))
                      : ((r = e),
                        (a = t),
                        (c = n),
                        l.Bo.post({ url: I.Rsh.SUBMIT_REPORT_MENU(R(a)), body: p(r, a, c), rejectWithError: !1 }))
                  ).then((e) => (E.Ay.fireSurveyAction(o.w.REPORT_SUBMITTED), e));
        },
    },
);
