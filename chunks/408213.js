var i = n(620632),
    r = n(73153),
    a = n(157559),
    s = n(442433),
    l = n(627784),
    o = n(143133),
    d = n(9994),
    c = n(529942),
    u = n(164956),
    _ = n(21599),
    E = n(696451),
    A = n(299091),
    f = n(287809),
    h = n(129230),
    I = n(513461),
    p = n(652215),
    m = n(146587),
    g = n(290782);
n.d(
    t,
    {},
    {
        Ay: {
            fetchVerificationForm: async function (e, t) {
                let n = t ?? A.A.getInviteKeyForGuildId(e),
                    a = f.default.getCurrentUser(),
                    s = !E.Ay.isMember(e, a?.id);
                try {
                    let t = await i.Bo.get({
                        url: p.Rsh.GUILD_MEMBER_VERIFICATION(e),
                        query: { with_guild: s, invite_code: null != n ? (0, _.m0)(n) : void 0 },
                        oldFormErrors: !0,
                        rejectWithError: (0, i.fT)(),
                    });
                    if (null == t.body) throw t;
                    let { body: a } = t;
                    return (
                        r.h.dispatch({
                            type: "MEMBER_VERIFICATION_FORM_UPDATE",
                            guildId: e,
                            form: {
                                version: a.version,
                                description: a.description,
                                formFields: a.form_fields,
                                guild: a.guild,
                                profile: null != a.profile ? (0, d.wr)(a.profile) : null,
                            },
                        }),
                        a
                    );
                } catch (t) {
                    r.h.dispatch({ type: "MEMBER_VERIFICATION_FORM_FETCH_FAIL", guildId: e });
                }
            },
            updateVerificationForm: async function (e, t, n, a) {
                let { body: s } = await i.Bo.patch({
                    url: p.Rsh.GUILD_MEMBER_VERIFICATION(e),
                    body: { form_fields: t, enabled: n, bulk_action: a },
                    oldFormErrors: !0,
                    rejectWithError: (0, i.fT)(),
                });
                r.h.dispatch({
                    type: "MEMBER_VERIFICATION_FORM_UPDATE",
                    guildId: e,
                    form: { version: s.version, description: s.description, formFields: s.form_fields },
                });
            },
            updateVerificationFormFieldsLocal: function (e, t) {
                r.h.dispatch({
                    type: "MEMBER_VERIFICATION_FORM_UPDATE",
                    guildId: e,
                    form: { formFields: t },
                    isLocalUpdate: !0,
                });
            },
            updateVerificationFormDescription: async function (e, t) {
                let { body: n } = await i.Bo.patch({
                    url: p.Rsh.GUILD_MEMBER_VERIFICATION(e),
                    body: { description: t },
                    oldFormErrors: !0,
                    rejectWithError: (0, i.fT)(),
                });
                r.h.dispatch({
                    type: "MEMBER_VERIFICATION_FORM_UPDATE",
                    guildId: e,
                    form: { version: n.version, description: n.description, formFields: n.form_fields },
                });
            },
            updateVerificationFormDescriptionLocal: function (e, t) {
                r.h.dispatch({
                    type: "MEMBER_VERIFICATION_FORM_UPDATE",
                    guildId: e,
                    form: { description: t },
                    isLocalUpdate: !0,
                });
            },
            enableVerificationForm: async function (e, t) {
                await i.Bo.patch({
                    url: p.Rsh.GUILD_MEMBER_VERIFICATION(e),
                    body: { enabled: t },
                    oldFormErrors: !0,
                    rejectWithError: (0, i.fT)(),
                });
            },
            submitVerificationForm: async function (e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 200;
                if (u.A.isFullServerPreview(e)) return void (0, c.Z$)(e, { memberOptions: { isPending: !1 } });
                try {
                    let { body: a } = await i.Bo.put({
                        url: p.Rsh.GUILD_MEMBER_REQUEST_TO_JOIN(e),
                        body: { version: t.version, form_fields: t.formFields },
                        rejectWithError: (0, i.fT)(),
                    });
                    return (
                        r.h.dispatch({ type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId: e, request: a }),
                        (0, I.j5)(t.formFields) &&
                            -1 !== n &&
                            setTimeout(() => {
                                var t;
                                return (
                                    (t = e),
                                    void r.h.dispatch({ type: "USER_GUILD_JOIN_REQUEST_COACHMARK_SHOW", guildId: t })
                                );
                            }, n),
                        a
                    );
                } catch (t) {
                    let { status: e } = t;
                    switch (e) {
                        case 429:
                            throw (
                                (0, s.Z_)(),
                                a.A.show({
                                    title: m.intl.string(m.t.MmIrpf),
                                    body: m.intl.string(m.t.yjpDQ3),
                                    confirmText: m.intl.string(m.t.XNGT1O),
                                }),
                                { ...t, message: m.intl.string(m.t.yjpDQ3) }
                            );
                        case 403:
                            throw { ...t, message: m.intl.string(m.t["8T1rxN"]) };
                        default:
                            throw {
                                ...t,
                                message:
                                    new l.LG(t)?.getAnyErrorMessage() ??
                                    m.intl.string((0, o.dU)(m.t.R0RpRX, g.default.cS8bw3)),
                            };
                    }
                }
            },
            clearCoachmark: function () {
                r.h.dispatch({ type: "USER_GUILD_JOIN_REQUEST_COACHMARK_CLEAR" });
            },
            reportApplication: function (e) {
                let {
                    guild: t,
                    guildJoinRequest: n,
                    guildJoinRequestUser: i,
                    reason: r,
                    reasonOther: a,
                    responses: s,
                } = e;
                h.default.track(p.HAw.GUILD_MEMBER_APPLICATION_REPORTED, {
                    application_id: n.joinRequestId,
                    applicant_id: i.id,
                    guild_id: t.id,
                    reason: r,
                    reason_other: a,
                    responses: s,
                });
            },
        },
    },
);
