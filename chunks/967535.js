var i = n(508425),
    r = n(559949),
    a = n(76573),
    s = n(350972),
    l = n(948325),
    o = n(927813),
    d = n(474090),
    c = n(211824);
let u = 3 * o.A.Millis.DAY;
function _(e, t) {
    return null != t && (0, d.CC)(t, c.PC[e]) ? c.zv : c.Fg;
}
function E() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
    return e >= c.zv;
}
function A(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
    return n >= _(e, t);
}
n.d(
    t,
    {},
    {
        Jy: function (e) {
            return e?.fontId === c.vl;
        },
        Qv: function (e) {
            let { currentDisplayNameStyles: t, previousDisplayNameStyles: n, canUsePremiumProfileCustomization: a } = e;
            if (!a || null == t) return null;
            let s = { ...t, fontId: n?.fontId ?? r.x.DEFAULT };
            return s.fontId === r.x.DEFAULT && s.effectId === i.z.SOLID && 0 === s.colors.length ? null : s;
        },
        Rd: function (e, t) {
            let n = (0, l.kQ)(e?.perks, c.Sp[t]);
            return null != n && n.includes(a.g$.SOURCE_HEXAGON_CAMPAIGN);
        },
        U5: function (e) {
            let { perk: t, premiumType: n, isCampaignEnabled: i, now: r = Date.now() } = e;
            return !i || E(r) ? c.S9.HIDDEN : A(t, n, r) ? c.S9.LOCKED : c.S9.SELECTABLE;
        },
        VX: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            return t >= e - u && t < e;
        },
        YY: A,
        cC: _,
        iB: E,
        n2: function (e) {
            let { fontId: t, effectId: n, colors: r } = e;
            return t === c.vl && n === i.z.SOLID && 0 === r.length;
        },
        oB: function (e) {
            return null != e && c.xG.has(e);
        },
        sD: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            return A(e, null, t);
        },
        z9: function (e) {
            return e === s.aS.HEXAGON;
        },
    },
);
