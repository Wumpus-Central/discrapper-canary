n(321073);
var i = n(956956),
    r = n(536802),
    a = n(287809),
    s = n(537975),
    l = n(661191),
    o = n(899847),
    d = n(865318),
    c = n(191627);
let u = null,
    _ = null,
    E = {},
    A = !1,
    f = x(),
    h = k(),
    I = null,
    p = null,
    m = G(),
    g = !1,
    T = !1,
    S = !1,
    N = null,
    C = null,
    O = [],
    R = [],
    y = null,
    L = null,
    b = null,
    D = null,
    v = null,
    P = {},
    M = {},
    U = null,
    w = {};
function G() {
    return window?.location?.pathname === c.he.FAMILY_CENTER_MY_FAMILY
        ? c.u9.REQUESTS
        : window?.location?.pathname === c.he.FAMILY_CENTER_SETTINGS
          ? c.u9.SETTINGS
          : c.u9.ACTIVITY;
}
function x() {
    let e = new Map();
    return (
        e.set(c.NV.USER_ADD, new Map()),
        e.set(c.NV.GUILD_ADD, new Map()),
        e.set(c.NV.USER_INTERACTION, new Map()),
        e.set(c.NV.GUILD_INTERACTION, new Map()),
        e.set(c.NV.USER_CALLED, new Map()),
        e.set(c.NV.TOTAL_VOICE_MINUTES, new Map()),
        e.set(c.NV.PURCHASES, new Map()),
        e.set(c.NV.GIFTS, new Map()),
        e
    );
}
function k() {
    return {
        [c.NV.USER_ADD]: 0,
        [c.NV.GUILD_ADD]: 0,
        [c.NV.USER_INTERACTION]: 0,
        [c.NV.GUILD_INTERACTION]: 0,
        [c.NV.USER_CALLED]: 0,
        [c.NV.TOTAL_VOICE_MINUTES]: 0,
        [c.NV.PURCHASES]: 0,
        [c.NV.GIFTS]: 0,
    };
}
function F() {
    ((u = null),
        (_ = null),
        (f = x()),
        (h = k()),
        (O = []),
        (R = []),
        (y = null),
        (L = null),
        (b = null),
        (D = null),
        (v = null),
        (P = {}),
        (M = {}));
}
function B() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        t = (arguments.length > 1 && arguments[1], null != u ? E[u] : void 0);
    return (
        (E = e.length > 0 ? e.reduce((e, t) => ({ ...e, [t.user_id]: t }), {}) : {}),
        (A = !0),
        null != t && E[t.user_id]?.link_status !== c.Ef.ACTIVE && F(),
        E
    );
}
function V(e) {
    void 0 !== e && (h = e);
}
function H(e, t) {
    let n = t ? f : x();
    return (
        e.forEach((e) => {
            let t = e.display_type,
                i = n.get(t);
            void 0 === i || i.has(e.event_id) || i.set(e.event_id, e);
        }),
        (f = n)
    );
}
function j(e) {
    w = e.reduce(
        (e, t) => ({
            ...e,
            [t.id]: {
                ...(0, s.dangerouslyConstructGuildRecordFromUntypedObject)(t),
                approximateMemberCount: t.approximate_member_count ?? 0,
            },
        }),
        w,
    );
}
function W(e) {
    P = e.reduce((e, t) => {
        let n = (0, d.L)(t.invoice_items);
        if (null != n) {
            let i = n.sku_id,
                r = n.subscription_plan_id;
            (null != i || null != r) &&
                (e[t.id] = { sku_id: i, subscription_plan_id: r, total: t.total, currency: t.currency });
        }
        return e;
    }, {});
}
function Y(e) {
    M = e.reduce((e, t) => ((e[t.entitlement_id] = t), e), {});
}
function K() {
    ((T = !0), (S = !1));
}
function $() {
    if (!T) return !1;
    ((T = !1), (S = !0));
}
function z() {
    T = !1;
}
function X(e) {
    let { linkedUsers: t, familyCenterTeenActivity: n, ageGroup: i } = e,
        {
            actions: r,
            guilds: a,
            totals: s,
            teenId: o,
            rangeStartId: d,
            topUserActivities: c,
            topGuildActivities: E,
            totalSpendAmount: A,
            totalSpendCurrency: f,
            spendingLimit: h,
            monthlyPurchases: I,
            subscriptionPurchasesAllowed: p,
            invoices: m,
            gifts: C,
        } = n;
    ((u = o),
        (_ = d),
        H(r),
        V(s),
        j(a),
        B(t),
        null != m && W(m),
        null != C && Y(C),
        (O = c),
        (R = E),
        (y = A),
        (L = f),
        (b = h ?? null),
        (D = I ?? null),
        (v = p ?? null),
        (U = i ?? null),
        (T = !1),
        (S = !1),
        (N = l.default.fromTimestamp(Date.now())),
        (g = !0));
}
function q(e) {
    let { linkedUsers: t } = e;
    B(t);
}
function Q(e) {
    let { linkedUsers: t } = e;
    B(t);
}
function J(e) {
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
        totalSpendAmount: c,
        totalSpendCurrency: E,
        invoices: A,
        gifts: f,
        spendingLimit: h,
        monthlyPurchases: I,
        subscriptionPurchasesAllowed: p,
    } = t;
    ((u = a),
        (_ = s),
        H(n),
        V(i),
        j(r),
        null != A && W(A),
        null != f && Y(f),
        (O = o),
        (R = d),
        (T = !1),
        (N = l.default.fromTimestamp(Date.now())),
        (y = c),
        (L = E),
        (b = h ?? null),
        (D = I ?? null),
        (v = p ?? null));
}
function Z(e) {
    let { familyCenterTeenActivity: t } = e,
        { actions: n, guilds: i } = t;
    (H(n, !0), j(i));
}
function ee(e) {
    let { linkedUsers: t } = e;
    B(t);
}
function et(e) {
    let { linkedUsers: t } = e;
    B(t, !0);
}
function en(e) {
    let { linkCode: t, expiresAt: n } = e;
    ((I = t), (p = n));
}
function ei(e) {
    let { tab: t } = e;
    m = t;
}
function er(e) {
    let { user: t } = e;
    if (void 0 === t.linked_users) return !1;
    let n = a.default.getUsers();
    t.linked_users.some((e) => {
        let { user_id: t } = e;
        return void 0 === n[t];
    }) && t.linked_users.length > Object.keys(E).length
        ? o.Ay.fetchLinkedUsers()
        : B(t.linked_users);
}
function ea(e) {
    let { linkedUsers: t } = e;
    if (null == t) return !1;
    B(t.map((e) => ({ ...e, teen_requires_parental_consent: E[e.user_id]?.teen_requires_parental_consent ?? !1 })));
}
function es(e) {
    let { countryCode: t } = e;
    null != t && (C = (0, i.XF)(t) ?? null);
}
function el() {
    (F(),
        (E = {}),
        (I = null),
        (p = null),
        (w = {}),
        (T = !1),
        (S = !1),
        (N = null),
        (m = G()),
        (A = !1),
        (U = null),
        (g = !1));
}
class eo extends r.A {
    static displayName = "FamilyCenterStore";
    static LATEST_SNAPSHOT_VERSION = 3;
    constructor() {
        super({
            CONNECTION_OPEN: ea,
            CURRENT_USER_UPDATE: er,
            CACHE_LOADED_LAZY: () => this.loadCache(),
            FAMILY_CENTER_INITIAL_LOAD: X,
            FAMILY_CENTER_FETCH_START: K,
            FAMILY_CENTER_INITIAL_LOAD_FAILURE: $,
            FAMILY_CENTER_LINKED_USERS_FETCH_SUCCESS: q,
            FAMILY_CENTER_TEEN_ACTIVITY_FETCH_SUCCESS: J,
            FAMILY_CENTER_TEEN_ACTIVITY_FETCH_FAILURE: z,
            FAMILY_CENTER_TEEN_ACTIVITY_MORE_FETCH_SUCCESS: Z,
            FAMILY_CENTER_REQUEST_LINK_SUCCESS: Q,
            FAMILY_CENTER_REQUEST_LINK_UPDATE_SUCCESS: ee,
            FAMILY_CENTER_REQUEST_LINK_REMOVE_SUCCESS: et,
            FAMILY_CENTER_LINK_CODE_FETCH_SUCCESS: en,
            FAMILY_CENTER_HANDLE_TAB_SELECT: ei,
            SET_LOCATION_METADATA: es,
            LOGOUT: el,
        });
    }
    initialize() {
        this.waitFor(a.default);
    }
    loadCache() {
        let e = this.readSnapshot(eo.LATEST_SNAPSHOT_VERSION);
        null != e &&
            (B(e.linkedUsers),
            j(e.guilds),
            H(e.teenActivity),
            (h = e.teenActivityTotals.reduce((e, t) => {
                let [n, i] = t.split(":"),
                    r = (function (e) {
                        for (let t of Object.values(c.NV)) if (t.toString() === e) return t;
                    })(n);
                return void 0 === r ? e : { ...e, [r]: parseInt(i, 10) };
            }, k())));
    }
    takeSnapshot() {
        let e;
        return {
            version: eo.LATEST_SNAPSHOT_VERSION,
            data: {
                linkedUsers: Object.values(E),
                teenActivityTotals: Object.entries(h).map((e) => {
                    let [t, n] = e;
                    return `${t}:${n}`;
                }),
                teenActivity:
                    ((e = []),
                    f.forEach((t) => {
                        e.push(...Array.from(t.values()));
                    }),
                    e),
                guilds: Object.values(w),
            },
        };
    }
    getSelectedTeenId() {
        return u;
    }
    getLinkedUsers() {
        return E;
    }
    getLinkTimestamp(e) {
        let t = E[e];
        return null == t ? null : (t.updated_at ?? t.created_at);
    }
    getRangeStartTimestamp() {
        return null == _ ? null : l.default.extractTimestamp(_);
    }
    getActionsForDisplayType(e) {
        let t = f.get(e);
        return null != t ? Array.from(t.values()) : [];
    }
    getTotalForDisplayType(e) {
        return h[e];
    }
    getLinkCode() {
        return I;
    }
    getLinkCodeExpiresAt() {
        return p;
    }
    getGuild(e) {
        return w[e];
    }
    getSelectedTab() {
        return m;
    }
    getStartId() {
        return _;
    }
    getIsInitialized() {
        return g;
    }
    getAreLinkedUsersProcessed() {
        return A;
    }
    getUserCountry() {
        return C;
    }
    isLoading() {
        return T;
    }
    hasInitialLoadFailed() {
        return S;
    }
    getTopUserActivities() {
        return O;
    }
    getTopGuildActivities() {
        return R;
    }
    getTotalSpendAmount() {
        return y;
    }
    getTotalSpendCurrency() {
        return L;
    }
    getTotalGiftValue() {
        let e = null,
            t = 0,
            n = !1;
        for (let i of Object.values(M))
            if (null != i.price) {
                if (null != e && i.price.currency !== e) return null;
                ((e = i.price.currency), (t += i.price.amount), (n = !0));
            }
        return n && null != e ? { amount: t, currency: e } : null;
    }
    getSpendingLimit() {
        return b;
    }
    getMonthlyPurchases() {
        return D;
    }
    getSubscriptionPurchasesAllowed() {
        return v ?? void 0;
    }
    getPurchaseInfo(e) {
        return P[e];
    }
    getGiftInfo(e) {
        return M[e];
    }
    getAgeGroup() {
        return U;
    }
    canRefetch() {
        return null === N || l.default.age(N) > c.fD;
    }
    isCurrentUserInRestrictedHours() {
        let e = a.default.getCurrentUser();
        return e?.restrictedSchedule?.isInRestrictedHours() ?? !1;
    }
}
let ed = new eo();
n.d(t, {}, { A: ed });
