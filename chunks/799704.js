n.d(t, { fe: () => y, Ay: () => z, JU: () => F });
var i = n(607399),
    r = n(855986),
    a = n(73153),
    s = n(631828),
    l = n(95701),
    o = n(734057),
    d = n(723702),
    u = n(652215),
    c = n(587895),
    _ = n(343446),
    E = n(945810),
    f = n(925166),
    A = n(115504),
    h = n(517381),
    I = n(940382),
    p = n(203982),
    m = n(661191),
    g = n(71393),
    T = n(576705),
    S = n(309010),
    N = n(967198),
    C = n(287809),
    O = n(746080),
    R = n(818348);
let y = "message_requests",
    L = !1,
    b = !1,
    D = !0,
    v = !0,
    P = !1,
    M = !1,
    U = {},
    w = {},
    G = !1,
    x = null;
function k(e) {
    if (null == e) return null;
    if ((0, O.jq)(e)) {
        let t = N.A.getGuildId();
        return null == t ? null : (0, O.Gr)(e, t);
    }
    return e;
}
function F(e) {
    return [I.PE.VIEW_CHANNEL, I.PE.VIEW_MESSAGE_REQUEST, I.PE.VIEW_MOD_REPORT].includes(e.type);
}
function B() {
    return f.A.getConfig({ location: "ChannelSectionStore" }).sidebarEnabled;
}
function V() {
    return f.A.getConfig({ location: "ChannelSectionStore" }).appBarToggleEnabled;
}
function H() {
    return V() ? P : v;
}
function j(e, t) {
    (t?.trackClose === !0 && H() && !e && B() && (0, A.RQ)({ open: !1, source: A.TY.EXTERNAL, analyticsLocations: [] }),
        V() ? (P = e) : (v = e));
}
function W(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = !1;
    G && ((G = !1), (n = !0));
    let i = k(S.Ay.getChannelId());
    (null != i && i in U && (delete U[i], (n = !0)), t && H() && B() && (n = !0));
    let r = n && e ? e : !e;
    return (r && t && j(!1, { trackClose: !0 }), r);
}
function Y() {
    let e = !1;
    for (let t in U) {
        let n = U[t];
        if (n.type === I.PE.VIEW_CHANNEL) {
            let i = o.A.getChannel(n.channelId);
            (null != i && T.A.can(R.xB.VIEW_CHANNEL, i)) || (delete U[t], (e = !0));
        }
    }
    return e;
}
function K() {
    let e = null != x && h.A.hasSearchState(x);
    return e !== G && ((G = e), !0);
}
class $ extends r.Ay.PersistedStore {
    static displayName = "ChannelSectionStore";
    static persistKey = "ChannelSectionStore2";
    static migrations = [
        (e) => ({
            ...e,
            sidebars: Object.fromEntries(
                Object.entries(e.sidebars ?? {}).filter((e) => {
                    let [t, n] = e;
                    return n?.type !== 1;
                }),
            ),
        }),
    ];
    initialize(e) {
        (null != e &&
            ((L = e.isMembersOpen ?? !1),
            (b = e.isSummariesOpen ?? !1),
            (D = e.isProfileOpen ?? !0),
            (v = e.isFriendsOpen ?? !0),
            (P = e.isAppBarToggleOpen ?? !1),
            (U = e.sidebars ?? {}),
            (w = e.guildSidebars ?? {})),
            this.syncWith([T.A], Y),
            this.waitFor(c.A, o.A, _.A, E.Bt, g.A, T.A, h.A, S.Ay, N.A, C.default));
    }
    getState() {
        return {
            isMembersOpen: L,
            isSummariesOpen: b,
            isProfileOpen: D,
            isFriendsOpen: v,
            isAppBarToggleOpen: P,
            sidebars: U,
            guildSidebars: w,
        };
    }
    getSection(e, t) {
        if (G) return u.YvQ.SEARCH;
        let n = k(e);
        return null != n && null != U[n]
            ? u.YvQ.SIDEBAR_CHAT
            : H() && B()
              ? u.YvQ.FRIENDS
              : t && D
                ? u.YvQ.PROFILE
                : b
                  ? u.YvQ.SUMMARIES
                  : L && !t
                    ? u.YvQ.MEMBERS
                    : u.YvQ.NONE;
    }
    getSidebarState(e) {
        let t = k(e);
        return null == t ? void 0 : U[t];
    }
    getGuildSidebarState(e) {
        return null == e ? void 0 : w[e];
    }
    isFriendsSidebarAvailable() {
        return M;
    }
    getCurrentSidebarChannelId(e) {
        let t = k(e);
        if (null == t || G) return null;
        let n = U[t];
        return null == n ? null : n.type === I.PE.VIEW_CHANNEL || n.type === I.PE.VIEW_MOD_REPORT ? n.channelId : null;
    }
    getCurrentSidebarMessageId(e) {
        let t = k(e);
        if (null == t || G) return null;
        let n = U[t];
        return null == n
            ? null
            : n.type === I.PE.VIEW_CHANNEL || n.type === I.PE.VIEW_MOD_REPORT
              ? n.details?.initialMessageId
              : null;
    }
    getCurrentSearchContextId() {
        return x;
    }
}
let z = new $(a.h, {
    SIDEBAR_SET_SELECTED_SEARCH_CONTEXT: function (e) {
        return ((x = e.searchContextId), K());
    },
    SEARCH_MESSAGES_START: function (e) {
        let { ids: t } = e;
        return null != x && !!t.includes(x) && !G && ((G = !0), !0);
    },
    SEARCH_MESSAGES_CLEAR: function (e) {
        let { id: t } = e;
        return t === x && !!G && ((G = !1), !0);
    },
    CONNECTION_OPEN: function () {
        return !!G && ((G = !1), !0);
    },
    CHANNEL_TOGGLE_MEMBERS_SECTION: function () {
        (G && p._.dispatch(u.jej.SEARCH_RESULTS_CLOSE), b && (b = W(b)), (L = W(L, !0)));
    },
    USER_PROFILE_SIDEBAR_TOGGLE_SECTION: function () {
        (D || p._.dispatch(u.jej.SEARCH_RESULTS_CLOSE), (D = W(D, !0)));
    },
    CHANNEL_TOGGLE_SUMMARIES_SECTION: function () {
        (L && (L = W(L)), (b = W(b, !0)));
    },
    SIDEBAR_VIEW_CHANNEL: function (e) {
        let { sidebarType: t, baseChannelId: n, channelId: i, details: r } = e;
        G = !1;
        let a = k(n);
        if (null == a) return !1;
        let s = { type: t, channelId: i, details: r };
        return (t === I.PE.VIEW_MOD_REPORT && (s = { ...s, baseChannelId: n }), (U[a] = s), !0);
    },
    SIDEBAR_VIEW_GUILD: function (e) {
        let { sidebarType: t, guildId: n, baseChannelId: i, details: r } = e;
        G = !1;
        let a = k(i);
        return null != a && ((w[n] = { type: t, baseChannelId: a, guildId: n, details: r }), !0);
    },
    SIDEBAR_CREATE_THREAD: function (e) {
        let { parentChannelId: t, parentMessageId: n, location: i } = e;
        G = !1;
        let r = k(t);
        null != r && (U[r] = { type: I.PE.CREATE_THREAD, parentChannelId: t, parentMessageId: n, location: i });
    },
    SIDEBAR_CLOSE: function (e) {
        let { baseChannelId: t } = e,
            n = k(t);
        null != n && (delete U[n], K());
    },
    SIDEBAR_CLOSE_GUILD: function (e) {
        let { guildId: t } = e;
        return null != w[t] && (delete w[t], K(), !0);
    },
    FRIENDS_SIDEBAR_SET_COLLAPSED: function (e) {
        let { collapsed: t } = e;
        if ((j(!t), !t)) {
            let e = S.Ay.getChannelId();
            (null != e && delete U[e], G && (p._.dispatch(u.jej.SEARCH_RESULTS_CLOSE), (G = !1)));
        }
    },
    FRIENDS_SIDEBAR_SET_AVAILABLE: function (e) {
        let { available: t } = e;
        return M !== t && ((M = t), !0);
    },
    CHANNEL_DELETE: function (e) {
        let { channel: t } = e,
            n = !1;
        for (let e in (t.id in U && (delete U[t.id], (n = !0)), U)) {
            let i = U[e];
            null != i && F(i) && i.channelId === t.id && (delete U[e], (n = !0));
        }
        return n;
    },
    CHANNEL_SELECT: function (e) {
        let { channelId: t, messageId: n } = e,
            r = !1;
        if ((i.Fr && L && ((L = !1), (b = !1), (r = !0)), null == t || null == n)) return r;
        let a = U[t];
        return (a?.type === I.PE.VIEW_CHANNEL && a.channelId === t) ||
            !(function (e) {
                let t = o.A.getBasicChannel(e);
                if (null != t) {
                    if ((0, l.ZV)(t.type)) return !0;
                    if (t.type !== u.rbe.DM) return !1;
                }
                if (!(0, d.m0)() && !(0, d.un)()) return !1;
                let n = o.A.getChannel(e);
                return null != n && (0, s.Mh)(n);
            })(t)
            ? r
            : ((U[t] = { type: I.PE.VIEW_CHANNEL, channelId: t, details: { type: I.kk.CHAT, initialMessageId: n } }),
              !0);
    },
    THREAD_CREATE: function (e) {
        let { channel: t } = e;
        if (t.ownerId === C.default.getCurrentUser()?.id) return !1;
        let n = U[t.parent_id];
        null != n &&
            n.type === I.PE.CREATE_THREAD &&
            n.parentMessageId === m.default.castChannelIdAsMessageId(t.id) &&
            (U[t.parent_id] = { type: I.PE.VIEW_CHANNEL, channelId: t.id, details: { type: I.kk.CHAT } });
    },
    THREAD_DELETE: function (e) {
        let { channel: t } = e,
            n = U[t.parent_id];
        if (!(null != n && F(n)) || n.channelId !== t.id) return !1;
        delete U[t.parent_id];
    },
});
