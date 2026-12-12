t.d(l, { U: () => T });
var n = t(477900),
    a = t(582128),
    i = t.t(a, 2),
    r = t(435558),
    s = t.n(r),
    u = t(46054),
    o = t(863071),
    d = t(932111),
    c = t(503698),
    f = t.n(c),
    p = t(939249),
    m = t(855986),
    v = t(734057),
    h = t(71393),
    g = t(576705),
    b = t(260498),
    x = t(426035),
    y = t(722701),
    j = t(521277),
    k = t(738604),
    A = t(697712),
    w = t(899434),
    _ = t(652215),
    S = t(258576),
    C = t(146587),
    E = t(129223);
function I(e) {
    var l;
    let t,
        r,
        { target: s, label: u } = e,
        o =
            ((l = a.useContext(d.Fu)),
            (t = i.useContext(k.bI)?.guildId ?? null),
            (r = (0, m.cf)(
                [b.Ay, y.A, v.A, h.A, g.A],
                () => {
                    if ("overlay" === s.type)
                        return {
                            value: (0, w.de)()
                                ? { kind: "destination", destination: { type: "overlay" } }
                                : { kind: "unavailable" },
                        };
                    if (null == l)
                        return { value: "patch_notes" === s.type ? { kind: "hidden" } : { kind: "unavailable" } };
                    let e = b.Ay.getProject(l);
                    switch (s.type) {
                        case "app_channel":
                        case "voice_channel": {
                            let l = v.A.getChannel(s.channelId),
                                t = l?.guild_id ?? e?.guild_id ?? null;
                            if (null == l || null == t || !g.A.can(_.xBc.VIEW_CHANNEL, l))
                                return { value: { kind: "unavailable" } };
                            return {
                                value: {
                                    kind: "destination",
                                    destination: { type: s.type, guildId: t, channelId: s.channelId },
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
                                    destination: { type: "bot_dm", botUserId: (0, x.Du)(e) },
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
                            let l = h.A.getGuild(e.guild_id);
                            if (null == l || !g.A.can(_.xBc.MANAGE_GUILD, l)) return { value: { kind: "unavailable" } };
                            return {
                                value: { kind: "destination", destination: { type: "automod", guildId: e.guild_id } },
                            };
                        }
                        case "server":
                            if (
                                null == e ||
                                "guild" !== e.install_scope ||
                                null == e.guild_id ||
                                null == h.A.getGuild(e.guild_id)
                            )
                                return { value: { kind: "unavailable" } };
                            return {
                                value: { kind: "destination", destination: { type: "server", guildId: e.guild_id } },
                            };
                        case "rail_pin": {
                            let t = y.A.getPublishStatus(l),
                                n = (t?.views != null && t.views.views.length > 0) || void 0;
                            if (!(0, w.y$)() || !(0, A._)(e, n) || null == e) return { value: { kind: "unavailable" } };
                            return {
                                value: {
                                    kind: "destination",
                                    destination: { type: "rail_pin", projectId: e.id, projectName: e.name },
                                },
                            };
                        }
                        case "patch_notes": {
                            let n = y.A.getPublishStatus(l),
                                a = n?.patchNotesSent?.find((e) => e.publishedRevision === s.revision) ?? null;
                            if (null != a) return { value: { kind: "patch_notes_sent", sent: a } };
                            if (
                                null == e ||
                                "guild" !== e.install_scope ||
                                !(0, b.jf)(e) ||
                                s.revision !== n?.publishedRevision
                            )
                                return { value: { kind: "hidden" } };
                            let i = e.guild_id ?? (null != t ? (0, k.KL)(e, t) : null);
                            if (null == i) return { value: { kind: "hidden" } };
                            return {
                                value: {
                                    kind: "patch_notes_offer",
                                    editorProps: {
                                        projectId: l,
                                        guildId: i,
                                        applicationId: e.application_id,
                                        projectName: e.name,
                                        publishedRevision: s.revision,
                                    },
                                },
                            };
                        }
                    }
                },
                [l, s, t],
            ).value),
            a.useMemo(() => {
                switch (r.kind) {
                    case "destination":
                        return { status: "ready", onPress: () => (0, w.D5)(r.destination) };
                    case "patch_notes_offer":
                        return { status: "ready", onPress: () => (0, w.$l)(r.editorProps) };
                    case "patch_notes_sent":
                        return {
                            status: "ready",
                            muted: !0,
                            labelOverride: C.intl.formatToPlainString(S.default["35VEu5"], { sentHook: (e) => e }),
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
          ? u
          : (0, n.jsx)(p.D, {
                tag: "a",
                role: "link",
                className: f()(E.n, { [E.o]: !0 === o.muted }),
                onClick: o.onPress,
                children: o.labelOverride ?? u,
            });
}
var P = t(259691);
let N = s().once(() =>
    u.A.reactParserFor({
        ...u.A.defaultRules,
        conjureDeepLink: (0, o.p)((e, l, t) => (0, n.jsx)(I, { target: e, label: l }, t)),
        conjureFile: (0, d.hL)((e, l) => (0, n.jsx)(P.A, { attachmentId: e }, l)),
    }),
);
function T() {
    for (var e = arguments.length, l = Array(e), t = 0; t < e; t++) l[t] = arguments[t];
    return N()(...l);
}
