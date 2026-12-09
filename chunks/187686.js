(s.r(e), s.d(e, { default: () => q }));
var n = s(477900),
    i = s(582128),
    r = s(855986),
    l = s(417098),
    c = s(834730),
    a = s(683071),
    u = s(192308),
    o = s(73153),
    E = s(830215),
    d = s(277861),
    g = s(976860),
    N = s(46653),
    x = s(67521),
    f = s(207913),
    p = s(462714),
    h = s(645769),
    j = s(37380),
    S = s(239093),
    _ = s(652215),
    m = s(792996),
    R = s(400514);
function A() {
    return (0, r.bG)([f.A], () => f.A.getAgeCheckStatus()) === S.qN.VERIFIED
        ? null
        : (0, n.jsxs)(l.$T, {
              color: l.Hv.DANGER,
              className: R.aL,
              children: [
                  (0, n.jsx)(c.E, {
                      tag: "span",
                      color: "text-overlay-light",
                      variant: "body-md/normal",
                      children: m.intl.string(m.t["MG+Bzb"]),
                  }),
                  (0, n.jsx)(l.eC, {
                      noticeType: _.kqX.SAFETY_SUSPENDED_USER_WARNING,
                      href: S.d$.WARNING_SYSTEM_HELPCENTER_LINK,
                      children: (0, n.jsx)(c.E, {
                          variant: "body-md/normal",
                          color: "text-overlay-light",
                          children: m.intl.string(m.t["9JceHN"]),
                      }),
                  }),
              ],
          });
}
function I() {
    E.A.closeSuspendedUser();
}
function b() {
    x.A.openV2("");
}
function k() {
    (0, d.Vq)();
}
function U() {
    return (0, n.jsx)(a.w, {
        type: "critical",
        message: m.intl.string(m.t.dqbMbn),
        role: "alert",
        action: { text: m.intl.string(m.t.IcA9iD), onClick: b },
    });
}
function D() {
    return (0, n.jsx)(a.w, { type: "info", message: m.intl.string(m.t.PU8nMu), role: "status" });
}
function y() {
    let { methods: t, loading: e } = (function () {
        let [t, e] = i.useState({ methods: null, loading: !0 });
        return (
            i.useEffect(() => {
                let t = !1;
                return (
                    (0, h.X)()
                        .then((t) => (0, p.Y)(t.methods))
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
        ? (0, n.jsx)(D, {})
        : null == t || 0 === t.length
          ? (0, n.jsx)(a.w, {
                type: "critical",
                message: m.intl.string(m.t.VTgFYh),
                role: "alert",
                action: { text: m.intl.string(m.t.NkTGsC), onClick: k },
            })
          : (0, n.jsx)(U, {});
}
function T() {
    return (0, n.jsx)(a.w, {
        type: "critical",
        message: m.intl.string(m.t.rL1kLX),
        role: "alert",
        action: { text: m.intl.string(m.t["SrY+jH"]), onClick: I },
    });
}
function C(t) {
    let {} = t,
        e = (0, r.bG)([f.A], () => f.A.getAgeCheckStatus());
    return e === S.qN.NONE
        ? null
        : e === S.qN.SUCCESS
          ? (0, n.jsx)(a.w, {
                type: "success",
                message: m.intl.format(m.t.maZDL6, { login: "/login" }),
                role: "status",
            })
          : e === S.qN.VERIFIED
            ? (0, n.jsx)(a.w, {
                  type: "success",
                  message: m.intl.string(m.t["2Qe65J"]),
                  role: "status",
                  action: { text: m.intl.string(m.t["2jvQ6K"]), onClick: I },
              })
            : e === S.qN.VERIFIED_OTHER_VIOLATIONS_REMAIN
              ? (0, n.jsx)(a.w, { type: "success", message: m.intl.string(m.t.Ie7p1Q), role: "status" })
              : e === S.qN.ERROR
                ? (0, n.jsx)(a.w, { type: "critical", message: m.intl.string(m.t["4sILBU"]), role: "alert" })
                : e === S.qN.FAILURE
                  ? (0, n.jsx)(a.w, { type: "critical", message: m.intl.string(m.t["40R63o"]), role: "alert" })
                  : e === S.qN.UNDERAGE
                    ? (0, n.jsx)(U, {})
                    : e === S.qN.UNDERAGE_MANUAL_REVIEW
                      ? (0, n.jsx)(y, {})
                      : (0, n.jsx)(D, {});
}
function G() {
    let t = (0, r.bG)([N.default], () => N.default.isSuspendedUserTokenExpired());
    return (0, n.jsxs)("div", {
        className: R.$$,
        children: [t ? (0, n.jsx)(T, {}) : (0, n.jsx)(C, {}), (0, n.jsx)(j.A, {})],
    });
}
function q() {
    let t = (0, r.bG)([N.default], () => N.default.getSuspendedUserToken()),
        e = (0, r.bG)([N.default], () => N.default.isSuspendedUserTokenExpired());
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
        null == t && (0, g.pX)(_.BVt.LOGIN, { source: "suspended_user_safety_hub_page" }),
        (0, n.jsxs)("div", { className: R.kL, children: [(0, n.jsx)(A, {}), (0, n.jsx)(G, {})] })
    );
}
