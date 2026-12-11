(n(134528), n(947204));
var i = n(855986),
    r = n(73153),
    a = n(283047),
    s = n(340344),
    l = n(976860),
    o = n(46653),
    d = n(650048),
    c = n(309010),
    u = n(967198),
    _ = n(287809),
    E = n(20517),
    A = n(858760),
    f = n(652215),
    h = n(746080);
function I() {
    return _.default.getCurrentUser()?.isStaff() === !0 ? 25 : 9;
}
let p = [],
    m = null,
    g = null,
    T = 1,
    S = null,
    N = null,
    C = !1,
    O = !1,
    R = !1,
    y = [],
    L = new Set(),
    b = null,
    D = new Map(),
    v = [],
    P = new a.A({ computeBonus: () => 100, lookupKey: (e) => e, afterCompute: () => {}, numFrequentlyItems: 10 });
function M() {
    let e = new Set(P.frequently);
    for (let t of Object.keys(P.usageHistory)) e.has(t) || delete P.usageHistory[t];
}
function U(e) {
    var t;
    return "route" === e.kind && e.routePath === f.BVt.FRIENDS
        ? (L.add(e.id), !1)
        : (L.delete(e.id),
          !("channel" !== e.kind || (0, h.jq)(e.channelId)) &&
              ((t = e.channelId), P.track(t), M(), (y = y.filter((e) => e.channelId !== t)), !0));
}
function w(e) {
    return (t) => {
        let n = !1 !== e(t),
            i = p.find((e) => e.id === m),
            r = null != i && L.has(i.id) && U(i);
        return n || r;
    };
}
function G(e) {
    if ((L.delete(e.id), "channel" !== e.kind)) return;
    let { channelId: t, guildId: n } = e;
    y = [{ channelId: t, guildId: n, closedAt: Date.now() }, ...y.filter((e) => e.channelId !== t)].slice(0, 10);
}
function x(e) {
    null != g && (e.has(g.tabId) || e.has(g.openerId)) && (g = null);
}
function k() {
    (null != m && g?.tabId === m && L.has(m)) || (g = null);
}
function F(e) {
    p = p.map((t) => {
        if (t.id !== m) return t;
        let n = [...t.entries.slice(0, t.index + 1), e].slice(-50);
        return V(t, e, n, n.length - 1);
    });
}
function B(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : m,
        n = null != t ? (p.find((e) => e.id === t) ?? p.find((e) => e.id === m)) : void 0,
        i = null != n ? n.entries.slice(Math.max(0, n.index - 10), n.index + 1).map((e) => ({ ...e })) : [],
        r = i.at(-1),
        a = null != r && (0, E.Pp)(r, e) ? i : [...i, e].slice(-11);
    return { id: String(T++), ...e, pinned: !1, entries: a, index: a.length - 1 };
}
function V(e, t, n, i) {
    return { id: e.id, pinned: !0 === e.pinned, ...t, entries: n, index: i };
}
function H(e) {
    p = X(p.map((t) => (t.id === e ? { ...t, pinned: !1 } : t)));
}
function j(e) {
    let t = B(e);
    ((p = [t]), (m = t.id));
}
function W() {
    let e = (0, E.rv)(window.location);
    if (null != e) return e;
    let t = c.Ay.getCurrentlySelectedChannelId();
    return null == t || (0, h.jq)(t) ? null : { kind: "channel", channelId: t, guildId: u.A.getGuildId() ?? null };
}
function Y(e) {
    return `tab:${e}:`;
}
function K(e) {
    let t = [...e].map(Y);
    for (let e of D.keys()) t.some((t) => e.startsWith(t)) && D.delete(e);
}
function $(e, t) {
    let n = p.findIndex((t) => t.id === e);
    return -1 === n ? [] : p.filter((e, i) => !e.pinned && i !== n && ("all" === t || i > n));
}
function z(e) {
    return "route" === e.kind
        ? { kind: "route", routePath: e.routePath, routeLabel: e.routeLabel }
        : { kind: "channel", channelId: e.channelId, guildId: e.guildId };
}
function X(e) {
    return [...e.filter((e) => e.pinned), ...e.filter((e) => !e.pinned)];
}
function q(e) {
    if (!R || ((S = null), (N = null), null == e)) return !1;
    if (0 === p.length) return j(e);
    let t = p.find((e) => e.id === m);
    if (null == t || (0, E.Pp)(t, e)) return !1;
    let n = Q(t, e);
    if (null != n) return Z(n);
    if ((k(), t.pinned)) {
        let t = p.find((t) => (0, E.Pp)(t, e));
        if (null != t) {
            ((N = t.id), (m = t.id));
            return;
        }
        if (p.length >= I() && null != m) {
            ((S = m), H(m), F(e));
            return;
        }
        let n = B(e);
        ((p = [...p, n]), null != m && (g = { tabId: n.id, openerId: m, survivesSwitchToOpener: !0 }), (m = n.id));
        return;
    }
    F(e);
}
function Q(e, t) {
    if ("POP" !== (0, l.JK)().action || (0, E.Pp)(e, t)) return null;
    for (let n of [-1, 1]) {
        let i = e.entries[e.index + n];
        if (null != i && (0, E.Pp)(i, t)) return n;
    }
    return null;
}
function Z(e) {
    let t = p.find((e) => e.id === m);
    if (!R || null == t) return !1;
    let n = t.index + e,
        i = t.entries[n];
    if (null == i) return !1;
    (k(), (p = p.map((e) => (e.id === m ? V(e, i, e.entries, n) : e))));
}
function J() {
    let e;
    if (!O) {
        O = !0;
        let e = et();
        return (
            (function () {
                if (performance.getEntriesByType("navigation")[0]?.type === "reload" && p.some((e) => e.id === m))
                    return !1 !== q(W());
                if (window.location.pathname === f.BVt.APP && p.length > 1 && p.some((e) => e.id === m)) return !1;
                let e = W() ?? (0, E.rv)({ pathname: d.A.defaultRoute });
                if (null == e) return !1;
                let t = p.at(-1);
                if (null == t || (t.pinned && p.length < I())) {
                    let t = B(e, null);
                    return ((p = [...p, t]), (m = t.id), !0);
                }
                return ((m = t.id), t.pinned && H(t.id), (0, E.Pp)(t, e) || F(e), !0);
            })() || e
        );
    }
    return 0 === p.length ? null != (e = W()) && (j(e), !0) : et();
}
function ee(e) {
    let t = (0, A.Z6)(e);
    return t !== R && ((R = t) && C && J(), !0);
}
function et() {
    let e = p.length - I();
    if (e <= 0) return !1;
    let t = new Set(
        p
            .filter((e) => e.id !== m)
            .slice(-e)
            .map((e) => e.id),
    );
    return ((p = p.filter((e) => !t.has(e.id))), x(t), !0);
}
function en(e) {
    let { channel: t } = e;
    if (!R) return !1;
    let n = (e) => "channel" === e.kind && e.channelId === t.id && e.id !== m;
    if (!p.some(n)) return !1;
    let i = new Set(p.filter(n).map((e) => e.id));
    (x(i), K(i), (p = p.filter((e) => !n(e))));
}
let ei = {},
    er = null;
function ea() {
    let e = {};
    for (let [t, { totalUses: n, recentUses: i }] of Object.entries(P.usageHistory))
        e[t] = { totalUses: n, recentUses: i };
    return { tabs: p, activeTabId: m, openedChannels: e };
}
function es(e) {
    (null != er && (ei = { ...ei, [er]: ea() }), (er = e));
    let t = null != e ? ei[e] : null;
    ((p = X(
        (t?.tabs ?? []).map((e) =>
            (function (e) {
                if (!Array.isArray(e.entries) || e.entries.length <= 50) return e;
                let t = Math.min(Math.max(e.index, 0), e.entries.length - 1),
                    n = Math.min(t, e.entries.length - 50);
                return { ...e, entries: e.entries.slice(n, n + 50), index: t - n };
            })(V(e, z(e), e.entries, e.index)),
        ),
    )),
        (m = t?.activeTabId ?? null),
        (T =
            p.reduce((e, t) => {
                let n = Number(t.id);
                return Number.isFinite(n) && n > e ? n : e;
            }, 0) + 1),
        null == m || p.some((e) => e.id === m) || (m = p[0]?.id ?? null),
        (g = null),
        (L = new Set()),
        (y = []),
        D.clear(),
        P.overwriteHistory(
            (function (e) {
                let t = {};
                if (null == e || "object" != typeof e) return t;
                for (let [n, i] of Object.entries(e)) {
                    let e = Array.isArray(i?.recentUses)
                        ? i.recentUses.filter((e) => "number" == typeof e && e > 0)
                        : [];
                    "number" == typeof i?.totalUses &&
                        0 !== e.length &&
                        (t[n] = { totalUses: i.totalUses, recentUses: e, frecency: -1, score: 0 });
                }
                return t;
            })(t?.openedChannels),
        ),
        M(),
        (O = !1));
}
function el(e) {
    if (!(e in ei)) return !1;
    let { [e]: t, ...n } = ei;
    return ((ei = n), !0);
}
class eo extends i.Ay.PersistedStore {
    static displayName = "ChannelTabsStore";
    static persistKey = "ChannelTabsStore";
    static migrations = [
        (e) => ({ tabs: [], activeTabId: null, enabled: e?.enabled ?? !1 }),
        (e) => {
            let t = o.default.getId();
            return null == e || null == t ? {} : { [t]: e };
        },
    ];
    initialize(e) {
        (this.waitFor(s.A, o.default, d.A, c.Ay, u.A, _.default),
            this.syncWith([s.A], () => ee("ChannelTabsStore.syncWith")),
            (ei = e ?? {}),
            (er = null),
            es(o.default.getId()),
            ee("ChannelTabsStore.initialize"));
    }
    getState() {
        return null == er ? ei : { ...ei, [er]: ea() };
    }
    getTabs() {
        return p;
    }
    getActiveTabId() {
        return m;
    }
    getActiveTab() {
        return p.find((e) => e.id === m) ?? null;
    }
    getTabUnpinnedAtLimit() {
        return p.find((e) => e.id === S) ?? null;
    }
    getTabRefocusedFromPinned() {
        return p.find((e) => e.id === N) ?? null;
    }
    getOtherTabsToClose(e, t) {
        return $(e, t);
    }
    getCloseOtherTabsCount(e) {
        return $(e, "all").length;
    }
    getCloseTabsToRightCount(e) {
        return $(e, "right").length;
    }
    getRecentlyClosed() {
        return y;
    }
    getFrequentlyOpenedChannelIds() {
        let e = P.frequently;
        return (e !== b && ((b = e), (v = e.filter((e) => (P.usageHistory[e]?.totalUses ?? 0) >= 2))), v);
    }
    getAppStartRoute() {
        let e = R && p.length > 1 ? this.getActiveTab() : null;
        return null == e
            ? null
            : "route" === e.kind
              ? { path: e.routePath, isPage: !0 }
              : { path: f.BVt.CHANNEL(e.guildId ?? f.ME, e.channelId), isPage: !1 };
    }
    getMaxTabs() {
        return I();
    }
    isAtMaxTabs() {
        return p.length >= I();
    }
    canGoBackInActiveTab() {
        let e = this.getActiveTab();
        return null != e && e.index > 0;
    }
    canGoForwardInActiveTab() {
        let e = this.getActiveTab();
        return null != e && e.index < e.entries.length - 1;
    }
    getScrollPositionKey(e, t) {
        let n = R ? this.getActiveTab() : null,
            i = null != n ? `${Y(n.id)}${n.index}:${e}` : `page:${e}`;
        return `${i}:${t}`;
    }
    getSavedScrollPosition(e) {
        return D.get(e);
    }
}
let ed = new eo(r.h, {
    CHANNEL_TABS_OPEN: function (e) {
        if (!R || p.length >= I()) return !1;
        let t = B(z(e.location), void 0 === e.sourceTabId ? m : e.sourceTabId);
        ((p = [...p, t]),
            null == m
                ? (m = t.id)
                : !0 !== e.background && ((g = { tabId: t.id, openerId: m, survivesSwitchToOpener: !1 }), (m = t.id)),
            U(t));
    },
    CHANNEL_TABS_CLOSE: function (e) {
        var t;
        let n,
            i,
            r,
            { tabId: a } = e;
        if (!R) return !1;
        let s = p.findIndex((e) => e.id === a);
        if (-1 === s || 1 === p.length) return !1;
        let l = p[s];
        (l.id === m &&
            (m = ((n = p[(t = s)].id),
            (i = g?.tabId === n ? g.openerId : g?.openerId === n ? g.tabId : null),
            (r = [...p.slice(t + 1), ...p.slice(0, t).reverse()]).find((e) => e.id === i) ?? r[0]).id),
            (p = p.filter((e) => e.id !== a)),
            x(new Set([a])),
            K(new Set([a])),
            G(l));
    },
    CHANNEL_TABS_CLOSE_OTHERS: function (e) {
        let { tabId: t, mode: n } = e;
        if (!R) return !1;
        let i = $(t, n);
        if (0 === i.length) return !1;
        let r = new Set(i.map((e) => e.id));
        (null != m && r.has(m) && (m = t), (p = p.filter((e) => !r.has(e.id))), x(r), K(r), i.reverse().forEach(G));
    },
    CHANNEL_TABS_SET_ACTIVE: function (e) {
        let { tabId: t } = e;
        if (!R || m === t || null == p.find((e) => e.id === t)) return !1;
        if (null != g) {
            let e = m === g.tabId;
            ((e ? t === g.openerId : m === g.openerId && t === g.tabId) && (!e || g.survivesSwitchToOpener)) ||
                (g = null);
        }
        m = t;
    },
    CHANNEL_TABS_MOVE: function (e) {
        let { tabId: t, toIndex: n } = e;
        if (!R) return !1;
        let i = p.findIndex((e) => e.id === t);
        if (-1 === i) return !1;
        let r = p.filter((e) => e.pinned).length,
            [a, s] = p[i].pinned ? [0, r - 1] : [r, p.length - 1],
            l = Math.max(a, Math.min(n, s));
        if (i === l) return !1;
        let o = [...p],
            [d] = o.splice(i, 1);
        (o.splice(l, 0, d), (p = o));
    },
    CHANNEL_TABS_SET_PINNED: function (e) {
        let { tabId: t, pinned: n } = e,
            i = p.find((e) => e.id === t);
        if (!R || null == i || i.pinned === n) return !1;
        let r = p.filter((e) => e.id !== i.id),
            a = r.filter((e) => e.pinned).length;
        p = [...r.slice(0, a), { ...i, pinned: n }, ...r.slice(a)];
    },
    CHANNEL_TABS_SAVE_SCROLL_POSITION: function (e) {
        let { key: t, scrollTop: n } = e;
        return (D.delete(t), D.set(t, n), D.size > 200 && D.delete(D.keys().next().value), !1);
    },
    CHANNEL_TABS_BACK: w(() => Z(-1)),
    CHANNEL_TABS_FORWARD: w(() => Z(1)),
    CHANNEL_TABS_NAVIGATE_ROUTE: w(function (e) {
        var t;
        let n,
            i,
            { routePath: r, routeLabel: a, replace: s } = e;
        if (!R) return !1;
        ((S = null), (N = null));
        let l = { kind: "route", routePath: r, routeLabel: a },
            o = p.find((e) => e.id === m);
        if (null == o || "route" !== o.kind) return q(l);
        let d = Q(o, l);
        if (null != d) return Z(d);
        if (
            !(
                s ||
                (o.pinned &&
                    ((t = o.routePath),
                    (n = (0, E.aZ)(t)),
                    (i = (0, E.aZ)(r)),
                    "other" !== n.page && n.page === i.page && n.guildId === i.guildId))
            )
        )
            return q(l);
        if ((0, E.Pp)(o, l)) return !1;
        if (s) {
            let e = o.entries.map((e, t) => (t === o.index ? l : e));
            p = p.map((t) => (t.id === m ? V(t, l, e, o.index) : t));
        } else (k(), F(l));
    }),
    CHANNEL_SELECT: w(function (e) {
        let { channelId: t, guildId: n } = e;
        return q(null == t || (0, h.jq)(t) ? null : { kind: "channel", channelId: t, guildId: n ?? null });
    }),
    CHANNEL_DELETE: en,
    CONNECTION_OPEN: function () {
        C = !0;
        let e = o.default.getId(),
            t = e !== er;
        return (t && es(e), !!ee("ChannelTabsStore.handleConnectionOpen") || (R && J()) || t);
    },
    THREAD_DELETE: en,
    LOGOUT: function (e) {
        let { isSwitchingAccount: t } = e,
            n = er;
        (es(null), !0 !== t && null != n && el(n));
    },
    MULTI_ACCOUNT_REMOVE_ACCOUNT: (e) => {
        let { userId: t } = e;
        return el(t);
    },
});
n.d(t, {}, { A: ed });
