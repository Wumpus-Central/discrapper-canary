n.d(t, { Ay: () => c });
var i = n(582128),
    r = n(855986);
let a = new (n(611599).Vy)("ApexExperiment");
var s = n(80703),
    l = n(46653),
    o = n(403362),
    d = n(598476),
    u = n(319771);
function c(e) {
    return (function (e, t, n, s) {
        let l,
            { name: o, kind: d, variations: u, defaultConfig: c } = e;
        t.registerExperiment(e);
        let _ = null;
        function E(e) {
            return null == e
                ? null
                : (e !== l &&
                      ((l = e),
                      (_ = (function (e) {
                          let t = u[e.variantId] ?? c;
                          if ("function" != typeof t) return t;
                          if (null == e.config) return c;
                          try {
                              return t(e.config);
                          } catch (e) {
                              return (a.error(`Failed to parse dynamic config for experiment ${o}`, e), null);
                          }
                      })(e))),
                  _);
        }
        return {
            definition: e,
            useConfig: function (e, n) {
                let a = s(d, e),
                    l = s("user", e),
                    [u, _] = (0, r.yK)([t], () => t.getConfigEvaluationAndAssignment(d, a, o, l), [a, l]),
                    f = _?.variantId,
                    A = _?.trackedVariantId ?? f,
                    h = _?.revision,
                    I = _?.isOverride,
                    p = _?.exposureTrackingEnabled,
                    m = _?.useAsEligibility,
                    g = E(_),
                    T = null == g,
                    S = n?.autoTrackExposure !== !1;
                return ((0, i.useEffect)(() => {
                    (T || !0 === m || t.onConfigApplied(d, a, o),
                        S &&
                            null != u &&
                            null != A &&
                            null != h &&
                            !1 === I &&
                            !0 === p &&
                            !0 !== m &&
                            !T &&
                            t.trackExperimentExposure(u, o, e.location, d, h, A, a));
                }, [S, a, u, A, h, e.location, I, p, m, T]),
                null == f || !0 === m || null == g)
                    ? c
                    : g;
            },
            getConfig: function (e, i) {
                let r = n(d, e),
                    a = "guild" === d ? n("user", { location: e.location }) : void 0,
                    [s, l] = t.getConfigEvaluationAndAssignment(d, r, o, a),
                    u = l?.variantId,
                    _ = l?.trackedVariantId ?? u,
                    f = l?.revision,
                    A = l?.isOverride,
                    h = l?.exposureTrackingEnabled,
                    I = l?.useAsEligibility,
                    p = E(l);
                return (null != p && !0 !== I && t.onConfigApplied(d, r, o),
                i?.autoTrackExposure !== !1 &&
                    null != s &&
                    null != _ &&
                    null != f &&
                    !1 === A &&
                    !0 === h &&
                    !0 !== I &&
                    null != p &&
                    t.trackExperimentExposure(s, o, e.location, d, f, _, r),
                null == u || !0 === I || null == p)
                    ? c
                    : p;
            },
        };
    })(e, d.A, u.c, _);
}
function _(e, t) {
    let [n, i] = (0, r.yK)([l.default], () => [l.default.getId(), l.default.getInstallationForTracking()]);
    switch (e) {
        case "guild":
            return t.guildId;
        case "user":
            return n;
        case "installation":
            return (0, s.v)(i) ?? "";
        default:
            (0, o.xb)(e);
    }
}
