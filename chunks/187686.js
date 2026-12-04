(s.r(e), s.d(e, { default: () => q }));
var n = s(477900),
    i = s(582128),
    l = s(855986),
    r = s(417098),
    a = s(834730),
    c = s(683071),
    u = s(192308),
    o = s(73153),
    E = s(830215),
    d = s(277861),
    g = s(976860),
    x = s(46653),
    N = s(67521),
    f = s(207913),
    h = s(462714),
    p = s(645769),
    j = s(37380),
    S = s(239093),
    A = s(652215),
    R = s(792996),
    _ = s(400514);
function m() {
    return (0, l.bG)([f.A], () => f.A.getAgeCheckStatus()) === S.qN.VERIFIED
        ? null
        : (0, n.jsxs)(r.$T, {
              color: r.Hv.DANGER,
              className: _.aL,
              children: [
                  (0, n.jsx)(a.E, {
                      tag: "span",
                      color: "text-overlay-light",
                      variant: "body-md/normal",
                      children: R.intl.string(R.t["MG+Bzb"]),
                  }),
                  (0, n.jsx)(r.eC, {
                      noticeType: A.kqX.SAFETY_SUSPENDED_USER_WARNING,
                      href: S.d$.WARNING_SYSTEM_HELPCENTER_LINK,
                      children: (0, n.jsx)(a.E, {
                          variant: "body-md/normal",
                          color: "text-overlay-light",
                          children: R.intl.string(R.t["9JceHN"]),
                      }),
                  }),
              ],
          });
}
function I() {
    E.A.closeSuspendedUser();
}
function b() {
    N.A.openV2("");
}
function k() {
    (0, d.Vq)();
}
function U() {
    return (0, n.jsx)(c.w, {
        type: "critical",
        message: R.intl.string(R.t.dqbMbn),
        role: "alert",
        action: { text: R.intl.string(R.t.IcA9iD), onClick: b },
    });
}
function y() {
    let t = (0, l.bG)([f.A], () => f.A.getIsExpressiveModalV2Enabled());
    return (0, n.jsx)(c.w, { type: "info", message: R.intl.string(t ? R.t.PU8nMu : R.t["nhhy/R"]), role: "status" });
}
function D() {
    let { methods: t, loading: e } = (function () {
        let [t, e] = i.useState({ methods: null, loading: !0 });
        return (
            i.useEffect(() => {
                let t = !1;
                return (
                    (0, p.X)()
                        .then((t) => (0, h.Y)(t.methods))
                        .then((s) => {
                            t || e({ methods: s, loading: !1 });
                        })
                        .catch(() => {
                            t || e({ methods: null, loading: !1 });
                        }),
                    () => {
                        t = !0;
                    }
                );
            }, []),
            t
        );
    })();
    return e
        ? (0, n.jsx)(y, {})
        : null == t || 0 === t.length
          ? (0, n.jsx)(c.w, {
                type: "critical",
                message: R.intl.string(R.t.VTgFYh),
                role: "alert",
                action: { text: R.intl.string(R.t.NkTGsC), onClick: k },
            })
          : (0, n.jsx)(U, {});
}
function G() {
    return (0, n.jsx)(c.w, {
        type: "critical",
        message: R.intl.string(R.t.rL1kLX),
        role: "alert",
        action: { text: R.intl.string(R.t["SrY+jH"]), onClick: I },
    });
}
function T(t) {
    let {} = t,
        e = (0, l.bG)([f.A], () => f.A.getAgeCheckStatus());
    return e === S.qN.NONE
        ? null
        : e === S.qN.SUCCESS
          ? (0, n.jsx)(c.w, {
                type: "success",
                message: R.intl.format(R.t.maZDL6, { login: "/login" }),
                role: "status",
            })
          : e === S.qN.VERIFIED
            ? (0, n.jsx)(c.w, {
                  type: "success",
                  message: R.intl.string(R.t["2Qe65J"]),
                  role: "status",
                  action: { text: R.intl.string(R.t["2jvQ6K"]), onClick: I },
              })
            : e === S.qN.VERIFIED_OTHER_VIOLATIONS_REMAIN
              ? (0, n.jsx)(c.w, { type: "success", message: R.intl.string(R.t.Ie7p1Q), role: "status" })
              : e === S.qN.ERROR
                ? (0, n.jsx)(c.w, { type: "critical", message: R.intl.string(R.t["4sILBU"]), role: "alert" })
                : e === S.qN.FAILURE
                  ? (0, n.jsx)(c.w, { type: "critical", message: R.intl.string(R.t["40R63o"]), role: "alert" })
                  : e === S.qN.UNDERAGE
                    ? (0, n.jsx)(U, {})
                    : e === S.qN.UNDERAGE_MANUAL_REVIEW
                      ? (0, n.jsx)(D, {})
                      : (0, n.jsx)(y, {});
}
function C() {
    let t = (0, l.bG)([x.default], () => x.default.isSuspendedUserTokenExpired());
    return (0, n.jsxs)("div", {
        className: _.$$,
        children: [t ? (0, n.jsx)(G, {}) : (0, n.jsx)(T, {}), (0, n.jsx)(j.A, {})],
    });
}
function q() {
    let t = (0, l.bG)([x.default], () => x.default.getSuspendedUserToken()),
        e = (0, l.bG)([x.default], () => x.default.isSuspendedUserTokenExpired());
    return (
        i.useEffect(() => {
            e && (0, u.s7)();
        }, [e]),
        i.useEffect(() => {
            function t() {
                (0, u.s7)();
            }
            return (
                o.h.subscribe("SUSPENDED_USER_TOKEN_EXPIRED", t),
                () => {
                    o.h.unsubscribe("SUSPENDED_USER_TOKEN_EXPIRED", t);
                }
            );
        }, []),
        null == t && (0, g.pX)(A.BVt.LOGIN, { source: "suspended_user_safety_hub_page" }),
        (0, n.jsxs)("div", { className: _.kL, children: [(0, n.jsx)(m, {}), (0, n.jsx)(C, {})] })
    );
}
