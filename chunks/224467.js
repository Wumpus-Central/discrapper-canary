(n.d(t, {
    v1: () => er,
    gU: () => el,
    Ay: () => eu,
    lq: () => J,
    ok: () => Q,
    WL: () => ec,
    If: () => ed,
    Yd: () => W,
    sC: () => H,
    nD: () => eo,
}),
    n(321073),
    n(667532));
var i,
    r = n(91871),
    a = n.n(r),
    s = n(435558),
    l = n.n(s),
    o = n(536637),
    d = n.n(o);
n(988665);
var c = n(662090),
    u = n(47167),
    _ = n(734057),
    E = n(808728),
    A = n(994500),
    f = n(309010),
    h = n(351906),
    I = n(287809),
    p = n(53799),
    m = n(427262),
    g = n(268988),
    T = n(801146),
    S = n(902008),
    N = n(5990),
    C = n(257120);
let O = /(?:\s*#?((?:"(\\\\|\\"|[^\\"])*")|(?:[^\s]+)))/i,
    R = /(?:\s*([^\s]+))/;
function y(e) {
    let t = [...e].sort((e, t) => t.length - e.length);
    return RegExp(`(?:\\s*(-?(?:${t.map((e) => C.A.escape(e)).join("|")})))`, "i");
}
function L(e, t, n) {
    let i = n.getMatch(1),
        r = i.startsWith("-"),
        a = t[r ? i.slice(1) : i];
    return null != a && "" !== a && (n.setData(e, r ? `-${a}` : a), !0);
}
var b = n(652215),
    D = n(792996);
function v() {
    return new Set(
        d()
            .months()
            .map((e) => e.toLowerCase()),
    );
}
function P() {
    return new Set(
        d()
            .weekdays()
            .map((e) => e.toLowerCase()),
    );
}
function M() {
    let e = new Date().getFullYear();
    return new Set(
        l()
            .range(2015, e + 1)
            .map((e) => e.toString()),
    );
}
function U(e, t) {
    return [e, e.clone().add(1, t)];
}
function w(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
    return U(d()().startOf(e).add(t, e), e);
}
function G(e, t, n) {
    return U(d()(e, t).local(), n);
}
function x() {
    return {
        [D.intl.string(D.t.HYiVEQ)]: () => w("day"),
        [D.intl.string(D.t.cu86KC)]: () => w("day", -1),
        [D.intl.string(D.t["FvBj/6"])]: () => w("week"),
        [D.intl.string(D.t["20uWCw"])]: () => w("month"),
        [D.intl.string(D.t["dXC/hn"])]: () => w("year"),
    };
}
let k = RegExp("(?:\\s*(([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})|([0-9]{4})-([0-9]{1,2})|\\d{4}|([^\\d\\s]+)))", "i"),
    F = RegExp("\\s*(true|false)", "i");
function B(e) {
    return `${e}:`;
}
function V(e) {
    return RegExp(B(e), "i");
}
function H(e) {
    let t,
        n = e.getMatch(1);
    function i(e) {
        return null != e ? e?.id : null;
    }
    return (
        null !=
            (t = b.Ut1.test(n)
                ? n
                : i(
                      n === b.ME
                          ? I.default.getCurrentUser()
                          : null != e.getMatch(4)
                            ? I.default.findByTag(e.getMatch(4))
                            : I.default.findByTag(e.getMatch(2), e.getMatch(3)),
                  )) && (e.setData("userId", t), !0)
    );
}
function j(e, t) {
    let n,
        i,
        r = e.getFullMatch().trim().toLowerCase(),
        a = x()[r];
    return (
        null != a
            ? ([n, i] = a())
            : v().has(r)
              ? ([n, i] = G(r, "MMMM", "month"))
              : P().has(r)
                ? ([n, i] = G(r, "dddd", "day"))
                : M().has(r)
                  ? ([n, i] = G(r, "YYYY", "year"))
                  : ([n, i] = G(r, b.ump, "day")),
        !!(n.isValid() && i.isValid()) &&
            ("before" === t ? ((i = n), (n = null)) : "after" === t && ((n = i), (i = null)),
            e.setData("start", n),
            e.setData("end", i),
            !0)
    );
}
function W(e, t) {
    var n, i, r;
    let a = e.getMatch(1);
    if (b.Ut1.test(a)) return (e.setData("channelIds", [a]), !0);
    if (
        (a.startsWith('"') && a.endsWith('"') && (a = a.substring(1, a.length - 1).replaceAll(/\\(.)/g, (e, t) => t)),
        (0, S._)(t))
    ) {
        let r, s, o;
        return (
            (n = a),
            (i = t.guildId),
            (r = E.A.getChannels(i)[E.I].concat(E.A.getChannels(i).VOCAL)),
            (s = E.A.getTextChannelNameDisambiguations(i)),
            (o = l()
                .chain(r)
                .map((e) => {
                    let { channel: t } = e;
                    return t;
                })
                .concat(null != i ? _.A.getAllThreadsForGuild(i) : [])
                .filter((e) => n === (s[e.id]?.name ?? (0, u.m1)(e, I.default, A.A)))
                .value()),
            o?.length > 0 &&
                (e.setData(
                    "channelIds",
                    o.map((e) => e.id),
                ),
                !0)
        );
    }
    if (t.type === b.I4_.DMS && !h.A.hidePersonalInformation) {
        let t;
        return (
            (r = a),
            (t = Object.values(_.A.getMutablePrivateChannels()).filter((e) => {
                if (e.isGroupDM() && r === (0, u.m1)(e, I.default, A.A)) return !0;
                if (e.isDM()) {
                    let t = e.getRecipientId(),
                        n = I.default.getUser(t);
                    return null != n && r === m.Ay.getUserTag(n);
                }
                return !1;
            })),
            t?.length > 0 &&
                (e.setData(
                    "channelIds",
                    t.map((e) => e.id),
                ),
                !0)
        );
    }
    return !1;
}
function Y() {
    return {
        [D.intl.string(D.t.ZNR2fi)]: "link",
        [D.intl.string(D.t["20uQR3"])]: "embed",
        [D.intl.string(D.t.L4lxyE)]: "poll",
        [D.intl.string(D.t.nrpA5E)]: "snapshot",
        [D.intl.string(D.t["AV/v6i"])]: "file",
        [D.intl.string(D.t.XM9XGP)]: "video",
        [D.intl.string(D.t.TNLcpx)]: "image",
        [D.intl.string(D.t.F8Wf0e)]: "sound",
        [D.intl.string(D.t.PJgX2h)]: "sticker",
    };
}
function K() {
    return {
        [D.intl.string(D.t.tPZo4p)]: "user",
        [D.intl.string(D.t.JL7sRS)]: "bot",
        [D.intl.string(D.t.WjkIKU)]: "webhook",
    };
}
function $(e, t) {
    let n = e.startsWith("-"),
        i = n ? e.slice(1) : e,
        r =
            Object.entries(t).find((e) => {
                let [, t] = e;
                return t === i;
            })?.[0] ?? i;
    return n ? `-${r}` : r;
}
function z(e) {
    return L("has", Y(), e);
}
function X(e) {
    return L("author_type", K(), e);
}
function q(e) {
    let t = e.getMatch(1);
    return "true" === t ? (e.setData("pinned", !0), !0) : "false" === t && (e.setData("pinned", !1), !0);
}
function Q(e) {
    return $(e, Y());
}
function J(e) {
    return $(e, K());
}
function Z(e, t, n) {
    return ee(e, t, [...Array.from(v()), ...Array.from(P()), ...Array.from(M()), ...Object.keys(x())]).map((e) => ({
        ...e,
        group: n,
        key: `${n}-${e.text}`,
    }));
}
function ee(e, t, n) {
    let i = e.toLocaleLowerCase();
    return l()(n)
        .filter((e) => a()(i, e.toLocaleLowerCase()))
        .take(t)
        .map((e) => ({ text: e }))
        .value();
}
function et(e) {
    let { query: t, searchContext: n, maxResults: i = 10, tokens: r } = e,
        a = { query: (t = t.trim().split("#")[0]), limit: i, request: !1, boosters: (0, p.X3)(c.rD.USER) },
        s = [];
    switch (n.type) {
        case b.I4_.GUILD:
        case b.I4_.GUILD_CHANNEL:
        case b.I4_.THREAD:
            if (0 === t.length) {
                let e = [],
                    t = new Set();
                function l(n) {
                    null == n ||
                        n.isNonUserBot() ||
                        t.has(n.id) ||
                        A.A.isBlockedOrIgnored(n.id) ||
                        (e.push({ user: n, text: m.Ay.getUserTag(n) }), t.add(n.id));
                }
                let r = f.Ay.getCurrentlySelectedChannelId(n.guildId);
                return (
                    p.Ay.getRecentlyTalked(r, i).forEach((e) => {
                        let { record: t } = e;
                        return l(t);
                    }),
                    g.A.getRecentMessageAuthorIds(n.guildId).forEach((e) => l(I.default.getUser(e))),
                    e.slice(0, i)
                );
            }
            s = p.Ay.queryGuildUsers({ ...a, guildId: n.guildId });
            break;
        case b.I4_.CHANNEL:
            s = p.Ay.queryChannelUsers({ ...a, channelId: n.channelId });
            break;
        case b.I4_.DMS:
            let o = (function (e) {
                if (null == e) return [];
                let t = new Set(),
                    n = [];
                function i(e) {
                    null == e || t.has(e.id) || (r.push(e), t.add(e.id));
                }
                e.forEach((e) => {
                    let t = e.getData("channelIds");
                    null != t && t.forEach((e) => n.push(e));
                });
                let r = [];
                return (
                    n.forEach((e) => {
                        let t = _.A.getChannel(e);
                        if (null != t)
                            if (t.isDM()) {
                                let e = t.getRecipientId();
                                i(I.default.getUser(e));
                            } else
                                t.isGroupDM() &&
                                    t.recipients.forEach((e) => {
                                        i(I.default.getUser(e));
                                    });
                    }),
                    r
                );
            })(r ?? []);
            if (null != o && o.length > 0) {
                let e = I.default.getCurrentUser();
                (null != e && o.push(e), (s = p.Ay.queryUsers({ ...a, users: o })));
            } else s = p.Ay.queryAllUsers({ ...a });
            break;
        default:
            return [];
    }
    let d = I.default.getCurrentUser(),
        u = t.toLowerCase().replace(/^@/, ""),
        E = null != d && t.length > 0 && (D.intl.string(D.t.Qf3ptv).startsWith(u) || b.ME.substr(1).startsWith(u)),
        h = s
            .filter((e) => {
                let { record: t } = e;
                return !A.A.isBlockedOrIgnored(t.id) && (!E || t.id !== d?.id);
            })
            .map((e) => {
                let { record: t } = e;
                return { text: m.Ay.getUserTag(t), user: t };
            });
    return (E && h.unshift({ text: b.ME, user: d }), h);
}
function en(e) {
    let { query: t, searchContext: n, maxResults: i } = e;
    return ((t = t.trim()).startsWith('"') && t.endsWith('"')
        ? (t = t.substring(1, t.length - 1).replaceAll(/\\(.)/g, (e, t) => t))
        : t.startsWith('"') && (t = t.substring(1).replaceAll(/\\(.)/g, (e, t) => t)),
    "#" === t[0] && (t = t.substring(1)),
    (0, S._)(n))
        ? (function (e, t, n) {
              let i = p.Ay.queryChannels({
                  query: e,
                  type: E.I,
                  guildId: t,
                  limit: 1 / 0,
                  allowEmptyQueries: !0,
                  allowSnowflake: !0,
                  includeAllThreads: !0,
                  boosters: (0, p.X3)(c.rD.TEXT_CHANNEL),
              })
                  .concat(
                      p.Ay.queryChannels({
                          query: e,
                          type: "VOCAL",
                          guildId: t,
                          limit: 1 / 0,
                          allowEmptyQueries: !0,
                          allowSnowflake: !0,
                          boosters: (0, p.X3)(c.rD.VOICE_CHANNEL),
                      }),
                  )
                  .map((e) => {
                      let { record: t } = e;
                      return t;
                  });
              if (0 === e.length) {
                  let e = f.Ay.getChannelId(t),
                      n = i.find((t) => t.id === e);
                  null != n && (i.splice(i.indexOf(n), 1), i.unshift(n));
              }
              let r = E.A.getTextChannelNameDisambiguations(t);
              return l()(i)
                  .take(n)
                  .map((e) => ({ text: `${r[e.id]?.name ?? (0, u.m1)(e, I.default, A.A)}`, channel: e, key: e.id }))
                  .value();
          })(t, n.guildId, i)
        : n.type !== b.I4_.DMS || h.A.hidePersonalInformation
          ? []
          : (function (e, t, n) {
                let i = p.Ay.queryGroupDMs({ query: e, limit: t, fuzzy: !0, boosters: (0, p.X3)(c.rD.GROUP_DM) }),
                    r = p.Ay.queryDMChannels({ query: e, limit: t, boosters: (0, p.X3)(c.rD.USER) }),
                    a = l()(i.concat(r))
                        .sort(c.vH)
                        .map((e) => {
                            let { record: t, comparator: n } = e;
                            return { text: n, channel: t, key: t?.id };
                        })
                        .filter((e) => null != e.text && null != e.channel && null != e.key)
                        .value();
                if (0 === e.length && n) {
                    let e = f.Ay.getChannelId(),
                        t = _.A.getChannel(e);
                    if (null != t && t.isPrivate()) {
                        let n = a.findIndex((t) => {
                            let { channel: n } = t;
                            return n.id === e;
                        });
                        if (-1 !== n) {
                            let e = a[n];
                            (a.splice(n, 1), a.unshift(e));
                        } else if (t.isGroupDM()) {
                            let e = (0, u.m1)(t, I.default, A.A);
                            a.unshift({ text: e, channel: t, key: t.id });
                        } else if (t.isDM()) {
                            let e = t.getRecipientId(),
                                n = I.default.getUser(e);
                            if (null != n) {
                                let e = m.Ay.getUserTag(n);
                                a.unshift({ text: e, channel: t, key: t.id });
                            }
                        }
                    }
                }
                return a.slice(0, t);
            })(t, i, !0);
}
let ei = /^(?:\s*(\d{17,20}|@me|([^@#:]+)#([0-9]{4})|([a-z0-9_.]{2,32})))/i;
var er = (((i = {}).FILTER = "FILTER"), (i.ANSWER = "ANSWER"), i);
function ea(e) {
    let t = [D.intl.string(D.t.tPZo4p), D.intl.string(D.t.JL7sRS), D.intl.string(D.t.WjkIKU)],
        n = [
            D.intl.string(D.t.TNLcpx),
            D.intl.string(D.t.XM9XGP),
            D.intl.string(D.t.ZNR2fi),
            D.intl.string(D.t["AV/v6i"]),
            D.intl.string(D.t["20uQR3"]),
            D.intl.string(D.t.F8Wf0e),
            D.intl.string(D.t.L4lxyE),
            D.intl.string(D.t.PJgX2h),
            D.intl.string(D.t.nrpA5E),
        ];
    return {
        [b.LWr.FILTER_FROM]: {
            regex: V(D.intl.string(D.t["1TUdFo"])),
            componentType: "FILTER",
            key: B(D.intl.string(D.t["1TUdFo"])),
            plainText: D.intl.string(D.t["1TUdFo"]),
            validator: () => (0, N.Q6)(),
            getAutocompletions: et,
        },
        [b.LWr.ANSWER_USERNAME_FROM]: {
            follows: [b.LWr.FILTER_FROM],
            regex: ei,
            validator: H,
            mutable: !0,
            componentType: "ANSWER",
            queryKey: "author_id",
        },
        [b.LWr.FILTER_MENTIONS]: {
            regex: V(D.intl.string(D.t["i96lO+"])),
            componentType: "FILTER",
            key: B(D.intl.string(D.t["i96lO+"])),
            plainText: D.intl.string(D.t["i96lO+"]),
            validator: () => (0, N.tH)(),
            getAutocompletions: et,
        },
        [b.LWr.ANSWER_USERNAME_MENTIONS]: {
            follows: [b.LWr.FILTER_MENTIONS],
            regex: ei,
            validator: H,
            mutable: !0,
            componentType: "ANSWER",
            queryKey: "mentions",
        },
        [b.LWr.FILTER_HAS]: {
            regex: V(D.intl.string(D.t.CqCvir)),
            componentType: "FILTER",
            key: B(D.intl.string(D.t.CqCvir)),
            plainText: D.intl.string(D.t.CqCvir),
            getAutocompletions(e) {
                let { query: t, maxResults: i } = e;
                return ee(t, i, n);
            },
        },
        [b.LWr.ANSWER_HAS]: {
            regex: y(n),
            follows: [b.LWr.FILTER_HAS],
            validator: z,
            componentType: "ANSWER",
            queryKey: "has",
        },
        [b.LWr.FILTER_LINK_FROM]: {
            regex: V(D.intl.string(D.t.RpRAZD)),
            key: B(D.intl.string(D.t.RpRAZD)),
            plainText: D.intl.string(D.t.RpRAZD),
            componentType: "FILTER",
        },
        [b.LWr.ANSWER_LINK_FROM]: {
            regex: R,
            follows: [b.LWr.FILTER_LINK_FROM],
            mutable: !0,
            componentType: "ANSWER",
            queryKey: "link_hostname",
        },
        [b.LWr.FILTER_FILE_TYPE]: {
            regex: V(D.intl.string(D.t.TMNjFm)),
            key: B(D.intl.string(D.t.TMNjFm)),
            plainText: D.intl.string(D.t.TMNjFm),
            componentType: "FILTER",
        },
        [b.LWr.ANSWER_FILE_TYPE]: {
            regex: R,
            follows: [b.LWr.FILTER_FILE_TYPE],
            mutable: !0,
            componentType: "ANSWER",
            queryKey: "attachment_extension",
        },
        [b.LWr.FILTER_FILE_NAME]: {
            regex: V(D.intl.string(D.t["5xtLRC"])),
            key: B(D.intl.string(D.t["5xtLRC"])),
            plainText: D.intl.string(D.t["5xtLRC"]),
            componentType: "FILTER",
        },
        [b.LWr.ANSWER_FILE_NAME]: {
            regex: R,
            follows: [b.LWr.FILTER_FILE_NAME],
            mutable: !0,
            componentType: "ANSWER",
            queryKey: "attachment_filename",
        },
        [b.LWr.FILTER_BEFORE]: {
            regex: V(D.intl.string(D.t["qZ+7BA"])),
            componentType: "FILTER",
            key: B(D.intl.string(D.t["qZ+7BA"])),
            plainText: D.intl.string(D.t["qZ+7BA"]),
            getAutocompletions(e) {
                let { query: t, maxResults: n } = e;
                return Z(t, n, b.LWr.FILTER_BEFORE);
            },
        },
        [b.LWr.FILTER_ON]: {
            regex: V(`(${D.intl.string(D.t.tIxkOo)}|${D.intl.string(D.t.h2NzSd)})`),
            componentType: "FILTER",
            key: B(D.intl.string(D.t.h2NzSd)),
            plainText: D.intl.string(D.t.h2NzSd),
            getAutocompletions(e) {
                let { query: t, maxResults: n } = e;
                return Z(t, n, b.LWr.FILTER_ON);
            },
        },
        [b.LWr.FILTER_AFTER]: {
            regex: V(D.intl.string(D.t.KSDx7M)),
            componentType: "FILTER",
            key: B(D.intl.string(D.t.KSDx7M)),
            plainText: D.intl.string(D.t.KSDx7M),
            getAutocompletions(e) {
                let { query: t, maxResults: n } = e;
                return Z(t, n, b.LWr.FILTER_AFTER);
            },
        },
        [b.LWr.ANSWER_BEFORE]: {
            regex: k,
            follows: [b.LWr.FILTER_BEFORE],
            componentType: "ANSWER",
            mutable: !0,
            validator: (e) => j(e, "before"),
        },
        [b.LWr.ANSWER_ON]: {
            regex: k,
            follows: [b.LWr.FILTER_ON],
            componentType: "ANSWER",
            mutable: !0,
            validator: (e) => j(e, "on"),
        },
        [b.LWr.ANSWER_AFTER]: {
            regex: k,
            follows: [b.LWr.FILTER_AFTER],
            componentType: "ANSWER",
            mutable: !0,
            validator: (e) => j(e, "after"),
        },
        [b.LWr.FILTER_IN]: {
            regex: V(D.intl.string(D.t.WNpFHa)),
            componentType: "FILTER",
            key: B(D.intl.string(D.t.WNpFHa)),
            plainText: D.intl.string(D.t.WNpFHa),
            validator: () => {
                let t = e ?? T.A.getSelectedSearchContext();
                return null != t && (0, N.HM)(t);
            },
            getAutocompletions: en,
        },
        [b.LWr.ANSWER_IN]: {
            regex: O,
            mutable: !0,
            follows: [b.LWr.FILTER_IN],
            componentType: "ANSWER",
            validator: (t) => {
                let n = e ?? T.A.getSelectedSearchContext();
                return null != n && W(t, n);
            },
            queryKey: "channel_id",
        },
        [b.LWr.FILTER_PINNED]: {
            regex: V(D.intl.string(D.t["0B74eY"])),
            componentType: "FILTER",
            key: B(D.intl.string(D.t["0B74eY"])),
            plainText: D.intl.string(D.t["0B74eY"]),
            getAutocompletions: () => [{ text: "true" }, { text: "false" }],
        },
        [b.LWr.ANSWER_PINNED]: {
            regex: F,
            componentType: "ANSWER",
            follows: [b.LWr.FILTER_PINNED],
            queryKey: "pinned",
            validator: q,
        },
        [b.LWr.FILTER_AUTHOR_TYPE]: {
            regex: V(D.intl.string(D.t.us8IQi)),
            componentType: "FILTER",
            key: B(D.intl.string(D.t.us8IQi)),
            plainText: D.intl.string(D.t.us8IQi),
            getAutocompletions(e) {
                let { query: n, maxResults: i } = e;
                return ee(n, i, t);
            },
        },
        [b.LWr.ANSWER_AUTHOR_TYPE]: {
            regex: y(t),
            follows: [b.LWr.FILTER_AUTHOR_TYPE],
            validator: X,
            componentType: "ANSWER",
            queryKey: "author_type",
        },
    };
}
let es = {};
function el() {
    return ea({ type: b.I4_.DMS });
}
function eo() {
    Object.assign(es, ea());
}
function ed(e) {
    return b.l90.test(e);
}
function ec(e) {
    if (0 === e.length) return !1;
    let t = e.toLowerCase().replace(/^@/, "");
    return D.intl.string(D.t.Qf3ptv).startsWith(t) || b.ME.substring(1).startsWith(t);
}
(b.LWr.FILTER_HAS,
    b.LWr.ANSWER_HAS,
    b.LWr.FILTER_AUTHOR_TYPE,
    b.LWr.ANSWER_AUTHOR_TYPE,
    b.LWr.FILTER_PINNED,
    b.LWr.ANSWER_PINNED);
let eu = es;
