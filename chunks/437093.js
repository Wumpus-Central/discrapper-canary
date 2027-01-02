l.d(t, { A: () => k });
var n = l(477900),
    i = l(582128),
    r = l(855986),
    a = l(834730),
    s = l(534514),
    u = l(43990),
    o = l(509434),
    d = l(866665),
    c = l(808666),
    f = l(765379),
    m = l(672979),
    p = l(587895),
    A = l(325158),
    x = l(662010),
    h = l(623671),
    g = l(770689),
    v = l(53257),
    j = l(946356),
    I = l(282197),
    y = l(351638),
    b = l(753713),
    N = l(421682),
    E = l(998218),
    C = l(802905),
    _ = l(754027),
    R = l(580342),
    T = l(260498),
    O = l(951178),
    P = l(29630),
    S = l(73153),
    w = l(165610),
    G = l(917550),
    M = l(215380),
    z = l(146587),
    U = l(281538);
function k(e) {
    let { projectId: t, user: l, activity: k, isSelf: L, previewApplicationId: D, previewFrameId: W, onClose: $ } = e;
    (0, R.A)(t);
    let [V, F] = i.useState(!1),
        J = (0, r.bG)([T.Ay], () => T.Ay.getProject(t), [t]),
        H = D ?? J?.preview_application_id ?? J?.application_id ?? null,
        q = (0, r.bG)([p.A], () => (null != H ? p.A.getApplication(H) : void 0), [H]),
        B = (0, r.bG)([C.A], () => C.A.isPaused(t), [t]),
        K = null != H ? (0, _.NB)(H) : void 0,
        X = W ?? K?.id ?? null,
        Y = !B && null != H && null != X,
        Z = (0, g.A)(k),
        { largeImage: Q, smallImage: ee } = (0, A.XN)(k, q, "user_profile_activity_card"),
        et = (0, P.XC)(k),
        el = (0, P.iA)(k),
        en = (0, P.aw)(k),
        ei = k.buttons ?? [],
        er = (0, P.Gn)(k),
        ea = (0, m.A)(k),
        es = ea ? k.name : (k.details ?? k.name),
        eu = ea ? void 0 : k.details_url,
        eo = ea ? k.details : k.state,
        ed = ea ? k.details_url : k.state_url,
        ec = ea ? k.state : k.assets?.large_text,
        ef = ea ? k.state_url : k.assets?.large_url,
        em = ea && !(0, f.A)(k) && null != k.party,
        ep = z.intl.string(null != J && (0, O.pL)(J) ? M.default.IFjh8n : M.default.Dr7eiy),
        eA = i.useCallback(() => {
            null != H &&
                null != el &&
                (function (e) {
                    let { applicationId: t, secret: l, frameId: n } = e,
                        i = (0, _.Rc)(t),
                        r = n ?? ((0, w.x1)(i) ? i.id : null);
                    return (
                        null != r &&
                        (S.h.dispatch({
                            type: "ACTIVITY_JOIN",
                            applicationId: t,
                            parentApplicationId: null,
                            frameId: r,
                            secret: l,
                            intent: G.W.PLAY,
                            embedded: !0,
                        }),
                        !0)
                    );
                })({ applicationId: H, secret: el, frameId: X }) &&
                (F(!0), $?.());
        }, [el, $, H, X]);
    return (0, n.jsx)("article", {
        "aria-label": z.intl.string(M.default.zqACp5),
        children: (0, n.jsxs)(j.A.Overlay, {
            className: U.Nr,
            children: [
                (0, n.jsx)(y.A, {
                    text: Z.text,
                    tags: (0, n.jsx)(a.E, {
                        tag: "span",
                        variant: "body-xs/medium",
                        color: "text-muted",
                        className: U.jv,
                        children: z.intl.string(M.default["2T2jB8"]),
                    }),
                }),
                (0, n.jsxs)("div", {
                    className: U.Qs,
                    children: [
                        (0, n.jsx)(h.d, { image: Q, smallImage: ee, size: h.w.SIZE_60, className: U.Sl }),
                        (0, n.jsxs)("div", {
                            className: U.zH,
                            children: [
                                (0, n.jsxs)("div", {
                                    className: U.er,
                                    children: [
                                        (0, n.jsx)(x.O, {
                                            href: eu,
                                            children: (0, n.jsx)(s.D, {
                                                variant: "heading-xs/semibold",
                                                color: "text-strong",
                                                lineClamp: 1,
                                                children: es,
                                            }),
                                        }),
                                        null != eo && "" !== eo
                                            ? (0, n.jsx)(x.O, {
                                                  href: ed,
                                                  children: (0, n.jsx)(a.E, {
                                                      variant: "body-xs/normal",
                                                      color: "text-default",
                                                      lineClamp: 1,
                                                      children: eo,
                                                  }),
                                              })
                                            : null,
                                        em || ((null == ec || "" === ec) && null == et)
                                            ? null
                                            : (0, n.jsxs)("div", {
                                                  className: U.G1,
                                                  children: [
                                                      null != ec && "" !== ec
                                                          ? (0, n.jsx)(x.O, {
                                                                href: ef,
                                                                children: (0, n.jsx)(a.E, {
                                                                    variant: "body-xs/normal",
                                                                    color: "text-subtle",
                                                                    lineClamp: 1,
                                                                    children: ec,
                                                                }),
                                                            })
                                                          : null,
                                                      null != et
                                                          ? (0, n.jsx)(a.E, {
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
                                (0, n.jsx)(I.A, { user: l, activity: k, className: U.jp }),
                            ],
                        }),
                    ],
                }),
                (0, v.A)(k) ? (0, n.jsx)(b.A, { start: k.timestamps.start, end: k.timestamps.end }) : null,
                ei.length > 0
                    ? (0, n.jsx)("div", {
                          className: U.o1,
                          children: ei.map((e, t) => {
                              let l = er[t];
                              return (0, n.jsx)(
                                  u.$,
                                  {
                                      variant: "secondary",
                                      size: "sm",
                                      fullWidth: !0,
                                      text: e,
                                      icon: null != l ? o.LinkExternalSmallIcon : void 0,
                                      iconPosition: "end",
                                      onClick: () =>
                                          (function (e) {
                                              if (null == e) return;
                                              let t = E.A.safeParseWithQuery(e);
                                              t?.protocol != null &&
                                                  t?.hostname != null &&
                                                  (0, N.h)({ href: E.A.format(t), trusted: !1 });
                                          })(l),
                                  },
                                  `${t}:${e}`,
                              );
                          }),
                      })
                    : en
                      ? (0, n.jsx)("div", {
                            className: U.o1,
                            children: L
                                ? (0, n.jsx)(d.m, {
                                      text: z.intl.string(M.default.zzvhcG),
                                      position: "top",
                                      asContainer: !0,
                                      ariaHidden: !0,
                                      children: (0, n.jsx)(u.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          fullWidth: !0,
                                          icon: c.DoorEnterIcon,
                                          text: z.intl.string(M.default.RCAaRG),
                                          disabled: !0,
                                      }),
                                  })
                                : null != el
                                  ? (0, n.jsx)(d.m, {
                                        text: Y ? null : z.intl.string(M.default.y6yM5N),
                                        position: "top",
                                        asContainer: !Y,
                                        ariaHidden: !0,
                                        children: (0, n.jsx)(u.$, {
                                            variant: "primary",
                                            size: "sm",
                                            fullWidth: !0,
                                            icon: c.DoorEnterIcon,
                                            text: z.intl.string(V ? M.default.MqK4L0 : M.default.RCAaRG),
                                            disabled: !Y,
                                            onClick: eA,
                                        }),
                                    })
                                  : null,
                        })
                      : null,
                (0, n.jsx)(a.E, { variant: "body-xs/normal", color: "text-muted", children: ep }),
            ],
        }),
    });
}
