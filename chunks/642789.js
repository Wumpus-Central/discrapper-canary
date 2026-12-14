l.d(t, { U: () => M });
var n = l(477900),
    i = l(582128),
    a = l.t(i, 2),
    r = l(435558),
    s = l.n(r),
    u = l(46054),
    o = l(863071),
    d = l(932111),
    c = l(503698),
    f = l.n(c),
    p = l(939249),
    m = l(855986),
    h = l(52133),
    g = l(734057),
    v = l(71393),
    b = l(576705),
    y = l(260498),
    x = l(426035),
    j = l(722701),
    k = l(521277),
    A = l(738604),
    w = l(697712),
    _ = l(899434),
    S = l(652215),
    E = l(258576),
    C = l(146587);
function P(e, t) {
    if (e.kind !== t.kind) return !1;
    switch (e.kind) {
        case "destination":
            return "destination" === t.kind && (0, h.A)(e.destination, t.destination);
        case "patch_notes_offer":
            return "patch_notes_offer" === t.kind && (0, h.A)(e.editorProps, t.editorProps);
        case "patch_notes_sent":
            return "patch_notes_sent" === t.kind && (0, h.A)(e.sent, t.sent);
        case "unavailable":
        case "hidden":
            return !0;
    }
}
var I = l(129223);
function T(e) {
    var t;
    let l,
        r,
        { target: s, label: u } = e,
        o =
            ((t = i.useContext(d.Fu)),
            (l = a.useContext(A.bI)?.guildId ?? null),
            (r = (0, m.bG)(
                [y.Ay, j.A, g.A, v.A, b.A],
                () => {
                    if ("overlay" === s.type)
                        return (0, _.de)()
                            ? { kind: "destination", destination: { type: "overlay" } }
                            : { kind: "unavailable" };
                    if (null == t) return "patch_notes" === s.type ? { kind: "hidden" } : { kind: "unavailable" };
                    let e = y.Ay.getProject(t);
                    switch (s.type) {
                        case "app_channel":
                        case "voice_channel": {
                            let t = g.A.getChannel(s.channelId),
                                l = t?.guild_id ?? e?.guild_id ?? null;
                            if (null == t || null == l || !b.A.can(S.xBc.VIEW_CHANNEL, t))
                                return { kind: "unavailable" };
                            return {
                                kind: "destination",
                                destination: { type: s.type, guildId: l, channelId: s.channelId },
                            };
                        }
                        case "profile_widget":
                            if (null == e) return { kind: "unavailable" };
                            return {
                                kind: "destination",
                                destination: {
                                    type: "profile_widget",
                                    guildId: "guild" === e.install_scope ? (e.guild_id ?? void 0) : void 0,
                                    applicationId: e.application_id,
                                },
                            };
                        case "bot_dm":
                            if (null == e) return { kind: "unavailable" };
                            return { kind: "destination", destination: { type: "bot_dm", botUserId: (0, x.Du)(e) } };
                        case "activity":
                            if (null == e) return { kind: "unavailable" };
                            return {
                                kind: "destination",
                                destination: { type: "activity", applicationId: e.application_id },
                            };
                        case "automod": {
                            if (null == e || "guild" !== e.install_scope || null == e.guild_id)
                                return { kind: "unavailable" };
                            let t = v.A.getGuild(e.guild_id);
                            if (null == t || !b.A.can(S.xBc.MANAGE_GUILD, t)) return { kind: "unavailable" };
                            return { kind: "destination", destination: { type: "automod", guildId: e.guild_id } };
                        }
                        case "server":
                            if (
                                null == e ||
                                "guild" !== e.install_scope ||
                                null == e.guild_id ||
                                null == v.A.getGuild(e.guild_id)
                            )
                                return { kind: "unavailable" };
                            return { kind: "destination", destination: { type: "server", guildId: e.guild_id } };
                        case "rail_pin": {
                            let l = j.A.getPublishStatus(t),
                                n = (l?.views != null && l.views.views.length > 0) || void 0;
                            if (!(0, _.y$)() || !(0, w._)(e, n) || null == e) return { kind: "unavailable" };
                            return {
                                kind: "destination",
                                destination: { type: "rail_pin", projectId: e.id, projectName: e.name },
                            };
                        }
                        case "patch_notes": {
                            let n = j.A.getPublishStatus(t),
                                i = n?.patchNotesSent?.find((e) => e.publishedRevision === s.revision) ?? null;
                            if (null != i) return { kind: "patch_notes_sent", sent: i };
                            if (
                                null == e ||
                                "guild" !== e.install_scope ||
                                !(0, y.jf)(e) ||
                                s.revision !== n?.publishedRevision
                            )
                                return { kind: "hidden" };
                            let a = e.guild_id ?? (null != l ? (0, A.KL)(e, l) : null);
                            if (null == a) return { kind: "hidden" };
                            return {
                                kind: "patch_notes_offer",
                                editorProps: {
                                    projectId: t,
                                    guildId: a,
                                    applicationId: e.application_id,
                                    projectName: e.name,
                                    publishedRevision: s.revision,
                                },
                            };
                        }
                    }
                },
                [t, s, l],
                P,
            )),
            i.useMemo(() => {
                switch (r.kind) {
                    case "destination":
                        return { status: "ready", onPress: () => (0, _.D5)(r.destination) };
                    case "patch_notes_offer":
                        return { status: "ready", onPress: () => (0, _.$l)(r.editorProps) };
                    case "patch_notes_sent":
                        return {
                            status: "ready",
                            muted: !0,
                            labelOverride: C.intl.formatToPlainString(E.default["35VEu5"], { sentHook: (e) => e }),
                            onPress: () => (0, k.Y0)(r.sent),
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
          ? u
          : (0, n.jsx)(p.D, {
                tag: "a",
                role: "link",
                className: f()(I.n, { [I.o]: !0 === o.muted }),
                onClick: o.onPress,
                children: o.labelOverride ?? u,
            });
}
var N = l(259691);
let L = s().once(() =>
    u.A.reactParserFor({
        ...u.A.defaultRules,
        conjureDeepLink: (0, o.p)((e, t, l) => (0, n.jsx)(T, { target: e, label: t }, l)),
        conjureFile: (0, d.hL)((e, t) => (0, n.jsx)(N.A, { attachmentId: e }, t)),
    }),
);
function M() {
    for (var e = arguments.length, t = Array(e), l = 0; l < e; l++) t[l] = arguments[l];
    return L()(...t);
}
