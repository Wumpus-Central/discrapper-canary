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
              ((t = e.channelId), P.track(t), M(), G({ kind: "channel", channelId: t, guildId: null }), !0));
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
    y = y.filter((t) => !(0, E.Pp)(t.location, e));
}
function x(e, t) {
    L.delete(e.id);
    let n = X(e);
    (G(n), (y = [{ location: n, index: t, pinned: e.pinned }, ...y].slice(0, 10)));
}
function k(e) {
    null != g && (e.has(g.tabId) || e.has(g.openerId)) && (g = null);
}
function F() {
    (null != m && g?.tabId === m && L.has(m)) || (g = null);
}
function B(e) {
    p = p.map((t) => {
        if (t.id !== m) return t;
        let n = [...t.entries.slice(0, t.index + 1), e].slice(-50);
        return H(t, e, n, n.length - 1);
    });
}
function V(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : m,
        n = null != t ? (p.find((e) => e.id === t) ?? p.find((e) => e.id === m)) : void 0,
        i = null != n ? n.entries.slice(Math.max(0, n.index - 10), n.index + 1).map((e) => ({ ...e })) : [],
        r = i.at(-1),
        a = null != r && (0, E.Pp)(r, e) ? i : [...i, e].slice(-11);
    return { id: String(T++), ...e, pinned: !1, entries: a, index: a.length - 1 };
}
function H(e, t, n, i) {
    return { id: e.id, pinned: !0 === e.pinned, ...t, entries: n, index: i };
}
function j(e) {
    p = q(p.map((t) => (t.id === e ? { ...t, pinned: !1 } : t)));
}
function W(e) {
    let t = V(e);
    ((p = [t]), (m = t.id));
}
function Y() {
    let e = (0, E.rv)(window.location);
    if (null != e) return e;
    let t = c.Ay.getCurrentlySelectedChannelId();
    return null == t || (0, h.jq)(t) ? null : { kind: "channel", channelId: t, guildId: u.A.getGuildId() ?? null };
}
function K(e) {
    return `tab:${e}:`;
}
function $(e) {
    let t = [...e].map(K);
    for (let e of D.keys()) t.some((t) => e.startsWith(t)) && D.delete(e);
}
function z(e, t) {
    let n = p.findIndex((t) => t.id === e);
    return -1 === n ? [] : p.filter((e, i) => !e.pinned && i !== n && ("all" === t || i > n));
}
function X(e) {
    return "route" === e.kind
        ? { kind: "route", routePath: e.routePath, routeLabel: e.routeLabel }
        : { kind: "channel", channelId: e.channelId, guildId: e.guildId };
}
function q(e) {
    return [...e.filter((e) => e.pinned), ...e.filter((e) => !e.pinned)];
}
function Q(e) {
    if (!R || ((S = null), (N = null), null == e)) return !1;
    if (0 === p.length) return W(e);
    let t = p.find((e) => e.id === m);
    if (null == t || (0, E.Pp)(t, e)) return !1;
    let n = Z(t, e);
    if (null != n) return J(n);
    if ((F(), t.pinned)) {
        let t = p.find((t) => (0, E.Pp)(t, e));
        if (null != t) {
            ((N = t.id), (m = t.id));
            return;
        }
        if (p.length >= I() && null != m) {
            ((S = m), j(m), B(e));
            return;
        }
        let n = V(e);
        ((p = [...p, n]), null != m && (g = { tabId: n.id, openerId: m, survivesSwitchToOpener: !0 }), (m = n.id));
        return;
    }
    B(e);
}
function Z(e, t) {
    if ("POP" !== (0, l.JK)().action || (0, E.Pp)(e, t)) return null;
    for (let n of [-1, 1]) {
        let i = e.entries[e.index + n];
        if (null != i && (0, E.Pp)(i, t)) return n;
    }
    return null;
}
function J(e) {
    let t = p.find((e) => e.id === m);
    if (!R || null == t) return !1;
    let n = t.index + e,
        i = t.entries[n];
    if (null == i) return !1;
    (F(), (p = p.map((e) => (e.id === m ? H(e, i, e.entries, n) : e))));
}
function ee() {
    let e;
    if (!O) {
        O = !0;
        let e = en();
        return (
            (function () {
                if (performance.getEntriesByType("navigation")[0]?.type === "reload" && p.some((e) => e.id === m))
                    return !1 !== Q(Y());
                if (window.location.pathname === f.BVt.APP && p.length > 1 && p.some((e) => e.id === m)) return !1;
                let e = Y() ?? (0, E.rv)({ pathname: d.A.defaultRoute });
                if (null == e) return !1;
                let t = p.at(-1);
                if (null == t || (t.pinned && p.length < I())) {
                    let t = V(e, null);
                    return ((p = [...p, t]), (m = t.id), !0);
                }
                return ((m = t.id), t.pinned && j(t.id), (0, E.Pp)(t, e) || B(e), !0);
            })() || e
        );
    }
    return 0 === p.length ? null != (e = Y()) && (W(e), !0) : en();
}
function et(e) {
    let t = (0, A.Z6)(e);
    return t !== R && ((R = t) && C && ee(), !0);
}
function en() {
    let e = p.length - I();
    if (e <= 0) return !1;
    let t = new Set(
        p
            .filter((e) => e.id !== m)
            .slice(-e)
            .map((e) => e.id),
    );
    return ((p = p.filter((e) => !t.has(e.id))), k(t), !0);
}
function ei(e) {
    let { channel: t } = e;
    if (!R) return !1;
    let n = (e) => "channel" === e.kind && e.channelId === t.id && e.id !== m;
    if (!p.some(n)) return !1;
    let i = new Set(p.filter(n).map((e) => e.id));
    (k(i), $(i), (p = p.filter((e) => !n(e))));
}
let er = {},
    ea = null;
function es() {
    let e = {};
    for (let [t, { totalUses: n, recentUses: i }] of Object.entries(P.usageHistory))
        e[t] = { totalUses: n, recentUses: i };
    return { tabs: p, activeTabId: m, openedChannels: e };
}
function el(e) {
    (null != ea && (er = { ...er, [ea]: es() }), (ea = e));
    let t = null != e ? er[e] : null;
    ((p = q(
        (t?.tabs ?? []).map((e) =>
            (function (e) {
                if (!Array.isArray(e.entries) || e.entries.length <= 50) return e;
                let t = Math.min(Math.max(e.index, 0), e.entries.length - 1),
                    n = Math.min(t, e.entries.length - 50);
                return { ...e, entries: e.entries.slice(n, n + 50), index: t - n };
            })(H(e, X(e), e.entries, e.index)),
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
function eo(e) {
    if (!(e in er)) return !1;
    let { [e]: t, ...n } = er;
    return ((er = n), !0);
}
class ed extends i.Ay.PersistedStore {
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
            this.syncWith([s.A], () => et("ChannelTabsStore.syncWith")),
            (er = e ?? {}),
            (ea = null),
            el(o.default.getId()),
            et("ChannelTabsStore.initialize"));
    }
    getState() {
        return null == ea ? er : { ...er, [ea]: es() };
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
        return z(e, t);
    }
    getCloseOtherTabsCount(e) {
        return z(e, "all").length;
    }
    getCloseTabsToRightCount(e) {
        return z(e, "right").length;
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
            i = null != n ? `${K(n.id)}${n.index}:${e}` : `page:${e}`;
        return `${i}:${t}`;
    }
    getSavedScrollPosition(e) {
        return D.get(e);
    }
}
let ec = new ed(r.h, {
    CHANNEL_TABS_OPEN: function (e) {
        if (!R || p.length >= I()) return !1;
        let t = !0 === e.pinned,
            n = { ...V(X(e.location), void 0 === e.sourceTabId ? m : e.sourceTabId), pinned: t },
            i = p.filter((e) => e.pinned).length,
            r = t ? Math.min(e.index ?? i, i) : Math.max(i, Math.min(e.index ?? p.length, p.length));
        ((p = [...p.slice(0, r), n, ...p.slice(r)]),
            G(n),
            null == m
                ? (m = n.id)
                : !0 !== e.background && ((g = { tabId: n.id, openerId: m, survivesSwitchToOpener: !1 }), (m = n.id)),
            U(n));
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
            k(new Set([a])),
            $(new Set([a])),
            x(l, s));
    },
    CHANNEL_TABS_CLOSE_OTHERS: function (e) {
        let { tabId: t, mode: n } = e;
        if (!R) return !1;
        let i = z(t, n);
        if (0 === i.length) return !1;
        let r = new Set(i.map((e) => e.id)),
            a = new Map(p.map((e, t) => [e.id, t]));
        (null != m && r.has(m) && (m = t),
            (p = p.filter((e) => !r.has(e.id))),
            k(r),
            $(r),
            i.reverse().forEach((e) => x(e, a.get(e.id) ?? p.length)));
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
    CHANNEL_TABS_BACK: w(() => J(-1)),
    CHANNEL_TABS_FORWARD: w(() => J(1)),
    CHANNEL_TABS_NAVIGATE_ROUTE: w(function (e) {
        var t;
        let n,
            i,
            { routePath: r, routeLabel: a, replace: s } = e;
        if (!R) return !1;
        ((S = null), (N = null));
        let l = { kind: "route", routePath: r, routeLabel: a },
            o = p.find((e) => e.id === m);
        if (null == o || "route" !== o.kind) return Q(l);
        let d = Z(o, l);
        if (null != d) return J(d);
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
            return Q(l);
        if ((0, E.Pp)(o, l)) return !1;
        if (s) {
            let e = o.entries.map((e, t) => (t === o.index ? l : e));
            p = p.map((t) => (t.id === m ? H(t, l, e, o.index) : t));
        } else (F(), B(l));
    }),
    CHANNEL_SELECT: w(function (e) {
        let { channelId: t, guildId: n } = e;
        return Q(null == t || (0, h.jq)(t) ? null : { kind: "channel", channelId: t, guildId: n ?? null });
    }),
    CHANNEL_DELETE: ei,
    CONNECTION_OPEN: function () {
        C = !0;
        let e = o.default.getId(),
            t = e !== ea;
        return (t && el(e), !!et("ChannelTabsStore.handleConnectionOpen") || (R && ee()) || t);
    },
    THREAD_DELETE: ei,
    LOGOUT: function (e) {
        let { isSwitchingAccount: t } = e,
            n = ea;
        (el(null), !0 !== t && null != n && eo(n));
    },
    MULTI_ACCOUNT_REMOVE_ACCOUNT: (e) => {
        let { userId: t } = e;
        return eo(t);
    },
});
n.d(t, {}, { A: ec });
