let i;
(n.d(t, { L3: () => eN, zy: () => em, Ay: () => eB, X3: () => eS, XA: () => eg }), n(321073), n(667532));
var r = n(91871),
    a = n.n(r),
    s = n(435558),
    l = n.n(s),
    o = n(896170),
    d = n(329308),
    u = n(989133),
    c = n(47167),
    _ = n(734057),
    E = n(652215);
function f(e) {
    if (null == e.parent_id)
        if (e.type === E.rbe.GUILD_CATEGORY) return (e.position + 1) * 1e3;
        else return e.position;
    {
        let t = ((_.A.getChannel(e.parent_id)?.position ?? 0) + 1) * 1e3;
        return e.isGuildVocal() ? t + e.position + 500 : t + e.position;
    }
}
function A(e, t) {
    if (e.score !== t.score) return t.score - e.score;
    let n = f(e.record),
        i = f(t.record);
    if (n !== i) return n - i;
    let r = e.sortable ?? e.comparator?.toLocaleLowerCase() ?? "",
        a = e.sortable ?? t.comparator?.toLocaleLowerCase() ?? "";
    return r < a ? -1 : +(r > a);
}
var h = n(499466),
    I = n(646418),
    p = n(313537),
    m = n(626584),
    g = n(121681),
    T = n(202776),
    S = n(473529),
    N = n(69945),
    C = n(796774),
    O = n(209932),
    R = n(147472),
    y = n(361670),
    L = n(931959),
    b = n(898578),
    D = n(832628),
    v = n(863005),
    P = n(152007),
    M = n(253932),
    U = n(594061),
    w = n(95701),
    G = n(34457),
    x = n(619019),
    k = n(205761),
    F = n(808728),
    B = n(696451),
    V = n(317525),
    H = n(71393),
    j = n(596344),
    W = n(576705),
    Y = n(290863),
    K = n(994500),
    $ = n(309010),
    z = n(967198),
    X = n(287809),
    q = n(67480),
    Q = n(583613),
    J = n(403362),
    Z = n(537975),
    ee = n(695184),
    et = n(488926),
    en = n(257120),
    ei = n(661191),
    er = n(240248),
    ea = n(427262),
    es = n(926140),
    el = n(746080),
    eo = n(146587),
    ed = n(215380);
let eu = new m.A("AutocompleteUtils");
function ec() {
    return !0;
}
let e_ = /(\t|\s)/,
    eE = [],
    ef = (i = n(966382).A).MENTION_EVERYONE,
    eA = i.MENTION_HERE,
    eh = i.MENTION_GAME,
    eI = i.MENTION_TIMESTAMP,
    ep = i.LAUNCHABLE_APPLICATIONS;
function em() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
        t = arguments.length > 1 ? arguments[1] : void 0;
    return 1e3 * e * (t ?? 1);
}
function eg(e, t, n) {
    let i = e.toLocaleLowerCase();
    return i === t ? 10 : i.startsWith(t) ? 7 : Math.max(1, 7 - n);
}
let eT = new (class {
    lastFrecencyVersion = null;
    lastRelationshipVersion = null;
    lastPrivateChannelsVersion = null;
    cache = new Map();
    get(e) {
        this.isStale() && this.cache.clear();
        let t = this.cache.get(e);
        if (null != t) return t;
        let n = this.build(e);
        return (this.cache.set(e, n), n);
    }
    isStale() {
        let e = k.A.getVersion(),
            t = K.A.getVersion(),
            n = _.A.getPrivateChannelsVersion();
        return (
            (this.lastFrecencyVersion !== e ||
                this.lastRelationshipVersion !== t ||
                this.lastPrivateChannelsVersion !== n) &&
            ((this.lastFrecencyVersion = e),
            (this.lastRelationshipVersion = t),
            (this.lastPrivateChannelsVersion = n),
            !0)
        );
    }
    build(e) {
        let t = k.A.getFrequentlyWithoutFetchingLatest(),
            n = t.reduce((e, t) => {
                let { id: n } = t,
                    i = k.A.getScoreWithoutFetchingLatest(n);
                return i > e ? i : e;
            }, 0),
            i = [];
        switch (e) {
            case es.rD.GUILD:
                i = t.filter((e) => (0, Z.fh)(e));
                break;
            case es.rD.USER:
                i = t.filter((e) => e instanceof w.YB && e.type === E.rbe.DM);
                break;
            case es.rD.GROUP_DM:
                i = t.filter((e) => e instanceof w.YB && e.isMultiUserDM());
                break;
            case es.rD.TEXT_CHANNEL:
                i = t.filter((e) => e instanceof w.YB && (0, w.tr)(e.type));
                break;
            case es.rD.VOICE_CHANNEL:
                i = t.filter((e) => e instanceof w.YB && e.isGuildVocal());
        }
        let r = {};
        for (let t of i) {
            let i = k.A.getScoreWithoutFetchingLatest(t.id);
            if (e === es.rD.USER && t instanceof w.cq)
                switch (t.type) {
                    case E.rbe.DM:
                        r[t.getRecipientId()] = 1 + i / n;
                        break;
                    case E.rbe.GROUP_DM: {
                        let e = t.recipients.length;
                        for (let a of t.recipients) r[a] = 1 + (i / n) * (1 / e);
                    }
                }
            else r[t.id] = 1 + i / n;
        }
        for (let e of K.A.getFriendIDs()) r[e] = (r[e] ?? 1) + 0.2;
        for (let e of _.A.getDMUserIds()) r[e] = (r[e] ?? 1) + 0.1;
        return r;
    }
})();
function eS(e) {
    return eT.get(e);
}
let eN = [F.I, "VOCAL", E.rbe.GUILD_CATEGORY];
function eC(e, t) {
    let { exactQuery: n, containQuery: i, queryLower: r } = t,
        s = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
    try {
        if (n.test(e)) {
            if (e.toLocaleLowerCase() === r) return 10;
            return 7;
        }
        if (i.test(e)) return 5;
        if (r.split(/(?:,| )+/).every((t) => RegExp(en.A.escape(t), "i").test(e))) return 3;
        if (s && a()(r, e)) return 1;
    } catch (e) {
        eu.error(e);
    }
    return 0;
}
function eO(e) {
    return e?.joinedAt != null && !e.isPending;
}
function eR(e) {
    if (null == e) return [null, null];
    let t = (0, er.sS)(e),
        n = (0, er.S8)(t);
    return [t, n];
}
function ey(e) {
    let t = (0, er.sS)(e);
    return [t, /^[ -~]*$/.test(t) ? t : (0, er.S8)(t)];
}
let eL = new WeakMap();
function eb(e, t) {
    let n = eL.get(e);
    if (n?.name === t) return n.variants;
    let i = ey(t);
    return (eL.set(e, { name: t, variants: i }), i);
}
function eD(e) {
    let { query: t, members: n, limit: i, filter: r, allowSnowflake: s, boosters: l } = e,
        o = X.default.getUsers(),
        d = z.A.getGuildId(),
        c = t.toLocaleLowerCase(),
        _ = (0, er.S8)(c),
        E = [],
        f = [],
        A = n.length,
        h = 0,
        I = 0;
    for (; h < A;) {
        let e,
            i,
            u = n[h];
        u instanceof x.A
            ? ((i = u), (e = B.Ay.getNick(d, i.id)?.toLocaleLowerCase()))
            : ((e = u.nick?.toLocaleLowerCase()), (i = o[u.userId]));
        let A = ea.Ay.getGlobalName(i)?.toLocaleLowerCase();
        if (null != i && (null == r || r(i))) {
            let n = i.username.toLocaleLowerCase(),
                r = (0, er.sS)(n),
                o = (0, er.S8)(r),
                [d, u] = eR(e),
                [h, p] = eR(A);
            (s && t === i.id) ||
            n.substring(0, c.length) === c ||
            r.substring(0, c.length) === c ||
            e?.substring(0, c.length) === c ||
            d?.substring(0, c.length) === c ||
            A?.substring(0, c.length) === c ||
            h?.substring(0, c.length) === c
                ? E.push({
                      type: es.rD.USER,
                      record: i,
                      score: em(10, l?.[i.id]),
                      comparator: A ?? e ?? n,
                      sortable: h ?? d ?? r,
                  })
                : o.substring(0, _.length) === _ || u?.substring(0, _.length) === _ || p?.substring(0, _.length) === _
                  ? E.push({
                        type: es.rD.USER,
                        record: i,
                        score: em(1, l?.[i.id]),
                        comparator: A ?? e ?? n,
                        sortable: h ?? d ?? r,
                    })
                  : I < 50 &&
                    (a()(c, r) ||
                        a()(_, o) ||
                        (null != d && a()(c, d)) ||
                        (null != u && a()(_, u)) ||
                        (null != h && a()(c, h)) ||
                        (null != p && a()(_, p))) &&
                    (f.push({
                        type: es.rD.USER,
                        record: i,
                        score: em(1, l?.[i.id]),
                        comparator: A ?? e ?? n,
                        sortable: h ?? d ?? r,
                    }),
                    (I += 1));
        }
        h += 1;
    }
    return (
        E.sort(u.A),
        E.length < i && (f.sort(u.A), (E = E.concat(f.slice(0, Math.max(0, i - E.length))))),
        E.length > i && (E.length = i),
        E
    );
}
function ev(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = e.toLocaleLowerCase(),
        i = en.A.escape(n),
        r = t ? i.replace(" ", "( |-)") : i;
    return { queryLower: n, exactQuery: RegExp(`^${r}`, "i"), containQuery: RegExp(r, "i"), isFullMatch: t };
}
function eP(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return { ...ev(e, t), normalizedQuery: ev((0, er.S8)(e.toLocaleLowerCase()), t) };
}
function eM(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = e
            .split(" ")
            .filter((e) => "" !== e || t)
            .map((e) => eP(e));
    return (e.includes(" ") && n.unshift(eP(e, !0)), n);
}
let eU = [10, 7, 5, 3, 1];
function ew(e, t, n, i) {
    let [r] = i,
        a = eC(e, t, n);
    return 10 === a || r === e ? a : Math.max(a, eC(r, t, n));
}
function eG(e, t, n) {
    let [i, r] = n;
    if (r === i || null == e.normalizedQuery) return 0;
    let a = eU.indexOf(eC(r, e.normalizedQuery, t));
    return -1 === a ? 0 : eU[Math.min(a + 1, eU.length - 1)];
}
function ex(e, t, n, i) {
    let r = 0,
        a = null,
        s = !1;
    for (let l of t) {
        let t = ew(e, l, n, i);
        if (t > 0) (!s || t > r) && ((r = t), (a = l), (s = !0));
        else if (!s) {
            let e = eG(l, n, i);
            e > r && ((r = e), (a = l));
        }
    }
    return (null != a && (a.isFullMatch ? (t.length = 0) : t.splice(t.indexOf(a), 1)), r);
}
function ek(e, t) {
    let n = _.A.getChannel(e);
    return null == e || null == n
        ? []
        : l()(j.A.getMessages(e).toArray())
              .reverse()
              .uniqBy((e) => e.author.id)
              .map((e) => X.default.getUser(e.author.id))
              .filter((e) => {
                  if (null == e || e.isNonUserBot()) return !1;
                  let t = n.getGuildId();
                  return null == t || eO(B.Ay.getMember(t, e.id));
              })
              .map((e) => {
                  let t = n.getGuildId(),
                      i = null != t ? B.Ay.getMember(t, e.id) : null;
                  return { type: es.rD.USER, record: e, score: 0, comparator: i?.nick ?? ea.Ay.getName(e) };
              })
              .take(t)
              .value();
}
let eF = (0, Q.L_)((e, t, n) => {
        let i = new Map(),
            r = new Map(),
            a = [];
        return (
            l()(_.A.getMutablePrivateChannels())
                .values()
                .value()
                .forEach((e) => {
                    if (e.isDM()) {
                        let t = e.getRecipientId(),
                            n = X.default.getUser(t);
                        null == t ||
                            null == n ||
                            i.has(t) ||
                            (i.set(t, e), a.push({ userId: t, nick: K.A.getNickname(t) }), r.set(t, n));
                    }
                }),
            { channelsByRecipientId: i, recipientsById: r, recipients: a }
        );
    }),
    eB = {
        queryFriends(e) {
            let { query: t, limit: n = 10, _fuzzy: i = !0, filter: r } = e;
            return eD({
                query: t,
                members: K.A.getFriendIDs()
                    .map((e) => X.default.getUser(e))
                    .filter(J.Vq),
                limit: n,
                filter: r,
            });
        },
        queryDMUsers(e) {
            let { query: t, limit: n = 10, filter: i } = e;
            return eD({
                query: t,
                members: _.A.getDMUserIds()
                    .map((e) => X.default.getUser(e))
                    .filter(J.Vq),
                limit: n,
                filter: i,
            });
        },
        queryChannelUsers(e) {
            let t,
                {
                    channelId: n,
                    query: i,
                    limit: r = 10,
                    request: a = !0,
                    checkRecentlyTalkedOnEmptyQuery: s = !0,
                    allowSnowflake: l = !1,
                } = e,
                o = _.A.getChannel(n);
            if (null == o) return [];
            let d = (o.isThread() ? _.A.getChannel(o.parent_id) : null) ?? o;
            if (null == d) return [];
            if (d.isPrivate()) {
                t = d.recipients.map((e) => ({ userId: e, nick: K.A.getNickname(e) ?? null }));
                let e = X.default.getCurrentUser();
                null != e && t.push({ userId: e.id, nick: null });
            } else {
                if (0 === i.length && s) {
                    let e = ek(o.id, r);
                    if (e.length > 0) return e;
                }
                ((t = B.Ay.getMembers(d.guild_id).filter(eO)), a && ee.A.requestMembers(d.guild_id, i, r));
            }
            return eD({
                query: i,
                members: t,
                limit: r,
                filter: (e) => d.isPrivate() || et.$3({ permission: E.xBc.VIEW_CHANNEL, user: e, context: d }),
                allowSnowflake: l,
            });
        },
        queryGuildUsers(e) {
            let {
                guildId: t,
                query: n,
                limit: i = 10,
                request: r = !0,
                checkRecentlyTalkedOnEmptyQuery: a = !0,
                filter: s,
                allowSnowflake: l,
            } = e;
            if (null == H.A.getGuild(t)) return [];
            if (0 === n.length && a) {
                let e = ek($.Ay.getChannelId(t), i);
                if (e.length > 0) return e;
            }
            let o = B.Ay.getMembers(t).filter(eO);
            return (
                r && n.length > 0 && ee.A.requestMembers(t, n, i),
                eD({ query: n, members: o, limit: i, filter: s, allowSnowflake: l })
            );
        },
        queryUsers(e) {
            let { query: t, filter: n, boosters: i, limit: r = 10, users: a, allowSnowflake: s } = e;
            return eD({ query: t, members: a, limit: r, filter: n, allowSnowflake: s, boosters: i });
        },
        queryAllUsers(e) {
            let { query: t, filter: n, boosters: i, limit: r = 10, request: a = !0 } = e;
            return (
                a && t.length > 0 && ee.A.requestMembers(null, t, r),
                this.queryUsers({
                    query: t,
                    limit: r,
                    request: a,
                    filter: n,
                    boosters: i,
                    users: l()(X.default.getUsers()).values().value(),
                })
            );
        },
        queryChannels(e) {
            var t, n, i;
            let r,
                {
                    query: a,
                    guildId: s,
                    limit: o = 10,
                    fuzzy: d = !0,
                    filter: f = ec,
                    type: A = F.I,
                    allowEmptyQueries: h = !1,
                    requireVocalConnectAccess: I = !0,
                    boosters: p = {},
                    allowSnowflake: m,
                    includeAllThreads: g,
                } = e,
                T = eM(a, h),
                S = A === F.I || ("VOCAL" !== A && !!(0, w.fT)(A));
            r =
                null != s
                    ? l()(F.A.getChannels(s)[A])
                          .map((e) => e.channel)
                          .concat(S ? (g ? _.A.getAllThreadsForGuild(s) : v.A.computeAllActiveJoinedThreads(s)) : [])
                          .value()
                    : l()(_.A.loadAllGuildAndPrivateChannelsFromDisk())
                          .values()
                          .concat(S ? v.A.computeAllActiveJoinedThreads() : [])
                          .value();
            let N = {},
                C = l().memoize(ey),
                O = [],
                R = k.A.getMaxScore();
            for (let e of r) {
                if (
                    ((t = e.type),
                    (n = null != s),
                    !(
                        A === t ||
                        ((n || (0, w.zy)(t)) &&
                            (A === F.I ? (0, w.tr)(t) || (0, w.ay)(t) : "VOCAL" === A && (0, w.ay)(t)))
                    ) ||
                        ((0, w.zy)(e.type) && !W.A.can(I ? e.accessPermissions : E.xBc.VIEW_CHANNEL, e)) ||
                        !f(e))
                )
                    continue;
                let r = [...T],
                    l = (0, c.m1)(e, X.default, K.A).toLocaleLowerCase(),
                    o = m && a === e.id,
                    u = o ? 10 : ex(l, r, d, eb(e, l));
                if (0 !== u) {
                    if (r.length > 0) {
                        for (let t of [
                            (function (e, t) {
                                if (null == e.guild_id) return;
                                let n = t[e.guild_id];
                                return (
                                    null == n &&
                                        (n = t[e.guild_id] = H.A.getGuild(e.guild_id)?.name.toLocaleLowerCase()),
                                    n
                                );
                            })(e, N),
                            (function (e, t) {
                                if (null == e.parent_id) return;
                                let n = t[e.parent_id];
                                return (
                                    null == n &&
                                        (n = t[e.parent_id] = _.A.getChannel(e.parent_id)?.name.toLocaleLowerCase()),
                                    n
                                );
                            })(e, N),
                        ]) {
                            if (null == t || "" === t) continue;
                            let e = ex(t, r, !1, C(t));
                            0 !== e && (u += 0.5 * e);
                        }
                        u = Math.min(6, u);
                    }
                    0 !== u &&
                        !(r.length > 1) &&
                        (1 !== r.length || r[0].isFullMatch || o) &&
                        ((i = e.type),
                        A === F.I && (0, w.ay)(i) && (u = Math.max(u - 1, 0.5)),
                        e.isThread() && (e.isActiveThread() || (u -= 3), P.A.hasJoined(e.id) || (u -= 5)),
                        (u = Math.min(
                            u + 3 * Math.min(k.A.getScoreWithoutFetchingLatest(e.id) ?? 0 / R, 1),
                            u >= 7 ? 10 : 7,
                        )),
                        O.push({
                            type: (0, w.ay)(e.type) ? es.rD.VOICE_CHANNEL : es.rD.TEXT_CHANNEL,
                            record: e,
                            score: em(u, p[e.id]),
                            comparator: (0, c.m1)(e, X.default, K.A),
                            sortable: l,
                        }));
                }
            }
            return (O.sort(u.A), null != o && O.length > o && (O.length = o), O);
        },
        queryGuilds(e) {
            let { query: t, limit: n = 10, fuzzy: i = !0, allowSnowflake: r, filter: a = ec, boosters: s = {} } = e,
                l = eP(t),
                o = [];
            for (let e of H.A.getGuildsArray()) {
                if (!a(e)) continue;
                let n = e.name.toLocaleLowerCase(),
                    d = r && t === e.id ? 10 : ex(n, [l], i, eb(e, n));
                d > 0 &&
                    o.push({ type: es.rD.GUILD, record: e, score: em(d, s[e.id]), comparator: e.name, sortable: n });
            }
            return (o.sort(u.A), o.length > n && (o.length = n), o);
        },
        queryDMChannels(e) {
            let { query: t, limit: n = 10, boosters: i = {} } = e,
                {
                    channelsByRecipientId: r,
                    recipientsById: a,
                    recipients: s,
                } = eF(_.A.getPrivateChannelsVersion(), K.A.getVersion(), X.default.getUserStoreVersion()),
                l = eD({ query: t, members: s, limit: s.length, boosters: i }),
                o = [];
            return (
                l.forEach((e) => {
                    let t = r.get(e.record.id);
                    null != t &&
                        o.push({
                            type: es.rD.DM,
                            record: t,
                            score: e.score,
                            comparator: ea.Ay.getUserTag(a.get(e.record.id)),
                            sortable: e.sortable,
                        });
                }),
                o.sort(u.A),
                o.length > n && (o.length = n),
                o
            );
        },
        queryGroupDMs(e) {
            let { query: t, limit: n = 10, fuzzy: i = !0, filter: r = ec, boosters: a = {} } = e,
                s = (0, er.sS)((0, er.S8)(t.toLocaleLowerCase()));
            function o(e) {
                return (0, er.sS)((0, er.S8)(e.toLocaleLowerCase()));
            }
            let d = (function (e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (e) => e;
                    return e
                        .split(/[\s,]+/)
                        .filter((e) => "" !== e)
                        .map((e) => {
                            let i = n(e),
                                r = t && e.length >= 6 ? n(e.slice(0, -1)) : i;
                            return { text: i, prefix: r, wholeWord: e.length < 3 };
                        });
                })(t, i, o),
                E = {
                    exactQuery: RegExp(`^${en.A.escape(s)}`, "i"),
                    containQuery: RegExp(en.A.escape(s), "i"),
                    queryLower: s,
                },
                f = l().memoize((e) => {
                    let t = X.default.getUser(e),
                        n = [t?.username, ea.Ay.getGlobalName(t), K.A.getNickname(e)].filter(J.Vq).map(o),
                        r = 0;
                    if (null != t) for (let e of n) r = Math.max(r, Math.min(5, eC(e, E, i)));
                    return { score: r, names: d.length > 1 ? [...n, ...B.Ay.getNicknames(e).map(o)] : n };
                }),
                A = l()(_.A.getMutablePrivateChannels()).values().value(),
                h = [];
            for (let e of A) {
                if (!e.isMultiUserDM() || !r(e)) continue;
                let t = (0, c.m1)(e, X.default, K.A).toLocaleLowerCase(),
                    n = (0, er.sS)((0, er.S8)(t)),
                    s = eC(n, E, i),
                    l = [];
                for (let t of e.recipients) {
                    let e = f(t);
                    (e.score > s && (s = e.score), l.push(e.names));
                }
                (d.length > 1 &&
                    (function (e, t) {
                        if (e.length > t.length) return !1;
                        let n = e.map((e) =>
                                t.flatMap((t, n) =>
                                    t.some((t) =>
                                        (function (e, t) {
                                            let { text: n, prefix: i, wholeWord: r } = e;
                                            return t
                                                .split(/\s+/)
                                                .some((e) => (r ? e === n : e.length >= n.length && e.startsWith(i)));
                                        })(e, t),
                                    )
                                        ? [n]
                                        : [],
                                ),
                            ),
                            i = new Map();
                        return e.every((e, t) =>
                            (function e(t, r) {
                                for (let a of n[t]) {
                                    if (r.has(a)) continue;
                                    r.add(a);
                                    let n = i.get(a);
                                    if (null == n || e(n, r)) return (i.set(a, t), !0);
                                }
                                return !1;
                            })(t, new Set()),
                        );
                    })(d, l) &&
                    (s = Math.max(s, 8)),
                    s > 0 &&
                        h.push({
                            type: es.rD.GROUP_DM,
                            record: e,
                            score: em(s, a[e.id]),
                            comparator: (0, c.m1)(e, X.default, K.A),
                            sortable: n,
                        }));
            }
            return (h.sort(u.A), h.length > n && (h.length = n), h);
        },
        queryApplications(e) {
            let { query: t, limit: n = 10, fuzzy: i = !0, filter: r = ec } = e,
                a = eP(t),
                s = ep(),
                l = [];
            for (let { application: e } of s) {
                if (!r(e)) continue;
                let t = e.name.toLocaleLowerCase(),
                    n = ex(t, [a], i, eb(e, t));
                n > 0 && l.push({ type: es.rD.APPLICATION, record: e, score: n, comparator: e.name, sortable: t });
            }
            return (l.sort(u.A), l.length > n && (l.length = n), l);
        },
        queryInAppNavigations(e) {
            let { query: t, limit: n = 10, fuzzy: i = !0 } = e,
                r = t.toLocaleLowerCase(),
                a = {
                    exactQuery: RegExp(`^${en.A.escape(r)}`, "i"),
                    containQuery: RegExp(en.A.escape(r), "i"),
                    queryLower: r,
                },
                s = {
                    [d.t1.SHOP]: [eo.intl.string(eo.t.pWG4ze)],
                    [d.t1.SHOP_ORBS_TAB]: [
                        eo.intl.string(eo.t.ElYQFS),
                        eo.intl.string(eo.t.pWG4ze),
                        eo.intl.string(eo.t.fG3RIg),
                    ],
                    [d.t1.QUEST_ORBS]: [
                        eo.intl.string(eo.t.ElYQFS),
                        eo.intl.string(eo.t["v/R2aC"]),
                        eo.intl.string(eo.t.qQR4tn),
                    ],
                    [d.t1.NITRO_HOME]: [eo.intl.string(eo.t.Ipxkog)],
                    [d.t1.QUEST_HOME]: [eo.intl.string(eo.t.JALI2K)],
                    [d.t1.APPS_HOME]: [eo.intl.string(eo.t.PHjkRE), eo.intl.string(eo.t.AKcFUj)],
                    [d.t1.SETTINGS]: [eo.intl.string(eo.t["3D5yo/"])],
                },
                l = (0, h.zN)("QuickSwitcher");
            l && (s[d.t1.CONJURE_HOME] = [eo.intl.string(ed.default.uk6jhJ), eo.intl.string(ed.default.r1LjAe)]);
            let o = [];
            for (let e in s) {
                let t = d.t1[e],
                    n = s[t];
                if (null == n) continue;
                let r = 0,
                    l = null;
                for (let e of n) {
                    let t = e.toLocaleLowerCase(),
                        n = eC(t, a, i);
                    n > r && ((r = n), (l = t));
                }
                r > 0 &&
                    null != l &&
                    o.push({
                        type: es.rD.IN_APP_NAVIGATION,
                        record: d.SV.fromType(t),
                        score: em(r),
                        comparator: l,
                        sortable: l,
                    });
            }
            if (l) {
                let e = [
                        eo.intl.string(ed.default.uk6jhJ).toLocaleLowerCase(),
                        eo.intl.string(ed.default.r1LjAe).toLocaleLowerCase(),
                        eo.intl.string(ed.default["+HIVFh"]).toLocaleLowerCase(),
                    ],
                    n = eo.intl.string(ed.default.KxFFKT).toLocaleLowerCase(),
                    a = r.length >= 3 && e.some((e) => e.startsWith(r)),
                    s = (0, I.n8)(),
                    l = s.reduce((e, t) => {
                        let n = null != t.updated_at ? Date.parse(t.updated_at) : 0;
                        return Number.isFinite(n) && n > e ? n : e;
                    }, 0);
                for (let r of s) {
                    let s = r.name.toLocaleLowerCase(),
                        d = (0, p.fL)(r),
                        u = (null != d ? H.A.getGuild(d)?.name : n)?.toLocaleLowerCase(),
                        c = 0;
                    if (t === r.id) c = 10;
                    else {
                        let n = eM(t),
                            o = ey(s),
                            d = ex(s, n, i, o);
                        if (d > 0) {
                            let t = !1,
                                r = !0;
                            for (let a of n) {
                                if (a.isFullMatch) continue;
                                let n = e.some((e) => eC(e, a, i) > 0),
                                    l = null != u && eC(u, a, i) > 0,
                                    d = ew(s, a, i, o) > 0 || eG(a, i, o) > 0;
                                if (n) t = !0;
                                else if (!l && !d) {
                                    r = !1;
                                    break;
                                }
                            }
                            r && (c = d + 0.5 * !!t);
                        } else if (a) {
                            let e = null != r.updated_at ? Date.parse(r.updated_at) : 0;
                            c = 1 + (l > 0 && Number.isFinite(e) && e > 0 ? (e / l) * 0.5 : 0);
                        }
                    }
                    c > 0 && o.push((0, I.p1)(r, em(c)));
                }
            }
            return (o.sort(u.A), o.length > n && (o.length = n), o);
        },
        querySKUs(e) {
            let { query: t, limit: n = 10, fuzzy: i = !0, filter: r = ec } = e,
                a = t.toLocaleLowerCase(),
                s = {
                    exactQuery: RegExp(`^${en.A.escape(a)}`, "i"),
                    containQuery: RegExp(en.A.escape(a), "i"),
                    queryLower: a,
                },
                o = l()(q.A.getSKUs()).values().value(),
                d = [];
            for (let e of o)
                if (e.type === E.Puh.DURABLE_PRIMARY && r(e)) {
                    let t = e.name.toLocaleLowerCase(),
                        n = eC(t, s, i);
                    n > 0 && d.push({ type: es.rD.SKU, record: e, score: n, comparator: e.name, sortable: t });
                }
            return (d.sort(u.A), d.length > n && (d.length = n), d);
        },
        getRecentlyTalked: ek,
        queryMentionResults(e) {
            let {
                    query: t,
                    channel: n,
                    canMentionEveryone: i = !1,
                    canMentionHere: r = !0,
                    canMentionUsers: s = !0,
                    canMentionRoles: d = !0,
                    canMentionOtherGlobals: u = !0,
                    includeAllGuildUsers: c = !1,
                    includeNonMentionableRoles: _ = !1,
                    checkRecentlyTalkedOnEmptyQuery: E = !0,
                    limit: f = 10,
                    request: A,
                    allowSnowflake: h = !1,
                } = e,
                I = s
                    ? (c && null != n.guild_id
                          ? this.queryGuildUsers({
                                guildId: n.guild_id,
                                query: t,
                                limit: f,
                                checkRecentlyTalkedOnEmptyQuery: E,
                                request: A,
                                allowSnowflake: h,
                            })
                          : this.queryChannelUsers({
                                channelId: n.id,
                                query: t,
                                limit: f,
                                checkRecentlyTalkedOnEmptyQuery: E,
                                allowSnowflake: h,
                            })
                      ).map((e) => {
                          let { record: t, score: i, comparator: r } = e;
                          return {
                              user: t,
                              score: i,
                              comparator: r,
                              nick: B.Ay.getNick(n.guild_id, t.id),
                              status: Y.A.getStatus(t.id),
                          };
                      })
                    : [],
                p = I.length,
                m = t.toLowerCase(),
                g = (0, er.S8)(t.toLocaleLowerCase()),
                T = [];
            if (p < f && d) {
                let e = n.getGuildId(),
                    r = H.A.getGuild(e);
                if (null != r) {
                    let n = l()(V.A.getSortedRoles(r.id))
                            .filter((t) => {
                                let { mentionable: n, name: r, id: s } = t,
                                    [l, o] = eb(t, r.toLocaleLowerCase());
                                return (
                                    (n || i || _) &&
                                    (a()(m, r.toLowerCase()) ||
                                        a()(m, l) ||
                                        (o !== l && a()(g, o)) ||
                                        (h && m === s)) &&
                                    s !== ei.default.castGuildIdAsEveryoneGuildRoleId(e)
                                );
                            })
                            .value(),
                        s = (0, o.Ht)(n, t, { keys: ["name"] }),
                        d = (0, o.Ht)(n, g, { keys: [(e) => eb(e, e.name.toLocaleLowerCase())[1]] });
                    ((T = l()
                        .uniq([...s, ...d])
                        .slice(0, f - p)),
                        (p += T.length));
                }
            }
            let S = [];
            function N(e) {
                !u ||
                    null == e ||
                    ((((p < f || 0 === m.length) && a()(m, e.test)) || m === e.test) &&
                        (p >= f && (T.length > 0 ? T.pop() : I.length > 0 && I.pop()), S.push(e), (p += 1)));
            }
            return (
                !n.isPrivate() &&
                    i &&
                    d &&
                    (p < f && a()(m, ef().test) && (S.push(ef()), (p += 1)),
                    r && p < f && a()(m, eA().test) && (S.push(eA()), (p += 1))),
                M.BQ.getSetting() && N(eh?.()),
                N(eI?.()),
                { users: I, globals: S, roles: T }
            );
        },
        queryGuildMentionResults(e) {
            let {
                    query: t,
                    guildId: n,
                    canMentionEveryone: i = !1,
                    canMentionUsers: r = !0,
                    canMentionRoles: s = !0,
                    canMentionNonMentionableRoles: o = !1,
                } = e,
                d = r
                    ? this.queryGuildUsers({ guildId: n, query: t }).map((e) => ({
                          ...e,
                          status: Y.A.getStatus(e.record.id),
                      }))
                    : [],
                u = d.length,
                c = t.toLowerCase(),
                _ = [];
            if (u < 10 && s) {
                let e = H.A.getGuild(n);
                null != e &&
                    (l()(V.A.getSortedRoles(e.id))
                        .filter((e) => (e.mentionable || i || o) && a()(c, e.name.toLowerCase()) && !(0, G.Oy)(e))
                        .take(10 - u)
                        .forEach((e) => {
                            _.push(e);
                        }),
                    (u += _.length));
            }
            let E = [];
            return (
                i &&
                    s &&
                    (u < 10 && a()(c, ef().test) && (E.push(ef()), (u += 1)),
                    u < 10 && a()(c, eA().test) && E.push(eA())),
                { users: d, globals: E, roles: _ }
            );
        },
        queryChoice(e) {
            let { query: t, choices: n, limit: i = 10, fuzzy: r = !0 } = e,
                a = t.toLocaleLowerCase(),
                s = RegExp(`^${en.A.escape(a)}`, "i"),
                o = RegExp(en.A.escape(a), "i"),
                d = l()(n)
                    .map((e, t) => {
                        let n = eC(
                            e.displayName.toLocaleLowerCase(),
                            { exactQuery: s, containQuery: o, queryLower: a },
                            r,
                        );
                        return n > 0 ? { choice: e, score: n, originalIndex: t } : null;
                    })
                    .filter(J.Vq)
                    .sortBy((e) => -1 * e.score);
            return (null !== i && (d = d.take(i)), d.value());
        },
        queryStaticRouteChannels(e) {
            let { query: t, guild: n } = e,
                i = t.toLocaleLowerCase(),
                r = {
                    exactQuery: RegExp(`^${en.A.escape(i)}`, "i"),
                    containQuery: RegExp(en.A.escape(i), "i"),
                    queryLower: i,
                },
                a = (0, S.K)(n.id) && !n.features.has(E.GuildFeatures.HUB),
                s = n.features.has(E.GuildFeatures.COMMUNITY),
                l = (0, T.u)(n) && n.features.has(E.GuildFeatures.COMMUNITY),
                o = [
                    { id: el.T4.SERVER_GUIDE, name: eo.intl.string(eo.t.VbpLyU) },
                    { id: el.T4.CHANNEL_BROWSER, name: eo.intl.string(eo.t.et6wav) },
                    { id: el.T4.CUSTOMIZE_COMMUNITY, name: eo.intl.string(eo.t.h9mGOP) },
                ],
                d = [];
            for (let e of o)
                (e.id !== el.T4.SERVER_GUIDE || a) &&
                    (e.id !== el.T4.CHANNEL_BROWSER || s) &&
                    (e.id !== el.T4.CUSTOMIZE_COMMUNITY || l) &&
                    eC(e.name.toLocaleLowerCase(), r, !1) > 0 &&
                    d.push(new w.jb({ id: e.id, name: e.name, type: E.rbe.UNKNOWN, guild_id: n.id }));
            return d;
        },
        queryChannelResults(e) {
            let { query: t, channel: n, type: i = F.I, channelTypes: r } = e;
            return {
                channels: this.queryChannels({
                    query: t,
                    guildId: n.getGuildId(),
                    limit: void 0,
                    fuzzy: void 0,
                    filter: (e) => null == r || r.includes(e.type),
                    type: i,
                    allowEmptyQueries: !0,
                }).map((e) => e.record),
            };
        },
        queryApplicationCommandChannelResults(e) {
            let { query: t, channel: n, channelTypes: i, limit: r = 10, allowSnowflake: a } = e;
            if (null == n.guild_id) {
                let e = [];
                return ((null == i || i.includes(n.type)) && e.push(n), { channels: e });
            }
            let s = [];
            for (let e of eN)
                s = s.concat(
                    this.queryChannels({
                        query: t,
                        guildId: n.guild_id,
                        limit: r,
                        fuzzy: !0,
                        filter: (e) => null == i || i.includes(e.type),
                        type: e,
                        allowEmptyQueries: !0,
                        requireVocalConnectAccess: !1,
                        allowSnowflake: a,
                    }),
                );
            return (
                (s = s
                    .filter((e) => {
                        let { record: t } = e;
                        return "null" !== t.id;
                    })
                    .sort(A)),
                null != r && s.length > r && (s = s.slice(0, r)),
                { channels: s.map((e) => e.record) }
            );
        },
        queryChoiceResults(e) {
            let { query: t, choices: n } = e;
            return { choices: this.queryChoice({ query: t, choices: n, limit: null }).map((e) => e.choice) };
        },
        queryEmojiResults(e) {
            let { query: t, channel: n, intention: i, maxCount: r = 10, matchComparator: a } = e;
            return (
                U.bW.loadIfNecessary(),
                {
                    emojis: g.Ay.searchWithoutFetchingLatest({
                        channel: n,
                        query: t,
                        count: r,
                        intention: i,
                        matchComparator: a,
                    }),
                }
            );
        },
        queryStickers(e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                [n, i] = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [null, ec],
                r = X.default.getCurrentUser(),
                a = new Set(),
                s = [];
            for (let l of (U.bW.loadIfNecessary(), e)) {
                if ("" === l) continue;
                let e = l.toLocaleLowerCase(),
                    o = (0, er.sS)(e),
                    d = RegExp(`^${en.A.escape(o)}`, "i"),
                    u = RegExp(`${en.A.escape(o)}`, "i");
                b.A.getStickerMetadataArrays().forEach((l) => {
                    l.forEach((l, o) => {
                        let c = 0,
                            _ = null,
                            E = b.A.getStickerById(o);
                        if (null == E || !i(E, (0, y.W$)(E, r, n))) return;
                        for (let n of l) {
                            let { type: i, value: r } = n,
                                a = (function (e) {
                                    switch (e) {
                                        case D.cG.STICKER_NAME:
                                            return 11;
                                        case D.cG.CORRELATED_EMOJI:
                                            return 6;
                                        case D.cG.TAG:
                                            return 1;
                                        case D.cG.GUILD_NAME:
                                        case D.cG.PACK_NAME:
                                            return 8;
                                        default:
                                            return 1;
                                    }
                                })(i),
                                s = 0;
                            (t
                                ? r === e
                                    ? (s = 10 * a)
                                    : d.test(r)
                                      ? (s = 7 * a)
                                      : (i === D.cG.GUILD_NAME || i === D.cG.PACK_NAME || i === D.cG.STICKER_NAME) &&
                                        u.test(r) &&
                                        (s = 5 * a)
                                : r === e && ((s = 10 * a), (_ = r)),
                                s > c && ((c = s), (_ = r)));
                        }
                        let f = L.A.stickerFrecencyWithoutFetchingLatest.getScore(o);
                        (null != f && (c *= f / 100),
                            c > 0 &&
                                null != _ &&
                                !a.has(E.id) &&
                                (a.add(E.id), s.push({ sticker: E, comparator: _, score: c })));
                    });
                });
            }
            return (
                0 ===
                    (s = l()(s)
                        .sortBy((e) => -1 * e.score)
                        .value()).length && (s = eE),
                s
            );
        },
        querySoundmoji(e, t) {
            let n = X.default.getCurrentUser();
            (O.A.isFetching() || O.A.hasFetchedAllSounds() || (0, C.E7)(), U.bW.loadIfNecessary());
            let i = Array.from(O.A.getSounds().values()).reduce(
                (e, n) => (
                    n.forEach((n) => {
                        (0, N.A)(n, t?.guild_id, t?.id) && e.push(n);
                    }),
                    e
                ),
                [],
            );
            return (0, R.lG)(e, i, n, t);
        },
        matchSentinel: (e, t, n) => !e_.test(t) && e === n,
        hasSameRoleAsUsername(e, t) {
            if (!t.hasUniqueUsername()) return !1;
            let n = H.A.getGuild(e.getGuildId());
            for (let { name: e } of null != n ? V.A.getSortedRoles(n.id) : [])
                if (t.username.startsWith(e.toLowerCase())) return !0;
            return !1;
        },
        queryMemberList: eD,
    };
