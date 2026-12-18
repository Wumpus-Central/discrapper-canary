var s = r(855986),
    n = r(73153),
    a = r(46653),
    l = r(485389),
    i = r(278733),
    u = r(282418),
    d = r(610708),
    o = r(825467);
let c = { accounts: {} };
function p(e) {
    return null == e || ((0, o.n)(e) && 0 === Object.keys(e).length) ? { accounts: {} } : e;
}
function h(e) {
    return (
        !!(0, o.n)(e) &&
        !!(0, o.n)(e.accounts) &&
        Object.entries(e.accounts).every((e) => {
            let [t, r] = e;
            return (
                /^\d+$/.test(t) &&
                (0, o.n)(r) &&
                Object.entries(r).every((e) => {
                    let [t, r] = e;
                    return (
                        "__proto__" !== t &&
                        "constructor" !== t &&
                        "prototype" !== t &&
                        (0, o.n)(r) &&
                        "string" == typeof r.requestId &&
                        /^r_[a-z2-7]{8}$/.test(r.requestId) &&
                        "string" == typeof r.state &&
                        ["pending", "answered", "timed_out", "ignored"].includes(r.state) &&
                        ("answered" === r.state ? null != (0, i.F)(r.result) : null == r.result)
                    );
                })
            );
        })
    );
}
function f(e) {
    let { id: t, request: r } = e,
        s = a.default.getId();
    if (!(0, l.L)() || null == s || r?.kind !== "status-icon" || !(0, u.wd)(r.icon)) return !1;
    let n = "answered" === r.status ? (0, i.F)(r.iconResult) : void 0;
    if ("answered" === r.status && null == n) return !1;
    let d = (0, u.vy)(r.icon),
        o = c.accounts[s]?.[d];
    if (o?.state === "answered" || (o?.requestId === t && o.state === r.status)) return !1;
    c = {
        accounts: {
            ...c.accounts,
            [s]: { ...c.accounts[s], [d]: { requestId: t, state: r.status, ...(null == n ? {} : { result: n }) } },
        },
    };
}
class g extends s.Ay.DeviceSettingsStore {
    static displayName = "CapStatusIconStore";
    static persistKey = "CapStatusIcons";
    static migrations = [p];
    initialize(e) {
        ((this.hydrated = !1),
            (this.readOnly = null != e && !h(e)),
            (c = h(e) ? e : { accounts: {} }),
            this.waitFor(a.default),
            (this.accountId = a.default.getId()),
            this.syncWith(
                [a.default],
                (0, d.N_)("Cap status icon account", () => {
                    let e = a.default.getId();
                    return e !== this.accountId && ((this.accountId = e), !0);
                }),
            ),
            (this.hydrated = !0));
    }
    getAccount() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : a.default.getId();
        return null != e && (0, l.L)() ? (c.accounts[e] ?? u.Nm) : u.Nm;
    }
    getUserAgnosticState() {
        return c;
    }
    persist() {
        this.hydrated && !this.readOnly && (0, d.N_)("Cap status icon persistence", () => super.persist())();
    }
    isReadOnly() {
        return !0 === this.readOnly;
    }
    constructor() {
        super(
            n.h,
            (0, d.Lb)("Cap status icons", {
                CAP_CLIENT_REQUEST_SET: f,
                CAP_STATUS_ICON_REQUESTS_OBSERVE: (e) => {
                    let { requests: t } = e,
                        r = !1;
                    for (let [e, s] of Object.entries(t))
                        r = !1 !== f({ type: "CAP_CLIENT_REQUEST_SET", id: e, request: s }) || r;
                    return r;
                },
            }),
        );
    }
}
let m = new g();
r.d(t, {}, { A: m });
