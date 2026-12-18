var i = n(323889),
    r = n(665260),
    a = n(157695),
    s = n(107195),
    l = n(773669),
    o = n(856383),
    d = n(265704),
    u = n(122760),
    c = n(506988),
    _ = n(977416),
    E = n(577090);
function f(e) {
    return Object.keys(E.TY).includes(c.uF[e]);
}
let A = {
        [c.uF.QUEST_BAR]: c.p9.DESKTOP_ACCOUNT_PANEL_AREA,
        [c.uF.QUEST_BAR_V2]: c.p9.DESKTOP_ACCOUNT_PANEL_AREA,
        [c.uF.QUEST_BAR_MOBILE]: c.p9.MOBILE_HOME_DOCK_AREA,
        [c.uF.QUEST_HOME_HERO]: c.p9.QUEST_HOME_BANNER_DESKTOP,
        [c.uF.QUEST_HOME_HERO_SHELF]: c.p9.QUEST_HOME_BANNER_DESKTOP,
        [c.uF.QUEST_HOME_HERO_BANNER]: c.p9.QUEST_HOME_BANNER_DESKTOP,
        [c.uF.VIDEO_MODAL_MOBILE]: c.p9.VIDEO_MODAL_MOBILE,
    },
    h = new Set([c.uF.QUEST_HOME_HERO_SHELF]);
function I(e) {
    return A[e];
}
function p(e) {
    return {
        questId: (0, s.Yz)(e.creative),
        adCreativeId: (0, s.K2)(e.creative),
        adDecisionData: e.adDecisionData,
        adContext: e.adContext,
        metadataSealed: e.metadataSealed,
        trafficMetadataSealed: e.trafficMetadataSealed,
        provenanceMetadataSealed: e.provenanceMetadataSealed,
    };
}
let m = new Set([c.p9.VIDEO_MODAL_MOBILE]);
function g(e, t) {
    let n = (function (e, t) {
        if (!m.has(e) || null == t) return null;
        let n = d.A.getAdDecisionByPlacementAndAdCreativeId(e, t);
        return null != n ? p(n) : null;
    })(e, t);
    if (null != n) return n;
    let r = a.A.getAdDecisionsForPlacement(e),
        s = m.has(e) ? r.find((e) => e.creative?.type === i.p.BOUNTY && e.creative.bounty.id === t) : r[0];
    return null == s ? null : p(s);
}
n.d(
    t,
    {},
    {
        GR: function (e) {
            return null != e && null != e.completedAt && null == e.claimedAt;
        },
        Gp: function (e, t, n) {
            let i = I(e);
            if (null != i) {
                let { trafficMetadataSealed: e, questId: r } = g(i, n) ?? {};
                if (null != e && (null != n || r === t)) return e;
            }
            if (null != t) {
                let e = u.A.getQuest(t);
                return e?.trafficMetadataSealed;
            }
        },
        HN: I,
        Kc: function (e, t) {
            let n = I(t);
            if (null == n) return E.K3;
            let { adDecisionData: i, questId: r, adCreativeId: a } = g(n, e) ?? {};
            return null != i && (r === e || a === e || i.ad_id === e) ? i : E.K3;
        },
        L4: function (e, t) {
            let n = I(e);
            if (null == n) return;
            let i = g(n, t);
            if (null != i && (null == t || i.questId === t || i.adCreativeId === t)) return i.metadataSealed;
        },
        Oh: function (e) {
            return null != e && e.fetchedAt + e.ttlMillis >= Date.now();
        },
        RF: function (e, t) {
            o.A.captureException(e, { ...t, tags: { ...t?.tags, app_context: "quests" } });
        },
        ZG: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { dateStyle: "short" };
            return null == e ? "" : new Date(e).toLocaleDateString(l.default.locale, t);
        },
        gO: function (e, t) {
            if (!f(t)) return !1;
            let n = c.uF[t];
            return (0, r.Lt)(e.dismissedQuestContent, E.TY[n]);
        },
        if: function (e) {
            if (!(0, _.Ic)(e)) return !1;
            let t = Date.now() - 2592e6,
                n = new Date(e.config.expiresAt).valueOf();
            return null != e.config.expiresAt && !(n <= t);
        },
        s9: function (e, t) {
            let n = I(e);
            if (null != n) return g(n, t)?.provenanceMetadataSealed;
        },
        vZ: function (e, t) {
            let n = I(e);
            if (null != n) return g(n, t)?.adContext;
        },
        vc: function (e, t, n) {
            let i = Array.isArray(t) ? new Map(t.map((e) => [e.id, e])) : t,
                r = Array.isArray(n) ? new Map(n.map((e) => [e.id, e])) : n,
                a = i.get(e);
            if (null != a) return a;
            let s = r.get(e)?.replacementId;
            if (null != s) return i.get(s);
        },
        vy: f,
        xn: function (e, t) {
            if ((null != t && E.cY.has(t)) || (t === i.p.QUEST && h.has(e))) return !1;
            let n = I(e);
            return null != n && E.J6.has(n);
        },
    },
);
