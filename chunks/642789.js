l.d(t, { U: () => $ });
var n = l(477900),
    i = l(582128),
    r = l.t(i, 2),
    a = l(435558),
    s = l.n(a),
    u = l(46054),
    o = l(863071),
    d = l(932111),
    c = l(503698),
    f = l.n(c),
    p = l(855986),
    m = l(939249),
    h = l(47167),
    g = l(734057),
    v = l(52133),
    b = l(71393),
    y = l(576705),
    x = l(260498),
    j = l(426035),
    k = l(722701),
    A = l(521277),
    w = l(738604),
    _ = l(697712),
    S = l(899434),
    E = l(652215),
    C = l(258576),
    P = l(146587);
function I(e, t) {
    if (e.kind !== t.kind) return !1;
    switch (e.kind) {
        case "destination":
            return "destination" === t.kind && (0, v.A)(e.destination, t.destination);
        case "patch_notes_offer":
            return "patch_notes_offer" === t.kind && (0, v.A)(e.editorProps, t.editorProps);
        case "patch_notes_sent":
            return "patch_notes_sent" === t.kind && (0, v.A)(e.sent, t.sent);
        case "unavailable":
        case "hidden":
            return !0;
    }
}
var T = l(129223);
function N(e) {
    let { channelId: t, label: l } = e,
        n = (0, p.bG)([g.A], () => g.A.getChannel(t), [t]);
    return (0, h.Ay)(n, !0) ?? l;
}
function L(e) {
    var t;
    let l,
        a,
        { target: s, label: u } = e,
        o =
            ((t = i.useContext(d.Fu)),
            (l = r.useContext(w.bI)?.guildId ?? null),
            (a = (0, p.bG)(
                [x.Ay, k.A, g.A, b.A, y.A],
                () => {
                    if ("overlay" === s.type)
                        return (0, S.de)()
                            ? { kind: "destination", destination: { type: "overlay" } }
                            : { kind: "unavailable" };
                    if (null == t) return "patch_notes" === s.type ? { kind: "hidden" } : { kind: "unavailable" };
                    let e = x.Ay.getProject(t);
                    switch (s.type) {
                        case "app_channel":
                        case "voice_channel": {
                            let t = g.A.getChannel(s.channelId),
                                l = t?.guild_id ?? e?.guild_id ?? null;
                            if (null == t || null == l || !y.A.can(E.xBc.VIEW_CHANNEL, t))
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
                            return { kind: "destination", destination: { type: "bot_dm", botUserId: (0, j.Du)(e) } };
                        case "activity":
                            if (null == e) return { kind: "unavailable" };
                            return {
                                kind: "destination",
                                destination: { type: "activity", applicationId: e.application_id },
                            };
                        case "automod": {
                            if (null == e || "guild" !== e.install_scope || null == e.guild_id)
                                return { kind: "unavailable" };
                            let t = b.A.getGuild(e.guild_id);
                            if (null == t || !y.A.can(E.xBc.MANAGE_GUILD, t)) return { kind: "unavailable" };
                            return { kind: "destination", destination: { type: "automod", guildId: e.guild_id } };
                        }
                        case "server":
                            if (
                                null == e ||
                                "guild" !== e.install_scope ||
                                null == e.guild_id ||
                                null == b.A.getGuild(e.guild_id)
                            )
                                return { kind: "unavailable" };
                            return { kind: "destination", destination: { type: "server", guildId: e.guild_id } };
                        case "rail_pin": {
                            let l = k.A.getPublishStatus(t),
                                n = (l?.views != null && l.views.views.length > 0) || void 0;
                            if (!(0, S.y$)() || !(0, _._)(e, n) || null == e) return { kind: "unavailable" };
                            return {
                                kind: "destination",
                                destination: { type: "rail_pin", projectId: e.id, projectName: e.name },
                            };
                        }
                        case "patch_notes": {
                            let n = k.A.getPublishStatus(t),
                                i = n?.patchNotesSent?.find((e) => e.publishedRevision === s.revision) ?? null;
                            if (null != i) return { kind: "patch_notes_sent", sent: i };
                            if (
                                null == e ||
                                "guild" !== e.install_scope ||
                                !(0, x.jf)(e) ||
                                s.revision !== n?.publishedRevision
                            )
                                return { kind: "hidden" };
                            let r = e.guild_id ?? (null != l ? (0, w.KL)(e, l) : null);
                            if (null == r) return { kind: "hidden" };
                            return {
                                kind: "patch_notes_offer",
                                editorProps: {
                                    projectId: t,
                                    guildId: r,
                                    applicationId: e.application_id,
                                    projectName: e.name,
                                    publishedRevision: s.revision,
                                },
                            };
                        }
                    }
                },
                [t, s, l],
                I,
            )),
            i.useMemo(() => {
                switch (a.kind) {
                    case "destination":
                        return { status: "ready", onPress: () => (0, S.D5)(a.destination) };
                    case "patch_notes_offer":
                        return { status: "ready", onPress: () => (0, S.$l)(a.editorProps) };
                    case "patch_notes_sent":
                        return {
                            status: "ready",
                            muted: !0,
                            labelOverride: P.intl.formatToPlainString(C.default["35VEu5"], { sentHook: (e) => e }),
                            onPress: () => (0, A.Y0)(a.sent),
                        };
                    case "unavailable":
                        return { status: "unavailable" };
                    case "hidden":
                        return { status: "hidden" };
                }
            }, [a]));
    if ("hidden" === o.status) return null;
    if ("unavailable" === o.status) return u;
    let c = "app_channel" === s.type && u.startsWith("#") ? (0, n.jsx)(N, { channelId: s.channelId, label: u }) : u;
    return (0, n.jsx)(m.D, {
        tag: "a",
        role: "link",
        className: f()(T.n, { [T.o]: !0 === o.muted }),
        onClick: o.onPress,
        children: o.labelOverride ?? c,
    });
}
var M = l(259691);
let D = s().once(() =>
    u.A.reactParserFor({
        ...u.A.defaultRules,
        conjureDeepLink: (0, o.p)((e, t, l) => (0, n.jsx)(L, { target: e, label: t }, l)),
        conjureFile: (0, d.hL)((e, t) => (0, n.jsx)(M.A, { attachmentId: e }, t)),
    }),
);
function $() {
    for (var e = arguments.length, t = Array(e), l = 0; l < e; l++) t[l] = arguments[l];
    return D()(...t);
}
