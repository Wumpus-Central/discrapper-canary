var l = e(288106),
    u = e(604913),
    r = e(65238),
    i = e(993408),
    o = e(623373);
function a(n) {
    return n?.tenantMetadata?.collectibles?.type === u.hE.TARGETED_OFFER;
}
e.d(
    t,
    {},
    {
        Dj: a,
        PY: function (n, t) {
            let e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            if (a(e)) return e;
            if (null == t || t.rewardStatus !== l.GM.EARNED || !a(t)) return null;
            let u = t.rewardConfig?.discount;
            return null == u ||
                !(0, r.TX)(t, n.skuId) ||
                (0, i.G0)(n) ||
                !n.isFirstParty ||
                ((0, i.aw)(n) && !t.includeBundles) ||
                !(u.fiatEnabled && (0, o.go)(n))
                ? null
                : t;
        },
        aJ: function (n) {
            return n === u.Pz.NITRO ? "nitro-pink" : "collectibles";
        },
        lG: function (n) {
            return n === u.Pz.NITRO ? "nitro-pink" : "purple";
        },
    },
);
