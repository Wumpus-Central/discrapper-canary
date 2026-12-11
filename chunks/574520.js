var i = n(435558),
    r = n.n(i),
    a = n(350835),
    s = n(6161),
    l = n(681154),
    o = n(855986),
    d = n(73153),
    c = n(734057),
    u = n(290863),
    _ = n(977997),
    E = n(99753),
    A = n(20805),
    f = n(83971),
    h = n(583846);
let I = new Set([l.ContentInventoryEntryType.LISTENED_SESSION]),
    p = new Map(),
    m = new Set();
function g(e) {
    return `${e.author_id}:${e.id}`;
}
function T() {
    let e = new Set();
    for (let t of E.A.getFeeds().values())
        for (let { content: n } of t.entries)
            (function (e) {
                if (!(0, A.yl)(e) || !(0, h.JM)(e) || e.author_type !== s.ContentInventoryAuthorType.USER) return !1;
                let t = c.A.getChannel(e.channel_id);
                return null != t && !!t.isGuildVocal() && null == _.A.getVoiceStateForChannel(t.id, e.author_id);
            })(n) && e.add(g(n));
    return !r().isEqual(e, m) && ((m = e), !0);
}
function S(e) {
    let t = new Set(),
        n = new Set();
    for (let i of e) {
        let e = (function (e) {
            return (0, h.I5)(e)
                ? null
                : (0, h.JM)(e) && e.author_type === s.ContentInventoryAuthorType.USER
                  ? u.A.getActivities(e.author_id).find((t) =>
                        t.type === a.$.PLAYING && (0, A.P)(e)
                            ? (0, f.fp)(e, t)
                            : !!(t.type === a.$.LISTENING && (0, A.Tq)(e)) && (0, f.qb)(e, t),
                    )
                  : void 0;
        })(i.content);
        if (void 0 !== e) {
            let r = g(i.content);
            (n.add(r), e !== p.get(r) && (t.add(r), p.set(r, e)));
        }
    }
    return { updatedKeys: t, matchedKeys: n };
}
function N() {
    let e = !1,
        t = Array.from(p.keys()),
        n = new Set(),
        i = new Set();
    for (let t of E.A.getFeeds().values()) {
        let { updatedKeys: r, matchedKeys: a } = S(
            n.size > 0 ? t.entries.filter((e) => !n.has(g(e.content))) : t.entries,
        );
        for (let e of r) n.add(e);
        for (let e of a) i.add(e);
        e = e || r.size > 0;
    }
    for (let n of r().difference(t, [...i])) (p.delete(n), (e = !0));
    return e;
}
class C extends o.Ay.Store {
    static displayName = "ContentInventoryActivityStore";
    initialize() {
        (this.waitFor(c.A, E.A, u.A, _.A), this.syncWith([u.A], N), this.syncWith([c.A, _.A], T));
    }
    canRenderContent = (e) => !(0, h.I5)(e) && (!I.has(e.content_type) || null != this.getMatchingActivity(e));
    isAuthorLeftVoice(e) {
        return m.has(g(e));
    }
    getMatchingActivity(e) {
        return (0, h.I5)(e) ? null : p.get(g(e));
    }
}
let O = new C(d.h, {
    CONNECTION_OPEN: function () {
        (p.clear(), (m = new Set()));
    },
    CONTENT_INVENTORY_SET_FEED: function (e) {
        let { feed: t } = e,
            { updatedKeys: n } = S(t.entries),
            i = T();
        return n.size > 0 || i;
    },
});
n.d(t, {}, { $: g, A: O });
