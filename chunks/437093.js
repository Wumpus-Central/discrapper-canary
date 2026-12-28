n.d(t, { A: () => P });
var r = n(477900),
    o = n(582128),
    a = n(855986),
    i = n(834730),
    l = n(534514),
    s = n(43990),
    _ = n(509434),
    c = n(866665),
    d = n(808666),
    u = n(765379),
    p = n(672979),
    m = n(587895),
    g = n(325158),
    h = n(662010),
    x = n(623671),
    f = n(770689),
    C = n(53257),
    v = n(946356),
    b = n(282197),
    A = n(351638),
    I = n(753713),
    y = n(421682),
    k = n(998218),
    w = n(802905),
    S = n(754027),
    T = n(580342),
    L = n(260498),
    j = n(951178),
    E = n(29630),
    D = n(73153),
    R = n(165610),
    N = n(917550),
    B = n(215380),
    G = n(146587),
    W = n(281538);
function P(e) {
    let { projectId: t, user: n, activity: P, isSelf: M, previewApplicationId: O, previewFrameId: F, onClose: Q } = e;
    (0, T.A)(t);
    let [q, U] = o.useState(!1),
        X = (0, a.bG)([L.Ay], () => L.Ay.getProject(t), [t]),
        H = O ?? X?.preview_application_id ?? X?.application_id ?? null,
        V = (0, a.bG)([m.A], () => (null != H ? m.A.getApplication(H) : void 0), [H]),
        K = (0, a.bG)([w.A], () => w.A.isPaused(t), [t]),
        z = null != H ? (0, S.NB)(H) : void 0,
        J = F ?? z?.id ?? null,
        Z = !K && null != H && null != J,
        Y = (0, f.A)(P),
        { largeImage: $, smallImage: ee } = (0, g.XN)(P, V, "user_profile_activity_card"),
        et = (0, E.XC)(P),
        en = (0, E.iA)(P),
        er = (0, E.aw)(P),
        eo = P.buttons ?? [],
        ea = (0, E.Gn)(P),
        ei = (0, p.A)(P),
        el = ei ? P.name : (P.details ?? P.name),
        es = ei ? void 0 : P.details_url,
        e_ = ei ? P.details : P.state,
        ec = ei ? P.details_url : P.state_url,
        ed = ei ? P.state : P.assets?.large_text,
        eu = ei ? P.state_url : P.assets?.large_url,
        ep = ei && !(0, u.A)(P) && null != P.party,
        em = G.intl.string(null != X && (0, j.pL)(X) ? B.default.IFjh8n : B.default.Dr7eiy),
        eg = o.useCallback(() => {
            null != H &&
                null != en &&
                (function (e) {
                    let { applicationId: t, secret: n, frameId: r } = e,
                        o = (0, S.Rc)(t),
                        a = r ?? ((0, R.x1)(o) ? o.id : null);
                    return (
                        null != a &&
                        (D.h.dispatch({
                            type: "ACTIVITY_JOIN",
                            applicationId: t,
                            parentApplicationId: null,
                            frameId: a,
                            secret: n,
                            intent: N.W.PLAY,
                            embedded: !0,
                        }),
                        !0)
                    );
                })({ applicationId: H, secret: en, frameId: J }) &&
                (U(!0), Q?.());
        }, [en, Q, H, J]);
    return (0, r.jsx)("article", {
        "aria-label": G.intl.string(B.default.zqACp5),
        children: (0, r.jsxs)(v.A.Overlay, {
            className: W.Nr,
            children: [
                (0, r.jsx)(A.A, {
                    text: Y.text,
                    tags: (0, r.jsx)(i.E, {
                        tag: "span",
                        variant: "body-xs/medium",
                        color: "text-muted",
                        className: W.jv,
                        children: G.intl.string(B.default["2T2jB8"]),
                    }),
                }),
                (0, r.jsxs)("div", {
                    className: W.Qs,
                    children: [
                        (0, r.jsx)(x.d, { image: $, smallImage: ee, size: x.w.SIZE_60, className: W.Sl }),
                        (0, r.jsxs)("div", {
                            className: W.zH,
                            children: [
                                (0, r.jsxs)("div", {
                                    className: W.er,
                                    children: [
                                        (0, r.jsx)(h.O, {
                                            href: es,
                                            children: (0, r.jsx)(l.D, {
                                                variant: "heading-xs/semibold",
                                                color: "text-strong",
                                                lineClamp: 1,
                                                children: el,
                                            }),
                                        }),
                                        null != e_ && "" !== e_
                                            ? (0, r.jsx)(h.O, {
                                                  href: ec,
                                                  children: (0, r.jsx)(i.E, {
                                                      variant: "body-xs/normal",
                                                      color: "text-default",
                                                      lineClamp: 1,
                                                      children: e_,
                                                  }),
                                              })
                                            : null,
                                        ep || ((null == ed || "" === ed) && null == et)
                                            ? null
                                            : (0, r.jsxs)("div", {
                                                  className: W.G1,
                                                  children: [
                                                      null != ed && "" !== ed
                                                          ? (0, r.jsx)(h.O, {
                                                                href: eu,
                                                                children: (0, r.jsx)(i.E, {
                                                                    variant: "body-xs/normal",
                                                                    color: "text-subtle",
                                                                    lineClamp: 1,
                                                                    children: ed,
                                                                }),
                                                            })
                                                          : null,
                                                      null != et
                                                          ? (0, r.jsx)(i.E, {
                                                                variant: "body-xs/normal",
                                                                color: "text-subtle",
                                                                lineClamp: 1,
                                                                children: et,
                                                            })
                                                          : null,
                                                  ],
                                              }),
                                    ],
                                }),
                                (0, r.jsx)(b.A, { user: n, activity: P, className: W.jp }),
                            ],
                        }),
                    ],
                }),
                (0, C.A)(P) ? (0, r.jsx)(I.A, { start: P.timestamps.start, end: P.timestamps.end }) : null,
                eo.length > 0
                    ? (0, r.jsx)("div", {
                          className: W.o1,
                          children: eo.map((e, t) => {
                              let n = ea[t];
                              return (0, r.jsx)(
                                  s.$,
                                  {
                                      variant: "secondary",
                                      size: "sm",
                                      fullWidth: !0,
                                      text: e,
                                      icon: null != n ? _.LinkExternalSmallIcon : void 0,
                                      iconPosition: "end",
                                      onClick: () =>
                                          (function (e) {
                                              if (null == e) return;
                                              let t = k.A.safeParseWithQuery(e);
                                              t?.protocol != null &&
                                                  t?.hostname != null &&
                                                  (0, y.h)({ href: k.A.format(t), trusted: !1 });
                                          })(n),
                                  },
                                  `${t}:${e}`,
                              );
                          }),
                      })
                    : er
                      ? (0, r.jsx)("div", {
                            className: W.o1,
                            children: M
                                ? (0, r.jsx)(c.m, {
                                      text: G.intl.string(B.default.zzvhcG),
                                      position: "top",
                                      asContainer: !0,
                                      ariaHidden: !0,
                                      children: (0, r.jsx)(s.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          fullWidth: !0,
                                          icon: d.DoorEnterIcon,
                                          text: G.intl.string(B.default.RCAaRG),
                                          disabled: !0,
                                      }),
                                  })
                                : null != en
                                  ? (0, r.jsx)(c.m, {
                                        text: Z ? null : G.intl.string(B.default.WWGzqz),
                                        position: "top",
                                        asContainer: !Z,
                                        ariaHidden: !0,
                                        children: (0, r.jsx)(s.$, {
                                            variant: "primary",
                                            size: "sm",
                                            fullWidth: !0,
                                            icon: d.DoorEnterIcon,
                                            text: G.intl.string(q ? B.default.MqK4L0 : B.default.RCAaRG),
                                            disabled: !Z,
                                            onClick: eg,
                                        }),
                                    })
                                  : null,
                        })
                      : null,
                (0, r.jsx)(i.E, { variant: "body-xs/normal", color: "text-muted", children: em }),
            ],
        }),
    });
}
