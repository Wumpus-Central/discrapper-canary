var i = n(47167),
    r = n(121681),
    a = n(7584),
    s = n(620181),
    l = n(863005),
    o = n(734057),
    d = n(808728),
    u = n(696451),
    c = n(317525),
    _ = n(71393),
    E = n(576705),
    f = n(994500),
    A = n(287809),
    h = n(53799),
    I = n(690521),
    p = n(661191),
    m = n(408018),
    g = n(652215),
    T = n(307731);
function S(e, t, n, m) {
    let { allowUsers: S = !0, allowRoles: C = !0 } = m ?? {};
    switch (e[0]) {
        case "@":
            return (function (e, t, n, i, r) {
                let [a, s] = e.slice(1).split("#", 2),
                    l = null != t ? _.A.getGuild(t) : null;
                if (r && null == s && null != l) {
                    for (let e of c.A.getSortedRoles(l.id))
                        if (a === e.name) return { type: "roleMention", roleId: e.id, children: [{ text: "" }] };
                }
                if (i) {
                    let e = null != n ? o.A.getChannel(n) : null;
                    if (null == e) return null;
                    let i = (
                        e.isPrivate()
                            ? e.recipients
                            : u.Ay.getMembers(t).map((e) => {
                                  let { userId: t } = e;
                                  return t;
                              })
                    )
                        .map((e) => A.default.getUser(e))
                        .filter((e) => void 0 !== e && N(a, s, e));
                    if (1 === i.length) {
                        let e = i[0];
                        if (N(a, s, e, { requireExact: !0 }))
                            return { type: "userMention", userId: e.id, children: [{ text: "" }] };
                    }
                }
                return null;
            })(e, t, n, S, C);
        case ":":
            return (function (e, t, n) {
                let i = a.Ay.EMOJI_NAME_RE.exec(e);
                if (null == i) return null;
                let l = i[1],
                    d = r.Ay.getDisambiguatedEmojiContext(t),
                    u = (0, s.A)(d, l),
                    c = null != n ? o.A.getChannel(n) : null;
                return null == u || I.Ay.isEmojiFiltered({ emoji: u, channel: c, intention: T.EmojiIntention.CHAT })
                    ? null
                    : {
                          type: "customEmoji",
                          emoji: {
                              emojiId: u.id,
                              name: "require_colons" in u && u.require_colons ? `:${u.name}:` : u.name,
                              animated: !0 === u.animated,
                              jumboable: !1,
                          },
                          children: [{ text: "" }],
                      };
            })(e, t, n);
        case "#":
            let O;
            var R = e,
                y = t;
            if (null == y) break;
            O =
                R.length > 3 && '"' === R[1] && '"' === R[R.length - 1]
                    ? (0, i.LG)(R.slice(2, R.length - 1))
                    : R.slice(1);
            let L = d.A.getTextChannelNameDisambiguations(y);
            for (let e of p.default.keys(L))
                if (L[e].name === O) return { type: "channelMention", channelId: e, children: [{ text: "" }] };
            for (let e of h.L3)
                if (e !== d.I) {
                    for (let { channel: t } of d.A.getChannels(y)[e])
                        if ((0, i.m1)(t, A.default, f.A) === O) {
                            if (t.isCategory() && !E.A.can(g.xBc.VIEW_CHANNEL, t)) continue;
                            return { type: "channelMention", channelId: t.id, children: [{ text: "" }] };
                        }
                }
            let b = l.A.getActiveJoinedThreadsForGuild(y);
            for (let e of p.default.keys(b))
                for (let t of p.default.keys(b[e])) {
                    let { channel: n } = b[e][t];
                    if ((0, i.m1)(n, A.default, f.A) === O)
                        return { type: "channelMention", channelId: n.id, children: [{ text: "" }] };
                }
            break;
    }
    return null;
}
function N(e, t, n) {
    let { requireExact: i = !1 } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
    return null != n && (i ? n.username === e : n.username.startsWith(e)) && n.discriminator === (t ?? "0");
}
n.d(
    t,
    {},
    {
        f: function (e, t, n, i) {
            let r = S(e, t, n, i);
            return null == r ? null : (0, m.QR)(r);
        },
        p: S,
    },
);
