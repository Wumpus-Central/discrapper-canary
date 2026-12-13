n(321073);
var i = n(956956),
    r = n(536802),
    a = n(287809),
    s = n(537975),
    l = n(661191),
    o = n(899847),
    d = n(191627);
let c = null,
    u = null,
    _ = {},
    E = !1,
    A = G(),
    f = x(),
    h = null,
    I = null,
    p = w(),
    m = !1,
    g = !1,
    T = !1,
    S = null,
    N = null,
    C = [],
    O = [],
    R = null,
    y = null,
    L = null,
    b = null,
    D = null,
    v = {},
    P = {},
    M = null,
    U = {};
function w() {
    return window?.location?.pathname === d.he.FAMILY_CENTER_MY_FAMILY
        ? d.u9.REQUESTS
        : window?.location?.pathname === d.he.FAMILY_CENTER_SETTINGS
          ? d.u9.SETTINGS
          : d.u9.ACTIVITY;
}
function G() {
    let e = new Map();
    return (
        e.set(d.NV.USER_ADD, new Map()),
        e.set(d.NV.GUILD_ADD, new Map()),
        e.set(d.NV.USER_INTERACTION, new Map()),
        e.set(d.NV.GUILD_INTERACTION, new Map()),
        e.set(d.NV.USER_CALLED, new Map()),
        e.set(d.NV.TOTAL_VOICE_MINUTES, new Map()),
        e.set(d.NV.PURCHASES, new Map()),
        e.set(d.NV.GIFTS, new Map()),
        e
    );
}
function x() {
    return {
        [d.NV.USER_ADD]: 0,
        [d.NV.GUILD_ADD]: 0,
        [d.NV.USER_INTERACTION]: 0,
        [d.NV.GUILD_INTERACTION]: 0,
        [d.NV.USER_CALLED]: 0,
        [d.NV.TOTAL_VOICE_MINUTES]: 0,
        [d.NV.PURCHASES]: 0,
        [d.NV.GIFTS]: 0,
    };
}
function k() {
    ((c = null),
        (u = null),
        (A = G()),
        (f = x()),
        (C = []),
        (O = []),
        (R = null),
        (y = null),
        (L = null),
        (b = null),
        (D = null),
        (v = {}),
        (P = {}));
}
function F() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        t = (arguments.length > 1 && arguments[1], null != c ? _[c] : void 0);
    return (
        (_ = e.length > 0 ? e.reduce((e, t) => ({ ...e, [t.user_id]: t }), {}) : {}),
        (E = !0),
        null != t && _[t.user_id]?.link_status !== d.Ef.ACTIVE && k(),
        _
    );
}
function B(e) {
    void 0 !== e && (f = e);
}
function V(e, t) {
    let n = t ? A : G();
    return (
        e.forEach((e) => {
            let t = e.display_type,
                i = n.get(t);
            void 0 === i || i.has(e.event_id) || i.set(e.event_id, e);
        }),
        (A = n)
    );
}
function H(e) {
    U = e.reduce(
        (e, t) => ({
            ...e,
            [t.id]: {
                ...(0, s.dangerouslyConstructGuildRecordFromUntypedObject)(t),
                approximateMemberCount: t.approximate_member_count ?? 0,
            },
        }),
        U,
    );
}
function j(e) {
    v = e.reduce((e, t) => {
        if (null != t.invoice_items && t.invoice_items.length > 0) {
            let n = t.invoice_items[0],
                i = n.sku_id,
                r = n.subscription_plan_id;
            (null != i || null != r) &&
                (e[t.id] = { sku_id: i, subscription_plan_id: r, total: t.total, currency: t.currency });
        }
        return e;
    }, {});
}
function W(e) {
    P = e.reduce((e, t) => ((e[t.entitlement_id] = t), e), {});
}
function Y() {
    ((g = !0), (T = !1));
}
function K() {
    if (!g) return !1;
    ((g = !1), (T = !0));
}
function $() {
    g = !1;
}
function z(e) {
    let { linkedUsers: t, familyCenterTeenActivity: n, ageGroup: i } = e,
        {
            actions: r,
            guilds: a,
            totals: s,
            teenId: o,
            rangeStartId: d,
            topUserActivities: _,
            topGuildActivities: E,
            totalSpendAmount: A,
            totalSpendCurrency: f,
            spendingLimit: h,
            monthlyPurchases: I,
            subscriptionPurchasesAllowed: p,
            invoices: N,
            gifts: v,
        } = n;
    ((c = o),
        (u = d),
        V(r),
        B(s),
        H(a),
        F(t),
        null != N && j(N),
        null != v && W(v),
        (C = _),
        (O = E),
        (R = A),
        (y = f),
        (L = h ?? null),
        (b = I ?? null),
        (D = p ?? null),
        (M = i ?? null),
        (g = !1),
        (T = !1),
        (S = l.default.fromTimestamp(Date.now())),
        (m = !0));
}
function X(e) {
    let { linkedUsers: t } = e;
    F(t);
}
function q(e) {
    let { linkedUsers: t } = e;
    F(t);
}
function Q(e) {
    let { familyCenterTeenActivity: t } = e;
    if (void 0 === t) return !1;
    let {
        actions: n,
        totals: i,
        guilds: r,
        teenId: a,
        rangeStartId: s,
        topUserActivities: o,
        topGuildActivities: d,
        totalSpendAmount: _,
        totalSpendCurrency: E,
        invoices: A,
        gifts: f,
        spendingLimit: h,
        monthlyPurchases: I,
        subscriptionPurchasesAllowed: p,
    } = t;
    ((c = a),
        (u = s),
        V(n),
        B(i),
        H(r),
        null != A && j(A),
        null != f && W(f),
        (C = o),
        (O = d),
        (g = !1),
        (S = l.default.fromTimestamp(Date.now())),
        (R = _),
        (y = E),
        (L = h ?? null),
        (b = I ?? null),
        (D = p ?? null));
}
function J(e) {
    let { familyCenterTeenActivity: t } = e,
        { actions: n, guilds: i } = t;
    (V(n, !0), H(i));
}
function Z(e) {
    let { linkedUsers: t } = e;
    F(t);
}
function ee(e) {
    let { linkedUsers: t } = e;
    F(t, !0);
}
function et(e) {
    let { linkCode: t, expiresAt: n } = e;
    ((h = t), (I = n));
}
function en(e) {
    let { tab: t } = e;
    p = t;
}
function ei(e) {
    let { user: t } = e;
    if (void 0 === t.linked_users) return !1;
    let n = a.default.getUsers();
    t.linked_users.some((e) => {
        let { user_id: t } = e;
        return void 0 === n[t];
    }) && t.linked_users.length > Object.keys(_).length
        ? o.Ay.fetchLinkedUsers()
        : F(t.linked_users);
}
function er(e) {
    let { linkedUsers: t } = e;
    if (null == t) return !1;
    F(t.map((e) => ({ ...e, teen_requires_parental_consent: _[e.user_id]?.teen_requires_parental_consent ?? !1 })));
}
function ea(e) {
    let { countryCode: t } = e;
    null != t && (N = (0, i.XF)(t) ?? null);
}
function es() {
    (k(),
        (_ = {}),
        (h = null),
        (I = null),
        (U = {}),
        (g = !1),
        (T = !1),
        (S = null),
        (p = w()),
        (E = !1),
        (M = null),
        (m = !1));
}
class el extends r.A {
    static displayName = "FamilyCenterStore";
    static LATEST_SNAPSHOT_VERSION = 3;
    constructor() {
        super({
            CONNECTION_OPEN: er,
            CURRENT_USER_UPDATE: ei,
            CACHE_LOADED_LAZY: () => this.loadCache(),
            FAMILY_CENTER_INITIAL_LOAD: z,
            FAMILY_CENTER_FETCH_START: Y,
            FAMILY_CENTER_INITIAL_LOAD_FAILURE: K,
            FAMILY_CENTER_LINKED_USERS_FETCH_SUCCESS: X,
            FAMILY_CENTER_TEEN_ACTIVITY_FETCH_SUCCESS: Q,
            FAMILY_CENTER_TEEN_ACTIVITY_FETCH_FAILURE: $,
            FAMILY_CENTER_TEEN_ACTIVITY_MORE_FETCH_SUCCESS: J,
            FAMILY_CENTER_REQUEST_LINK_SUCCESS: q,
            FAMILY_CENTER_REQUEST_LINK_UPDATE_SUCCESS: Z,
            FAMILY_CENTER_REQUEST_LINK_REMOVE_SUCCESS: ee,
            FAMILY_CENTER_LINK_CODE_FETCH_SUCCESS: et,
            FAMILY_CENTER_HANDLE_TAB_SELECT: en,
            SET_LOCATION_METADATA: ea,
            LOGOUT: es,
        });
    }
    initialize() {
        this.waitFor(a.default);
    }
    loadCache() {
        let e = this.readSnapshot(el.LATEST_SNAPSHOT_VERSION);
        null != e &&
            (F(e.linkedUsers),
            H(e.guilds),
            V(e.teenActivity),
            (f = e.teenActivityTotals.reduce((e, t) => {
                let [n, i] = t.split(":"),
                    r = (function (e) {
                        for (let t of Object.values(d.NV)) if (t.toString() === e) return t;
                    })(n);
                return void 0 === r ? e : { ...e, [r]: parseInt(i, 10) };
            }, x())));
    }
    takeSnapshot() {
        let e;
        return {
            version: el.LATEST_SNAPSHOT_VERSION,
            data: {
                linkedUsers: Object.values(_),
                teenActivityTotals: Object.entries(f).map((e) => {
                    let [t, n] = e;
                    return `${t}:${n}`;
                }),
                teenActivity:
                    ((e = []),
                    A.forEach((t) => {
                        e.push(...Array.from(t.values()));
                    }),
                    e),
                guilds: Object.values(U),
            },
        };
    }
    getSelectedTeenId() {
        return c;
    }
    getLinkedUsers() {
        return _;
    }
    getLinkTimestamp(e) {
        let t = _[e];
        return null == t ? null : (t.updated_at ?? t.created_at);
    }
    getRangeStartTimestamp() {
        return null == u ? null : l.default.extractTimestamp(u);
    }
    getActionsForDisplayType(e) {
        let t = A.get(e);
        return null != t ? Array.from(t.values()) : [];
    }
    getTotalForDisplayType(e) {
        return f[e];
    }
    getLinkCode() {
        return h;
    }
    getLinkCodeExpiresAt() {
        return I;
    }
    getGuild(e) {
        return U[e];
    }
    getSelectedTab() {
        return p;
    }
    getStartId() {
        return u;
    }
    getIsInitialized() {
        return m;
    }
    getAreLinkedUsersProcessed() {
        return E;
    }
    getUserCountry() {
        return N;
    }
    isLoading() {
        return g;
    }
    hasInitialLoadFailed() {
        return T;
    }
    getTopUserActivities() {
        return C;
    }
    getTopGuildActivities() {
        return O;
    }
    getTotalSpendAmount() {
        return R;
    }
    getTotalSpendCurrency() {
        return y;
    }
    getTotalGiftValue() {
        let e = null,
            t = 0,
            n = !1;
        for (let i of Object.values(P))
            if (null != i.price) {
                if (null != e && i.price.currency !== e) return null;
                ((e = i.price.currency), (t += i.price.amount), (n = !0));
            }
        return n && null != e ? { amount: t, currency: e } : null;
    }
    getSpendingLimit() {
        return L;
    }
    getMonthlyPurchases() {
        return b;
    }
    getSubscriptionPurchasesAllowed() {
        return D ?? void 0;
    }
    getPurchaseInfo(e) {
        return v[e];
    }
    getGiftInfo(e) {
        return P[e];
    }
    getAgeGroup() {
        return M;
    }
    canRefetch() {
        return null === S || l.default.age(S) > d.fD;
    }
    isCurrentUserInRestrictedHours() {
        let e = a.default.getCurrentUser();
        return e?.restrictedSchedule?.isInRestrictedHours() ?? !1;
    }
}
let eo = new el();
n.d(t, {}, { A: eo });
