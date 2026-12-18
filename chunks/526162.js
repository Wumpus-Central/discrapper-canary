var i = n(855986),
    r = n(73153),
    a = n(793943),
    s = n(145359),
    l = n(967535),
    o = n(287809),
    d = n(129230),
    u = n(927578),
    c = n(350972),
    _ = n(652215),
    E = n(49999),
    f = n(211824),
    A = n(682901);
let h = { client: { desktop: c.LW.DEFAULT, coachmarkImpressions: 0 } },
    I = !0;
function p(e) {
    return (0, l.z9)(e) && !(0, s.$X)(f.vB.APP_ICON);
}
function m(e) {
    return (0, l.z9)(e) && (0, s.$X)(f.vB.APP_ICON);
}
function g() {
    (I = !u.Ay.canUsePremiumAppIcons(o.default.getCurrentUser())) && !p(h.client.desktop) && T(S());
}
function T(e) {
    ((h.client.desktop = e),
        I ||
            m(e) ||
            d.default.track(_.HAw.APP_ICON_UPDATED, {
                icon_id: e,
                user_premium_tier: o.default.getCurrentUser()?.premiumType,
                icon_premium_tier: e !== c.LW.DEFAULT ? A.PremiumTypes.TIER_2 : null,
            }));
}
function S() {
    let e = h.client.committedDesktop ?? h.client.desktop;
    return p(e) ? e : c.LW.DEFAULT;
}
function N() {
    if (!I) {
        let e = h.client.committedDesktop ?? h.client.desktop;
        return h.client.desktop !== e && void (h.client.desktop = e);
    }
    let e = S();
    h.client = { desktop: e, committedDesktop: e, coachmarkImpressions: 2 };
}
class C extends i.Ay.PersistedStore {
    static displayName = "AppIconPersistedStoreState";
    static persistKey = "AppIconPersistedStoreState";
    initialize(e) {
        (null != e && (h = e), this.waitFor(o.default), this.syncWith([o.default], g));
    }
    get isUpsellPreview() {
        return I;
    }
    getState() {
        return h;
    }
    getCurrentDesktopIcon() {
        return h?.client?.desktop;
    }
    getCommittedDesktopIcon() {
        return I ? S() : (h.client.committedDesktop ?? h.client.desktop);
    }
    canKeepDesktopIconWithoutPremium(e) {
        return p(e);
    }
}
let O = new C(r.h, {
    APP_ICON_UPDATED: function (e) {
        let { id: t } = e;
        if (null == t) return !1;
        (I || null != h.client.committedDesktop || (h.client.committedDesktop = h.client.desktop),
            T(t),
            ((!I && !m(t)) || t === c.LW.DEFAULT || p(t)) && (h.client.committedDesktop = t));
    },
    APP_ICON_EDITOR_RESET: N,
    APP_ICON_TRACK_IMPRESSION: function (e) {
        let { markAsDismissed: t } = e;
        ((h.client.coachmarkImpressions += 1),
            h.client.coachmarkImpressions >= 2 && (t?.(E.i.UNKNOWN), N(), (0, a.Jp)()));
    },
    LOGOUT: function () {
        if (!I) return !1;
        h.client = { desktop: c.LW.DEFAULT, coachmarkImpressions: 2 };
    },
});
n.d(t, {}, { A: O });
