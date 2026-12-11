var i = n(517352),
    r = n(439372),
    a = n(826673),
    s = n(68656),
    l = n(787763),
    o = n(11044),
    d = n(412260),
    c = n(153488),
    u = n(832163),
    _ = n(716761),
    E = n(301270),
    A = n(566365),
    f = n(437614),
    h = n(13981),
    I = n(652215);
class p extends r.A {
    exitSequence = 0;
    actions = {
        LOGOUT: () => {
            (this.exitSequence++, (0, A.xZ)(), (0, h.ik)({ type: "logout" }));
        },
        RUNNING_GAMES_CHANGE: (e) => this.handleRunningGamesChange(e),
    };
    handleRunningGamesChange = async (e) => {
        let { added: t, removed: n } = e;
        if (0 === t.length && 0 === n.length) return;
        let r = ++this.exitSequence;
        (t.length > 0 && (0, h.ik)({ type: "game_launched" }),
            n.length > 0 && c.A.hasConsented(I.YAq.PERSONALIZATION) && (0, A.ov)());
        let { campaign: p, wasShown: m } = h.M6.getState();
        if (null != p) {
            if (null == p.marketingComponent || m || 0 === n.length) return;
            (0, h.ik)({ type: "replaced" });
        }
        let g = d.A.getMarketingComponentsBySurfaceAcrossPromotions(i.oW.GAME_EXIT_PANEL).length > 0;
        for (let e of n) {
            let t = g ? await (0, A.jM)(e) : null;
            if (r !== this.exitSequence || null != h.M6.getState().campaign) return;
            let n = null != t ? (0, A.Mt)(t) : null,
                i = null != n ? (0, A.Qj)(n) : (0, E.CG)(u.A.getApplicationIdFromDetectableId(e.id) ?? e.id);
            if (null == i) continue;
            let d = c.A.hasConsented(I.YAq.PERSONALIZATION)
                ? l.Ay.isDetectionEnabled(e)
                    ? null == i.marketingComponent && (0, a.k8)(i.dismissibleContent)
                        ? f.Lp.ALREADY_DISMISSED
                        : (0, s.P3)(i.dismissibleContent)
                          ? f.Lp.NEW_USER
                          : null
                    : f.Lp.DETECTION_DISABLED
                : f.Lp.NO_PERSONALIZATION_CONSENT;
            if (null != d) {
                (0, _.X)(I.HAw.SLAYER_STOREFRONT_GAME_EXIT_PROMO_SKIPPED, i, { type: d });
                continue;
            }
            ((0, o.N)(i.imageUrl),
                null != i.logoUrl && (0, o.N)(i.logoUrl),
                null != i.marketingComponent ? (0, h.SS)(i) : (0, h.sC)(i.id));
            return;
        }
    };
}
let m = new p();
n.d(t, {}, { A: m });
