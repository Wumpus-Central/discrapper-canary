var i,
    r = n(517846),
    a = n(620632),
    s = n(765178),
    l = n(73153),
    o = n(157559),
    d = n(149468),
    c = n(505527),
    u = n(669700),
    _ = n(7909),
    E = n(46653),
    f = n(734057),
    A = n(596344),
    h = n(129230),
    I = n(203982),
    p = n(927813),
    m = n(690521),
    g = n(673375),
    T = n(652215),
    S = n(146587),
    N =
        (((i = {}).MESSAGE = "Message"),
        (i.FORUM_TOOLBAR = "Forum Toolbar"),
        (i.MOBILE_MEDIA_VIEWER = "Mobile Media Viewer"),
        (i.MESSAGE_HOVER_BAR = "Message Hover Bar"),
        (i.MESSAGE_INLINE_BUTTON = "Message Inline Button"),
        (i.MESSAGE_CONTEXT_MENU = "Message Context Menu"),
        (i.MESSAGE_REACTION_PICKER = "Message Reaction Picker"),
        (i.MESSAGE_SHORTCUT = "Message Shortcut"),
        (i.DOUBLE_TAP = "Double Tap"),
        (i.IN_APP_NOTIFICATION = "In App Notification"),
        i);
function C(e, t, n) {
    let { headers: i, status: r, body: a } = e;
    if (429 === r) {
        if (n.isRetry) return !0;
        let e = parseInt(i["retry-after"]);
        return (isNaN(e) || setTimeout(t, e * p.A.Millis.SECOND), !1);
    }
    if (403 === r)
        switch (a && a.code) {
            case T.t02.TOO_MANY_REACTIONS:
                o.A.show({
                    title: S.intl.string(S.t.lFddsR),
                    body: S.intl.string(S.t.h27eIm),
                    confirmText: S.intl.string(S.t.BddRzS),
                });
                break;
            case T.t02.REACTION_BLOCKED:
                I._.dispatch(T.jej.SHAKE_APP, { duration: 200, intensity: 2 });
        }
    else if (!n.isRetry) return (t(), !1);
    return !0;
}
function O(e, t, n, i, r) {
    l.h.dispatch({
        type: e,
        channelId: t,
        messageId: n,
        userId: r?.userId ?? E.default.getId(),
        emoji: i,
        optimistic: !0,
        colors: r?.colors ?? [],
        reactionType: r?.burst ? c.v6.BURST : c.v6.NORMAL,
    });
}
function R(e) {
    let { channelId: t, messageId: n, emoji: i, userId: r, useTypeEndpoint: a = !1, type: s = c.v6.NORMAL } = e,
        l = null != i.id ? `${i.name}:${i.id}` : i.name;
    return null == r
        ? T.Rsh.REACTIONS(t, n, l)
        : a
          ? T.Rsh.REACTION_WITH_TYPE(t, n, l, r, s)
          : T.Rsh.REACTION(t, n, l, r);
}
async function y(e, t) {
    let n = [];
    if (t)
        try {
            n = await (0, m.D_)(e);
        } catch {}
    return n;
}
n.d(
    t,
    {},
    {
        BB: async function e(t, n, i) {
            var l, E, I, p;
            let m,
                N = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "Message",
                L = arguments.length > 4 ? arguments[4] : void 0,
                b = null != L && !!L.burst,
                D = null != L && !!L.isRetry;
            if (
                !D &&
                ((l = t),
                (E = n),
                (I = i),
                (p = b),
                null != (m = A.A.getMessage(l, E)) && m.userHasReactedWithEmoji(I, p))
            )
                return void o.A.show({
                    title: S.intl.string(S.t["uaUU/g"]),
                    body: S.intl.string(S.t.psMorl),
                    confirmText: S.intl.string(S.t["NX+WJN"]),
                });
            let v = A.A.getMessage(t, n),
                P = D ? L?.isNewReaction === !0 : null != v && null == v.getReaction({ ...i, animated: !1 }),
                M = await y(i, b);
            return (
                O("MESSAGE_REACTION_ADD", t, n, i, { burst: b, colors: M }),
                await _.A.unarchiveThreadIfNecessary(t),
                a.Bo.put({
                    url: R({ channelId: t, messageId: n, emoji: i, userId: "@me" }),
                    query: { location: N, type: b ? c.v6.BURST : c.v6.NORMAL },
                    oldFormErrors: !0,
                    rejectWithError: (0, a.fT)(),
                })
                    .then(() => {
                        if ((P && (0, u.hs)(r.w.REACTION_ADDED), "Message Shortcut" === N)) {
                            let e = f.A.getChannel(t);
                            h.default.track(T.HAw.MESSAGE_SHORTCUT_ACTION_SENT, {
                                channel_id: t,
                                guild_id: e?.guild_id,
                                original_message_id: n,
                                emoji_id: i.id ?? i.name,
                                action: "react",
                                ...(0, d.H$)(e?.guild_id),
                                ...(0, d.dI)(e),
                            });
                        }
                        b
                            ? (s.O.announce(S.intl.formatToPlainString(S.t["RJlG+R"], { name: i.name })),
                              g.A.triggerFullscreenAnimation({
                                  channelId: t,
                                  messageId: n,
                                  emoji: { ...i, animated: !1 },
                              }))
                            : s.O.announce(S.intl.formatToPlainString(S.t.ol4acF, { name: i.name }));
                    })
                    .catch((r) => {
                        C(r, () => e(t, n, i, N, { burst: b, isRetry: !0, isNewReaction: P }), { isRetry: D }) &&
                            (O("MESSAGE_REACTION_REMOVE", t, n, i, { burst: b }),
                            b
                                ? s.O.announce(S.intl.formatToPlainString(S.t.fJeu87, { name: i.name }))
                                : s.O.announce(S.intl.formatToPlainString(S.t["UUn5V+"], { name: i.name })));
                    })
            );
        },
        Go: async function e(t, n, i) {
            let r = null != i && !!i.isRetry;
            (await _.A.unarchiveThreadIfNecessary(t),
                a.Bo.del({ url: T.Rsh.REMOVE_REACTIONS(t, n), oldFormErrors: !0, rejectWithError: (0, a.fT)() }).catch(
                    (i) => {
                        C(i, () => e(t, n, { isRetry: !0 }), { isRetry: r });
                    },
                ));
        },
        Jf: async function e(t, n, i, r) {
            let s = null != r && !!r.isRetry;
            await _.A.unarchiveThreadIfNecessary(t);
            let l = null === i.id ? i.name : `${i.name}:${i.id}`;
            a.Bo.del({
                url: T.Rsh.REMOVE_EMOJI_REACTIONS(t, n, l),
                oldFormErrors: !0,
                rejectWithError: (0, a.fT)(),
            }).catch((r) => {
                C(r, () => e(t, n, i, { isRetry: !0 }), { isRetry: s });
            });
        },
        ao: async function (e) {
            let t,
                { channelId: n, messageId: i, emoji: r, limit: s, after: o, type: d } = e,
                u =
                    d === c.v6.VOTE
                        ? ((t = r.id ?? r.name), T.Rsh.POLL_ANSWER_VOTERS(n, i, t))
                        : R({ channelId: n, messageId: i, emoji: r }),
                _ = await a.Bo.get({
                    url: u,
                    query: { limit: s, after: o, type: d },
                    oldFormErrors: !0,
                    rejectWithError: (0, a.fT)(),
                }),
                E = d === c.v6.VOTE ? _.body.users : _.body;
            return (
                l.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: n,
                    messageId: i,
                    users: E,
                    emoji: r,
                    reactionType: d,
                }),
                E
            );
        },
        et: async function e(t) {
            let { channelId: n, messageId: i, emoji: r, location: l = "Message", userId: o, options: d } = t,
                u = null != d && !!d.burst,
                E = null != d && !!d.isRetry;
            (O("MESSAGE_REACTION_REMOVE", n, i, r, { userId: o, burst: u }),
                await _.A.unarchiveThreadIfNecessary(n),
                a.Bo.del({
                    url: R({
                        channelId: n,
                        messageId: i,
                        emoji: r,
                        userId: o ?? "@me",
                        type: u ? c.v6.BURST : c.v6.NORMAL,
                        useTypeEndpoint: !0,
                    }),
                    query: { location: l, burst: u },
                    oldFormErrors: !0,
                    rejectWithError: (0, a.fT)(),
                })
                    .then(() => {
                        d?.burst
                            ? s.O.announce(S.intl.formatToPlainString(S.t["3l9f6u"], { name: r.name }))
                            : s.O.announce(S.intl.formatToPlainString(S.t["DQxi+7"], { name: r.name }));
                    })
                    .catch(async (t) => {
                        if (
                            C(
                                t,
                                () =>
                                    e({
                                        channelId: n,
                                        messageId: i,
                                        emoji: r,
                                        location: l,
                                        userId: o,
                                        options: { burst: u, isRetry: !0 },
                                    }),
                                { isRetry: E },
                            )
                        ) {
                            let e = await y(r, u);
                            (O("MESSAGE_REACTION_ADD", n, i, r, { userId: o, burst: u, colors: e }),
                                d?.burst
                                    ? s.O.announce(S.intl.formatToPlainString(S.t.OamVbV, { name: r.name }))
                                    : s.O.announce(S.intl.formatToPlainString(S.t["tD9+b+"], { name: r.name })));
                        }
                    }));
        },
        on: function (e) {
            let { channelId: t, messageId: n, emoji: i, key: r } = e;
            l.h.dispatch({ type: "BURST_REACTION_EFFECT_PLAY", channelId: t, messageId: n, emoji: i, key: r });
        },
        qN: N,
    },
);
