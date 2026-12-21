(n.d(t, { jk: () => F, Nw: () => Y, l1: () => j, Iy: () => V, w0: () => K, r$: () => W, EN: () => B }), n(321073));
var i,
    r = n(582128),
    a = n(517846),
    s = n(665260),
    l = n(620632),
    o = n(765178),
    d = n(73153),
    u = n(157559),
    c = n(465532),
    _ = n(966608),
    E = n(732276),
    f = n(149468),
    A = n(207777),
    h = n(477900),
    I = n(192308),
    p = n(853742),
    m = n(458914),
    g = n(451909),
    T = n(195880),
    S = n(669700),
    N = n(677413),
    C = n(46653),
    O = n(734057),
    R = n(31717),
    y = n(596344),
    L = n(101392),
    b = n(927813),
    D = n(661191),
    v = n(292348),
    P = n(268761),
    M = n(406704),
    U = n(474078),
    w = n(37411),
    G = n(652215),
    x = n(381941),
    k = n(146587),
    F =
        (((i = {})[(i.Disabled = 1)] = "Disabled"),
        (i[(i.Enabled = 2)] = "Enabled"),
        (i[(i.PrivateOnly = 3)] = "PrivateOnly"),
        i);
function B(e) {
    let t = (0, M.n)(e);
    return (0, M.Tb)(e) ? (t ? 2 : 3) : 1;
}
function V(e, t) {
    return 3 === t || (e.isPrivate ?? !1);
}
function H(e, t) {
    return e.length > t ? e.substring(0, t) + "..." : e;
}
function j(e, t) {
    let n = null == t ? null : y.A.getMessage(e.id, t),
        i = n?.getContentMessage(),
        r = i?.embeds?.[0]?.rawTitle ?? "",
        a = n?.poll?.question?.text ?? "";
    if ("" !== r) return H(r, 40);
    {
        if ("" !== a) return H(a, 80);
        let t = g.Ay.unparse(i?.content ?? "", e.id, !0),
            n = (0, U.A)(t.split("\n")[0], !0);
        n = n.replace(/^[ #-]+/, "");
        let r = [];
        for (;;) {
            let e = n.match(/(?:\s|[!@#$%^&*()_\-+={}[\]:";'<>?,./])+/);
            if (null == e || null == e.index) {
                r.push(n);
                break;
            }
            (r.push(n.substring(0, e.index)), r.push(e[0]), (n = n.substring(e.index + e[0].length)));
        }
        let s = r[0];
        for (let e = 1; e < r.length; e++) {
            let t = s + r[e];
            if (t.length > 40) break;
            s = t;
        }
        return H(s, 40);
    }
}
function W(e) {
    let {
        parentChannel: t,
        parentMessageId: n,
        threadSettings: i,
        privateThreadMode: s,
        location: o,
        onThreadCreated: d,
        useDefaultThreadName: u,
        uploadHandler: f,
    } = e;
    return r.useCallback(
        async (e, r, A) => {
            var h, I, p, m, T;
            let N = null == n || e.length > 0 || (r?.length ?? 0) > 0 || (A?.length ?? 0) > 0,
                C = V(i, s),
                y = i.name ?? "";
            if ("" === y && u) {
                let e = j(t, n);
                y = "" !== e ? e : k.intl.string(k.t["7Xm5QI"]);
            }
            let L = (0, P.Gl)(t),
                b = O.A.getChannel(D.default.castMessageIdAsChannelId(n)),
                v = await $(t, [], void 0, () => {
                    let e = null != n ? G.Rsh.CHANNEL_MESSAGE_THREADS(t.id, n) : G.Rsh.CHANNEL_THREADS(t.id);
                    return l.Bo.post({
                        url: e,
                        body: {
                            name: y,
                            type: C
                                ? G.rbe.PRIVATE_THREAD
                                : t.type === G.rbe.GUILD_ANNOUNCEMENT
                                  ? G.rbe.ANNOUNCEMENT_THREAD
                                  : G.rbe.PUBLIC_THREAD,
                            auto_archive_duration: L,
                            location: o,
                        },
                        rejectWithError: (0, l.fT)(),
                    });
                });
            (v.id !== b?.id &&
                (c.A.clearDraft(t.id, R.C.ThreadSettings),
                c.A.clearDraft(t.id, R.C.FirstThreadMessage),
                d?.(v),
                N &&
                    ((h = v),
                    (I = e),
                    (p = r),
                    (m = A),
                    null != (T = f) && null != m && m.length > 0
                        ? T(h, m, I, p)
                        : null != p && p.length > 0
                          ? _.A.sendStickers(h.id, p, g.Ay.parse(h, I), { location: x.Hx.THREAD_CREATION })
                          : _.A.sendMessage(h.id, g.Ay.parse(h, I), void 0, { location: x.Hx.THREAD_CREATION }),
                    (0, S.hs)(a.w.THREAD_CREATED))),
                E.A.clearAll(t.id, R.C.FirstThreadMessage));
        },
        [t, n, i, d, s, o, u, f],
    );
}
function Y(e, t, n, i, r) {
    return $(e, [], void 0, () =>
        l.Bo.post({
            url: G.Rsh.CHANNEL_THREADS(e.id),
            body: { name: t, type: n, auto_archive_duration: i, location: r },
            rejectWithError: (0, l.fT)(),
        }),
    );
}
function K(e) {
    let {
        parentChannel: t,
        name: n,
        appliedTags: i,
        analyticsLocations: a,
        onThreadCreated: o,
        upload: d,
        activityAction: u,
        applicationId: _,
        voiceChatEnabled: A,
    } = e;
    return r.useCallback(
        async (e, r, h) => {
            var I;
            let g,
                T,
                S,
                O,
                y = 0,
                [L, b] = (0, N.Ay)(e);
            L && ((e = b), (y = (0, s.UI)(y, G.pr7.SUPPRESS_NOTIFICATIONS)));
            let D = (0, P.Gl)(t, null),
                M = G.Rsh.CHANNEL_THREADS(t.id) + "?use_nested_fields=true",
                U = {
                    name: n,
                    auto_archive_duration: D,
                    applied_tags: i,
                    message: { content: e, sticker_ids: r, flags: 0 !== y ? y : void 0 },
                },
                w =
                    null != u
                        ? ((I = u),
                          null == (T = null != (g = I.activity?.session_id) ? g : C.default.getSessionId())
                              ? null
                              : {
                                    type: I.type,
                                    session_id: T,
                                    target_user_id: I.targetUserId,
                                    party_id: I.activity?.party?.id,
                                })
                        : null;
            if (
                (null != w &&
                    null != u &&
                    ((U.message.application_id = u.activity?.application_id), (U.message.activity = w)),
                null != h && h.length > 0)
            )
                try {
                    let e = await d(h);
                    ((S = e.uploaderFile), (U.message.attachments = e.files.map((e, t) => (0, v.OW)(e, t))));
                } catch (r) {
                    let { file: e, code: n, reason: i } = r;
                    throw (
                        (0, m.k)({ file: e, guildId: t.getGuildId(), analyticsLocations: a ?? [], code: n, reason: i }),
                        r
                    );
                }
            function k() {
                return $(t, a, S, () => l.Bo.post({ url: M, body: U, rejectWithError: (0, l.fT)() }));
            }
            try {
                O = await k();
            } catch (e) {
                if (e?.body?.code === G.t02.UNKNOWN_SESSION && null != w)
                    (delete U.message.activity, delete U.message.application_id, (O = await k()));
                else throw e;
            }
            return (
                c.A.clearDraft(t.id, R.C.ThreadSettings),
                c.A.clearDraft(t.id, R.C.FirstThreadMessage),
                E.A.clearAll(t.id, R.C.FirstThreadMessage),
                (0, p.Lj)({
                    guildId: t.guild_id,
                    channelId: t.id,
                    postId: O.id,
                    applicationId: _,
                    voiceChatEnabled: A,
                }),
                null != U.message.application_id &&
                    f.Ay.trackWithMetadata(G.HAw.INVITE_SENT, {
                        location: x.Hx.THREAD_CREATION,
                        invite_type: G.G2g.APPLICATION,
                        application_id: U.message.application_id,
                        guild_id: t.getGuildId(),
                        channel_id: O.id,
                        message_id: O.id,
                    }),
                o?.(O),
                O
            );
        },
        [t, n, i, o, a, d, u, A, _],
    );
}
async function $(e, t, i, r) {
    let s,
        l = e.isForumLikeChannel();
    try {
        ((s = await r()),
            null == s.body
                ? u.A.show({ title: k.intl.string(k.t.j2d6Km), body: k.intl.string(k.t.fEptJP) })
                : (d.h.dispatch({ type: "SLOWMODE_RESET_COOLDOWN", slowmodeType: L.R.CreateThread, channelId: e.id }),
                  l && null != s.body.message && (0, S.hs)(a.w.FORUM_POST_CREATED),
                  d.h.dispatch({ type: "THREAD_CREATE_LOCAL", channelId: s.body.id }),
                  o.O.announce(k.intl.string(l ? k.t.zDAG2N : k.t.XkUoBb))));
    } catch (r) {
        if (r.body?.code === G.t02.TOO_MANY_THREADS)
            u.A.show({
                title: l ? k.intl.string(k.t.vWNFkx) : k.intl.string(k.t["1KEdvB"]),
                body: l ? k.intl.string(k.t.KGaiEK) : k.intl.string(k.t.P0wT5S),
            });
        else if (r.body?.code === G.t02.TOO_MANY_ANNOUNCEMENT_THREADS)
            u.A.show({ title: k.intl.string(k.t["1KEdvB"]), body: k.intl.string(k.t.jDMxz2) });
        else if (r.body?.code === G.t02.SLOWMODE_RATE_LIMITED) {
            let t = r.body.retry_after ?? 0;
            t > 0 &&
                d.h.dispatch({
                    type: "SLOWMODE_SET_COOLDOWN",
                    channelId: e.id,
                    slowmodeType: L.R.CreateThread,
                    cooldownMs: t * b.A.Millis.SECOND,
                });
        } else if (429 === r.status)
            u.A.show({
                title: l ? k.intl.string(k.t.vWNFkx) : k.intl.string(k.t["1KEdvB"]),
                body: k.intl.string(k.t.Whhv4w),
            });
        else if (w.$j.has(r.body?.code)) throw r;
        else if (r.body?.code === G.t02.INVALID_FORM_BODY && r.body?.errors?.name != null) throw r;
        else if (r.body?.code === G.t02.UNKNOWN_SESSION) throw r;
        else if (w.F4.has(r.body?.code)) {
            if (null != i)
                if (r.body?.code === G.t02.EXPLICIT_CONTENT) {
                    let t = (0, T.m)();
                    if (null != r.body.attachments && r.body.attachments.length > 0) {
                        var c;
                        (d.h.dispatch({
                            type: "MESSAGE_EXPLICIT_CONTENT_FP_CREATE",
                            messageId: t,
                            channelId: e.id,
                            attachments: r.body.attachments,
                        }),
                            (c = e.id),
                            (0, I.mM)(async () => {
                                let { default: e } = await Promise.all([
                                    n.e(493888),
                                    n.e(328276),
                                    n.e(940258),
                                    n.e(253220),
                                    n.e(666009),
                                ]).then(n.bind(n, 33216));
                                return (n) => (0, h.jsx)(e, { ...n, channelId: c, messageId: t });
                            }));
                    }
                } else
                    (0, m.k)({
                        file: i,
                        guildId: e.getGuildId(),
                        analyticsLocations: t ?? [],
                        code: r.body?.code,
                        reason: r.body?.reason,
                    });
            return new Promise((e, t) => {
                (null == r.body && t(),
                    A.A.addConditionalChangeListener(() => {
                        let n = A.A.getAndDeleteMostRecentUserCreatedThreadId();
                        if (null != n) {
                            let i = O.A.getChannel(n);
                            return (null == i ? t() : e(i), !1);
                        }
                    }));
            });
        } else u.A.show({ title: k.intl.string(k.t.j2d6Km), body: k.intl.string(k.t.fEptJP) });
    }
    let E = await new Promise((e, t) => {
        (null == s.body && t(),
            O.A.addConditionalChangeListener(() => {
                let t = O.A.getChannel(s.body.id);
                if (null != t) return (e(t), !1);
            }));
    });
    try {
        await _.A.fetchMessages({ channelId: E.id, limit: 30 });
    } catch (e) {}
    return E;
}
