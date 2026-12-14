l.d(t, { U: () => N });
var n = l(477900),
    i = l(582128),
    a = l.t(i, 2),
    r = l(435558),
    u = l.n(r),
    s = l(46054),
    o = l(863071),
    d = l(932111),
    c = l(503698),
    f = l.n(c),
    m = l(939249),
    p = l(855986),
    h = l(734057),
    g = l(71393),
    v = l(576705),
    b = l(260498),
    y = l(426035),
    x = l(722701),
    j = l(521277),
    k = l(738604),
    A = l(697712),
    w = l(899434),
    _ = l(652215),
    S = l(258576),
    E = l(146587),
    C = l(129223);
function P(e) {
    var t;
    let l,
        r,
        { target: u, label: s } = e,
        o =
            ((t = i.useContext(d.Fu)),
            (l = a.useContext(k.bI)?.guildId ?? null),
            (r = (0, p.cf)(
                [b.Ay, x.A, h.A, g.A, v.A],
                () => {
                    if ("overlay" === u.type)
                        return {
                            value: (0, w.de)()
                                ? { kind: "destination", destination: { type: "overlay" } }
                                : { kind: "unavailable" },
                        };
                    if (null == t)
                        return { value: "patch_notes" === u.type ? { kind: "hidden" } : { kind: "unavailable" } };
                    let e = b.Ay.getProject(t);
                    switch (u.type) {
                        case "app_channel":
                        case "voice_channel": {
                            let t = h.A.getChannel(u.channelId),
                                l = t?.guild_id ?? e?.guild_id ?? null;
                            if (null == t || null == l || !v.A.can(_.xBc.VIEW_CHANNEL, t))
                                return { value: { kind: "unavailable" } };
                            return {
                                value: {
                                    kind: "destination",
                                    destination: { type: u.type, guildId: l, channelId: u.channelId },
                                },
                            };
                        }
                        case "profile_widget":
                            if (null == e) return { value: { kind: "unavailable" } };
                            return {
                                value: {
                                    kind: "destination",
                                    destination: {
                                        type: "profile_widget",
                                        guildId: "guild" === e.install_scope ? (e.guild_id ?? void 0) : void 0,
                                        applicationId: e.application_id,
                                    },
                                },
                            };
                        case "bot_dm":
                            if (null == e) return { value: { kind: "unavailable" } };
                            return {
                                value: {
                                    kind: "destination",
                                    destination: { type: "bot_dm", botUserId: (0, y.Du)(e) },
                                },
                            };
                        case "activity":
                            if (null == e) return { value: { kind: "unavailable" } };
                            return {
                                value: {
                                    kind: "destination",
                                    destination: { type: "activity", applicationId: e.application_id },
                                },
                            };
                        case "automod": {
                            if (null == e || "guild" !== e.install_scope || null == e.guild_id)
                                return { value: { kind: "unavailable" } };
                            let t = g.A.getGuild(e.guild_id);
                            if (null == t || !v.A.can(_.xBc.MANAGE_GUILD, t)) return { value: { kind: "unavailable" } };
                            return {
                                value: { kind: "destination", destination: { type: "automod", guildId: e.guild_id } },
                            };
                        }
                        case "server":
                            if (
                                null == e ||
                                "guild" !== e.install_scope ||
                                null == e.guild_id ||
                                null == g.A.getGuild(e.guild_id)
                            )
                                return { value: { kind: "unavailable" } };
                            return {
                                value: { kind: "destination", destination: { type: "server", guildId: e.guild_id } },
                            };
                        case "rail_pin": {
                            let l = x.A.getPublishStatus(t),
                                n = (l?.views != null && l.views.views.length > 0) || void 0;
                            if (!(0, w.y$)() || !(0, A._)(e, n) || null == e) return { value: { kind: "unavailable" } };
                            return {
                                value: {
                                    kind: "destination",
                                    destination: { type: "rail_pin", projectId: e.id, projectName: e.name },
                                },
                            };
                        }
                        case "patch_notes": {
                            let n = x.A.getPublishStatus(t),
                                i = n?.patchNotesSent?.find((e) => e.publishedRevision === u.revision) ?? null;
                            if (null != i) return { value: { kind: "patch_notes_sent", sent: i } };
                            if (
                                null == e ||
                                "guild" !== e.install_scope ||
                                !(0, b.jf)(e) ||
                                u.revision !== n?.publishedRevision
                            )
                                return { value: { kind: "hidden" } };
                            let a = e.guild_id ?? (null != l ? (0, k.KL)(e, l) : null);
                            if (null == a) return { value: { kind: "hidden" } };
                            return {
                                value: {
                                    kind: "patch_notes_offer",
                                    editorProps: {
                                        projectId: t,
                                        guildId: a,
                                        applicationId: e.application_id,
                                        projectName: e.name,
                                        publishedRevision: u.revision,
                                    },
                                },
                            };
                        }
                    }
                },
                [t, u, l],
            ).value),
            i.useMemo(() => {
                switch (r.kind) {
                    case "destination":
                        return { status: "ready", onPress: () => (0, w.D5)(r.destination) };
                    case "patch_notes_offer":
                        return { status: "ready", onPress: () => (0, w.$l)(r.editorProps) };
                    case "patch_notes_sent":
                        return {
                            status: "ready",
                            muted: !0,
                            labelOverride: E.intl.formatToPlainString(S.default["35VEu5"], { sentHook: (e) => e }),
                            onPress: () => (0, j.Y0)(r.sent),
                        };
                    case "unavailable":
                        return { status: "unavailable" };
                    case "hidden":
                        return { status: "hidden" };
                }
            }, [r]));
    return "hidden" === o.status
        ? null
        : "unavailable" === o.status
          ? s
          : (0, n.jsx)(m.D, {
                tag: "a",
                role: "link",
                className: f()(C.n, { [C.o]: !0 === o.muted }),
                onClick: o.onPress,
                children: o.labelOverride ?? s,
            });
}
var I = l(259691);
let T = u().once(() =>
    s.A.reactParserFor({
        ...s.A.defaultRules,
        conjureDeepLink: (0, o.p)((e, t, l) => (0, n.jsx)(P, { target: e, label: t }, l)),
        conjureFile: (0, d.hL)((e, t) => (0, n.jsx)(I.A, { attachmentId: e }, t)),
    }),
);
function N() {
    for (var e = arguments.length, t = Array(e), l = 0; l < e; l++) t[l] = arguments[l];
    return T()(...t);
}
