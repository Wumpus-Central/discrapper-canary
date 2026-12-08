var l = n(435558),
    i = n.n(l),
    a = n(350835),
    r = n(6161),
    s = n(681154),
    o = n(855986),
    u = n(73153),
    c = n(734057),
    d = n(290863),
    m = n(977997),
    A = n(99753),
    p = n(20805),
    h = n(83971),
    f = n(583846);
let g = new Set([s.ContentInventoryEntryType.LISTENED_SESSION]),
    x = new Map(),
    I = new Set();
function v(e) {
    return `${e.author_id}:${e.id}`;
}
function T() {
    let e = new Set();
    for (let t of A.A.getFeeds().values())
        for (let { content: n } of t.entries)
            (function (e) {
                if (!(0, p.yl)(e) || !(0, f.JM)(e) || e.author_type !== r.ContentInventoryAuthorType.USER) return !1;
                let t = c.A.getChannel(e.channel_id);
                return null != t && !!t.isGuildVocal() && null == m.A.getVoiceStateForChannel(t.id, e.author_id);
            })(n) && e.add(v(n));
    return !i().isEqual(e, I) && ((I = e), !0);
}
function S(e) {
    let t = new Set(),
        n = new Set();
    for (let l of e) {
        let e = (function (e) {
            return (0, f.I5)(e)
                ? null
                : (0, f.JM)(e) && e.author_type === r.ContentInventoryAuthorType.USER
                  ? d.A.getActivities(e.author_id).find((t) =>
                        t.type === a.$.PLAYING && (0, p.P)(e)
                            ? (0, h.fp)(e, t)
                            : !!(t.type === a.$.LISTENING && (0, p.Tq)(e)) && (0, h.qb)(e, t),
                    )
                  : void 0;
        })(l.content);
        if (void 0 !== e) {
            let i = v(l.content);
            (n.add(i), e !== x.get(i) && (t.add(i), x.set(i, e)));
        }
    }
    return { updatedKeys: t, matchedKeys: n };
}
function y() {
    let e = !1,
        t = Array.from(x.keys()),
        n = new Set(),
        l = new Set();
    for (let t of A.A.getFeeds().values()) {
        let { updatedKeys: i, matchedKeys: a } = S(
            n.size > 0 ? t.entries.filter((e) => !n.has(v(e.content))) : t.entries,
        );
        for (let e of i) n.add(e);
        for (let e of a) l.add(e);
        e = e || i.size > 0;
    }
    for (let n of i().difference(t, [...l])) (x.delete(n), (e = !0));
    return e;
}
class N extends o.Ay.Store {
    static displayName = "ContentInventoryActivityStore";
    initialize() {
        (this.waitFor(c.A, A.A, d.A, m.A), this.syncWith([d.A], y), this.syncWith([c.A, m.A], T));
    }
    canRenderContent = (e) => !(0, f.I5)(e) && (!g.has(e.content_type) || null != this.getMatchingActivity(e));
    isAuthorLeftVoice(e) {
        return I.has(v(e));
    }
    getMatchingActivity(e) {
        return (0, f.I5)(e) ? null : x.get(v(e));
    }
}
let E = new N(u.h, {
    CONNECTION_OPEN: function () {
        (x.clear(), (I = new Set()));
    },
    CONTENT_INVENTORY_SET_FEED: function (e) {
        let { feed: t } = e,
            { updatedKeys: n } = S(t.entries),
            l = T();
        return n.size > 0 || l;
    },
});
n.d(t, {}, { $: v, A: E });
