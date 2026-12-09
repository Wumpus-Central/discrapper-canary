n.d(t, { w: () => u });
var r = n(855986),
    i = n(561573),
    s = n(65238),
    l = n(288106),
    a = n(669470);
function u(e, t) {
    let n = (0, r.bG)([i.A], () =>
        (function (e) {
            let t = 0;
            for (let n of e ?? []) {
                let e = n[l.QK.SELF_PURCHASE];
                e?.type === l.Ns.ACTION && (t += e.amount);
            }
            return t > 0 ? t : null;
        })(i.A.getRewardsForSkuId(t)),
    );
    if (null == e || !(0, a.xG)(e)) return null;
    if (null != n) return n;
    let u = (0, s.TX)(e, t),
        o = e.rewardConfig?.action?.orbsBackQuantity;
    return u && null != o && o > 0 ? o : null;
}
