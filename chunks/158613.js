n.d(t, { aA: () => X, Z1: () => B, n1: () => w });
var a = n(477900),
    i = n(582128),
    s = n(574381),
    r = n(855986),
    l = n(506774),
    c = n(858899),
    d = n(805251),
    o = n(403581),
    u = n(793574),
    f = n(266665),
    b = n(176435),
    m = n(67762),
    p = n(125919),
    g = n(626584),
    h = n(945810),
    E = n(274303),
    N = n(778705),
    x = n(419954),
    A = n(274065),
    R = n(46653),
    _ = n(287809),
    v = n(474090),
    O = n(253400),
    C = n(780964);
let I = (0, h.mj)({
    name: "2026-11-phoenix-switch-entrypoint",
    kind: "user",
    defaultConfig: { enabled: !1, requiresNitro: !0 },
    variations: { 1: { enabled: !0, requiresNitro: !1 }, 2: { enabled: !0, requiresNitro: !0 } },
});
var T = n(8620),
    P = n(682901),
    y = n(425220),
    j = n(146587);
let M = "PhoenixClientSetting",
    S = new g.A("PhoenixClientSetting");
function U() {
    return (0, f.Ds)({ location: M }) && s.Av;
}
function L() {
    return null != (0, b.oD)(M);
}
function k(e) {
    return {
        enabled: (0, r.bG)([h.Bt], () => e && I.getConfig({ location: M }, { autoTrackExposure: !1 }).enabled, [e]),
        requiresNitro: (0, r.bG)(
            [h.Bt],
            () => e && I.getConfig({ location: M }, { autoTrackExposure: !1 }).requiresNitro,
            [e],
        ),
    };
}
function B() {
    let e,
        t = U(),
        n = (function (e) {
            let [t, n] = i.useState(T.l);
            return (
                i.useEffect(() => {
                    if (!e) return;
                    let t = !0,
                        a = 0,
                        i = async () => {
                            let e = (0, f.ki)() ? ++a : 0,
                                i = await (0, T.K)();
                            t && e === a && n(i);
                        };
                    i();
                    let s = (0, f.ki)() ? (0, p.mt)(i) : void 0;
                    return () => {
                        ((t = !1), s?.());
                    };
                }, [e]),
                e && t
            );
        })(t && O.Ay.canSwitchDistribution()),
        a = ((e = (0, b.Xh)()), (0, r.bG)([h.Bt, R.default, E.A], () => t && L(), [t, e])),
        { enabled: s } = k(t);
    return { available: n && !a && s, installed: n };
}
function w() {
    let { available: e, installed: t } = B();
    return (
        i.useEffect(() => {
            if (!t) return;
            let e = () => {
                L() || I.getConfig({ location: "PhoenixSetting" });
            };
            (e(), h.Bt.addChangeListener(e));
            let n = (0, b._S)(e);
            return () => {
                (h.Bt.removeChangeListener(e), n());
            };
        }, [t]),
        e
    );
}
function V() {
    return k(U()).requiresNitro;
}
function Y() {
    let e = V(),
        t = (0, r.bG)([_.default], () => (0, v.ki)(_.default.getCurrentUser(), P.PremiumTypes.TIER_2));
    return e && !t;
}
let D = {
        badgeType: A.Xi.STRONGLY_DISCOURAGED_CUSTOM,
        customBadge: (0, a.jsx)(d.E, { type: "early_access", variant: "premium", icon: o.NitroWheelIcon }),
    },
    G = { badgeType: A.Xi.COUNT, count: 0 },
    H = (0, x.Tf)(C.WebUserSettings.PHOENIX_CLIENT, {
        useTitle: () => j.intl.string(Y() ? y.default.y9iUhJ : y.default["zq7l/x"]),
        useSubtitle: () => j.intl.string(Y() ? y.default["4AA4MK"] : y.default.EbZ9Ec),
        useLabel: () => j.intl.string(Y() ? y.default.SdwcaZ : y.default.vVxb4Y),
        useVariant: () => (Y() ? "expressive" : "primary"),
        useSearchTerms: () => [j.intl.string(y.default["3uRAgZ"])],
        onClick: function () {
            let { requiresNitro: e } = I.getConfig({ location: M }, { autoTrackExposure: !1 });
            e && !(0, v.ki)(_.default.getCurrentUser(), P.PremiumTypes.TIER_2)
                ? (0, N.A)({ subscriptionTier: P.pe.TIER_2, analyticsLocations: [u.A.USER_SETTINGS] })
                : (async function () {
                      try {
                          l.w.set("phoenix_welcome_pending", "1");
                      } catch (e) {
                          S.warn("Could not mark the Phoenix welcome as pending", e);
                      }
                      try {
                          let e = await (0, m.$)({ retry: !0 });
                          if ("started" === e || "busy" === e) return;
                      } catch (e) {
                          S.warn("Phoenix switch request failed", e);
                      }
                      (0, c.P0)({ text: j.intl.string(y.default["BdA1/h"]), variant: "critical" });
                  })();
        },
    }),
    X = (0, x.zZ)(C.WebUserSettings.PHOENIX_CATEGORY, {
        useTitle: () => j.intl.string(y.default["3uRAgZ"]),
        useSubtitle: () => j.intl.string(y.default.Ej7Ybg),
        usePersistentBadge: function () {
            return V() ? D : G;
        },
        buildLayout: () => [H],
    });
