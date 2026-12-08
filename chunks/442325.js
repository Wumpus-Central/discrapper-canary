(n(134528), n(947204));
var i = n(855986),
    r = n(73153),
    a = n(283047),
    s = n(340344),
    l = n(46653),
    o = n(650048),
    d = n(309010),
    c = n(967198),
    u = n(287809),
    _ = n(20517),
    E = n(858760),
    A = n(652215),
    f = n(746080);
function h() {
    return u.default.getCurrentUser()?.isStaff() === !0 ? 25 : 9;
}
let I = [],
    p = null,
    m = null,
    g = 1,
    T = null,
    S = null,
    N = !1,
    C = !1,
    O = !1,
    R = [],
    L = new Set(),
    y = null,
    b = new Map(),
    D = [],
    v = new a.A({ computeBonus: () => 100, lookupKey: (e) => e, afterCompute: () => {}, numFrequentlyItems: 10 });
function P() {
    let e = new Set(v.frequently);
    for (let t of Object.keys(v.usageHistory)) e.has(t) || delete v.usageHistory[t];
}
function M(e) {
    var t;
    return "route" === e.kind && e.routePath === A.BVt.FRIENDS
        ? (L.add(e.id), !1)
        : (L.delete(e.id),
          !("channel" !== e.kind || (0, f.jq)(e.channelId)) &&
              ((t = e.channelId), v.track(t), P(), (R = R.filter((e) => e.channelId !== t)), !0));
}
function U(e) {
    return (t) => {
        let n = !1 !== e(t),
            i = I.find((e) => e.id === p),
            r = null != i && L.has(i.id) && M(i);
        return n || r;
    };
}
function w(e) {
    if ((L.delete(e.id), "channel" !== e.kind)) return;
    let { channelId: t, guildId: n } = e;
    R = [{ channelId: t, guildId: n, closedAt: Date.now() }, ...R.filter((e) => e.channelId !== t)].slice(0, 10);
}
function G(e) {
    null != m && (e.has(m.tabId) || e.has(m.openerId)) && (m = null);
}
function x() {
    (null != p && m?.tabId === p && L.has(p)) || (m = null);
}
function k(e) {
    I = I.map((t) => {
        if (t.id !== p) return t;
        let n = [...t.entries.slice(0, t.index + 1), e].slice(-50);
        return B(t, e, n, n.length - 1);
    });
}
function F(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : p,
        n = null != t ? (I.find((e) => e.id === t) ?? I.find((e) => e.id === p)) : void 0,
        i = null != n ? n.entries.slice(Math.max(0, n.index - 10), n.index + 1).map((e) => ({ ...e })) : [],
        r = i.at(-1),
        a = null != r && (0, _.Pp)(r, e) ? i : [...i, e].slice(-11);
    return { id: String(g++), ...e, pinned: !1, entries: a, index: a.length - 1 };
}
function B(e, t, n, i) {
    return { id: e.id, pinned: !0 === e.pinned, ...t, entries: n, index: i };
}
function V(e) {
    I = z(I.map((t) => (t.id === e ? { ...t, pinned: !1 } : t)));
}
function H(e) {
    let t = F(e);
    ((I = [t]), (p = t.id));
}
function j() {
    let e = (0, _.rv)(window.location);
    if (null != e) return e;
    let t = d.Ay.getCurrentlySelectedChannelId();
    return null == t || (0, f.jq)(t) ? null : { kind: "channel", channelId: t, guildId: c.A.getGuildId() ?? null };
}
function W(e) {
    return `tab:${e}:`;
}
function Y(e) {
    let t = [...e].map(W);
    for (let e of b.keys()) t.some((t) => e.startsWith(t)) && b.delete(e);
}
function K(e, t) {
    let n = I.findIndex((t) => t.id === e);
    return -1 === n ? [] : I.filter((e, i) => !e.pinned && i !== n && ("all" === t || i > n));
}
function $(e) {
    return "route" === e.kind
        ? { kind: "route", routePath: e.routePath, routeLabel: e.routeLabel }
        : { kind: "channel", channelId: e.channelId, guildId: e.guildId };
}
function z(e) {
    return [...e.filter((e) => e.pinned), ...e.filter((e) => !e.pinned)];
}
function X(e) {
    if (!O || ((T = null), (S = null), null == e)) return !1;
    if (0 === I.length) return H(e);
    let t = I.find((e) => e.id === p);
    if (null == t || (0, _.Pp)(t, e)) return !1;
    if ((x(), t.pinned)) {
        let t = I.find((t) => (0, _.Pp)(t, e));
        if (null != t) {
            ((S = t.id), (p = t.id));
            return;
        }
        if (I.length >= h() && null != p) {
            ((T = p), V(p), k(e));
            return;
        }
        let n = F(e);
        ((I = [...I, n]), null != p && (m = { tabId: n.id, openerId: p, survivesSwitchToOpener: !0 }), (p = n.id));
        return;
    }
    k(e);
}
function q(e) {
    let t = I.find((e) => e.id === p);
    if (!O || null == t) return !1;
    let n = t.index + e,
        i = t.entries[n];
    if (null == i) return !1;
    (x(), (I = I.map((e) => (e.id === p ? B(e, i, e.entries, n) : e))));
}
function Q() {
    let e;
    if (!C) {
        C = !0;
        let e = Z();
        return (
            (function () {
                if (performance.getEntriesByType("navigation")[0]?.type === "reload" && I.some((e) => e.id === p))
                    return !1 !== X(j());
                let e = j() ?? (0, _.rv)({ pathname: o.A.defaultRoute });
                if (null == e) return !1;
                let t = I.at(-1);
                if (null == t || (t.pinned && I.length < h())) {
                    let t = F(e, null);
                    return ((I = [...I, t]), (p = t.id), !0);
                }
                return ((p = t.id), t.pinned && V(t.id), (0, _.Pp)(t, e) || k(e), !0);
            })() || e
        );
    }
    return 0 === I.length ? null != (e = j()) && (H(e), !0) : Z();
}
function J(e) {
    let t = (0, E.Z6)(e);
    return t !== O && ((O = t) && N && Q(), !0);
}
function Z() {
    let e = I.length - h();
    if (e <= 0) return !1;
    let t = new Set(
        I.filter((e) => e.id !== p)
            .slice(-e)
            .map((e) => e.id),
    );
    return ((I = I.filter((e) => !t.has(e.id))), G(t), !0);
}
function ee(e) {
    let { channel: t } = e;
    if (!O) return !1;
    let n = (e) => "channel" === e.kind && e.channelId === t.id && e.id !== p;
    if (!I.some(n)) return !1;
    let i = new Set(I.filter(n).map((e) => e.id));
    (G(i), Y(i), (I = I.filter((e) => !n(e))));
}
let et = {},
    en = null;
function ei() {
    let e = {};
    for (let [t, { totalUses: n, recentUses: i }] of Object.entries(v.usageHistory))
        e[t] = { totalUses: n, recentUses: i };
    return { tabs: I, activeTabId: p, openedChannels: e };
}
function er(e) {
    (null != en && (et = { ...et, [en]: ei() }), (en = e));
    let t = null != e ? et[e] : null;
    ((I = z(
        (t?.tabs ?? []).map((e) =>
            (function (e) {
                if (!Array.isArray(e.entries) || e.entries.length <= 50) return e;
                let t = Math.min(Math.max(e.index, 0), e.entries.length - 1),
                    n = Math.min(t, e.entries.length - 50);
                return { ...e, entries: e.entries.slice(n, n + 50), index: t - n };
            })(B(e, $(e), e.entries, e.index)),
        ),
    )),
        (p = t?.activeTabId ?? null),
        (g =
            I.reduce((e, t) => {
                let n = Number(t.id);
                return Number.isFinite(n) && n > e ? n : e;
            }, 0) + 1),
        null == p || I.some((e) => e.id === p) || (p = I[0]?.id ?? null),
        (m = null),
        (L = new Set()),
        (R = []),
        b.clear(),
        v.overwriteHistory(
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
        P(),
        (C = !1));
}
function ea(e) {
    if (!(e in et)) return !1;
    let { [e]: t, ...n } = et;
    return ((et = n), !0);
}
class es extends i.Ay.PersistedStore {
    static displayName = "ChannelTabsStore";
    static persistKey = "ChannelTabsStore";
    static migrations = [
        (e) => ({ tabs: [], activeTabId: null, enabled: e?.enabled ?? !1 }),
        (e) => {
            let t = l.default.getId();
            return null == e || null == t ? {} : { [t]: e };
        },
    ];
    initialize(e) {
        (this.waitFor(s.A, l.default, o.A, d.Ay, c.A, u.default),
            this.syncWith([s.A], () => J("ChannelTabsStore.syncWith")),
            (et = e ?? {}),
            (en = null),
            er(l.default.getId()),
            J("ChannelTabsStore.initialize"));
    }
    getState() {
        return null == en ? et : { ...et, [en]: ei() };
    }
    getTabs() {
        return I;
    }
    getActiveTabId() {
        return p;
    }
    getActiveTab() {
        return I.find((e) => e.id === p) ?? null;
    }
    getTabUnpinnedAtLimit() {
        return I.find((e) => e.id === T) ?? null;
    }
    getTabRefocusedFromPinned() {
        return I.find((e) => e.id === S) ?? null;
    }
    getOtherTabsToClose(e, t) {
        return K(e, t);
    }
    getCloseOtherTabsCount(e) {
        return K(e, "all").length;
    }
    getCloseTabsToRightCount(e) {
        return K(e, "right").length;
    }
    getRecentlyClosed() {
        return R;
    }
    getFrequentlyOpenedChannelIds() {
        let e = v.frequently;
        return (e !== y && ((y = e), (D = e.filter((e) => (v.usageHistory[e]?.totalUses ?? 0) >= 2))), D);
    }
    getMaxTabs() {
        return h();
    }
    isAtMaxTabs() {
        return I.length >= h();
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
        let n = O ? this.getActiveTab() : null,
            i = null != n ? `${W(n.id)}${n.index}:${e}` : `page:${e}`;
        return `${i}:${t}`;
    }
    getSavedScrollPosition(e) {
        return b.get(e);
    }
}
let el = new es(r.h, {
    CHANNEL_TABS_OPEN: function (e) {
        if (!O || I.length >= h()) return !1;
        let t = F($(e.location), void 0 === e.sourceTabId ? p : e.sourceTabId);
        ((I = [...I, t]),
            null == p
                ? (p = t.id)
                : !0 !== e.background && ((m = { tabId: t.id, openerId: p, survivesSwitchToOpener: !1 }), (p = t.id)),
            M(t));
    },
    CHANNEL_TABS_CLOSE: function (e) {
        var t;
        let n,
            i,
            r,
            { tabId: a } = e;
        if (!O) return !1;
        let s = I.findIndex((e) => e.id === a);
        if (-1 === s || 1 === I.length) return !1;
        let l = I[s];
        (l.id === p &&
            (p = ((n = I[(t = s)].id),
            (i = m?.tabId === n ? m.openerId : m?.openerId === n ? m.tabId : null),
            (r = [...I.slice(t + 1), ...I.slice(0, t).reverse()]).find((e) => e.id === i) ?? r[0]).id),
            (I = I.filter((e) => e.id !== a)),
            G(new Set([a])),
            Y(new Set([a])),
            w(l));
    },
    CHANNEL_TABS_CLOSE_OTHERS: function (e) {
        let { tabId: t, mode: n } = e;
        if (!O) return !1;
        let i = K(t, n);
        if (0 === i.length) return !1;
        let r = new Set(i.map((e) => e.id));
        (null != p && r.has(p) && (p = t), (I = I.filter((e) => !r.has(e.id))), G(r), Y(r), i.reverse().forEach(w));
    },
    CHANNEL_TABS_SET_ACTIVE: function (e) {
        let { tabId: t } = e;
        if (!O || p === t || null == I.find((e) => e.id === t)) return !1;
        if (null != m) {
            let e = p === m.tabId;
            ((e ? t === m.openerId : p === m.openerId && t === m.tabId) && (!e || m.survivesSwitchToOpener)) ||
                (m = null);
        }
        p = t;
    },
    CHANNEL_TABS_MOVE: function (e) {
        let { tabId: t, toIndex: n } = e;
        if (!O) return !1;
        let i = I.findIndex((e) => e.id === t);
        if (-1 === i) return !1;
        let r = I.filter((e) => e.pinned).length,
            [a, s] = I[i].pinned ? [0, r - 1] : [r, I.length - 1],
            l = Math.max(a, Math.min(n, s));
        if (i === l) return !1;
        let o = [...I],
            [d] = o.splice(i, 1);
        (o.splice(l, 0, d), (I = o));
    },
    CHANNEL_TABS_SET_PINNED: function (e) {
        let { tabId: t, pinned: n } = e,
            i = I.find((e) => e.id === t);
        if (!O || null == i || i.pinned === n) return !1;
        let r = I.filter((e) => e.id !== i.id),
            a = r.filter((e) => e.pinned).length;
        I = [...r.slice(0, a), { ...i, pinned: n }, ...r.slice(a)];
    },
    CHANNEL_TABS_SAVE_SCROLL_POSITION: function (e) {
        let { key: t, scrollTop: n } = e;
        return (b.delete(t), b.set(t, n), b.size > 200 && b.delete(b.keys().next().value), !1);
    },
    CHANNEL_TABS_BACK: U(() => q(-1)),
    CHANNEL_TABS_FORWARD: U(() => q(1)),
    CHANNEL_TABS_NAVIGATE_ROUTE: U(function (e) {
        var t;
        let n,
            i,
            { routePath: r, routeLabel: a, replace: s } = e;
        if (!O) return !1;
        ((T = null), (S = null));
        let l = { kind: "route", routePath: r, routeLabel: a },
            o = I.find((e) => e.id === p);
        if (
            null == o ||
            "route" !== o.kind ||
            !(
                s ||
                (o.pinned &&
                    ((t = o.routePath),
                    (n = (0, _.aZ)(t)),
                    (i = (0, _.aZ)(r)),
                    "other" !== n.page && n.page === i.page && n.guildId === i.guildId))
            )
        )
            return X(l);
        if ((0, _.Pp)(o, l)) return !1;
        if (s) {
            let e = o.entries.map((e, t) => (t === o.index ? l : e));
            I = I.map((t) => (t.id === p ? B(t, l, e, o.index) : t));
        } else (x(), k(l));
    }),
    CHANNEL_SELECT: U(function (e) {
        let { channelId: t, guildId: n } = e;
        return X(null == t || (0, f.jq)(t) ? null : { kind: "channel", channelId: t, guildId: n ?? null });
    }),
    CHANNEL_DELETE: ee,
    CONNECTION_OPEN: function () {
        N = !0;
        let e = l.default.getId(),
            t = e !== en;
        return (t && er(e), !!J("ChannelTabsStore.handleConnectionOpen") || (O && Q()) || t);
    },
    THREAD_DELETE: ee,
    LOGOUT: function (e) {
        let { isSwitchingAccount: t } = e,
            n = en;
        (er(null), !0 !== t && null != n && ea(n));
    },
    MULTI_ACCOUNT_REMOVE_ACCOUNT: (e) => {
        let { userId: t } = e;
        return ea(t);
    },
});
n.d(t, {}, { A: el });
