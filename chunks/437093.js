l.d(t, { A: () => $ });
var n = l(477900),
    r = l(582128),
    i = l(855986),
    a = l(834730),
    s = l(534514),
    u = l(43990),
    d = l(509434),
    o = l(866665),
    c = l(808666),
    f = l(765379),
    p = l(672979),
    m = l(587895),
    A = l(325158),
    g = l(662010),
    h = l(623671),
    x = l(770689),
    v = l(53257),
    j = l(946356),
    y = l(282197),
    I = l(351638),
    b = l(753713),
    _ = l(421682),
    C = l(998218),
    E = l(802905),
    P = l(754027),
    N = l(580342),
    S = l(260498),
    T = l(951178),
    R = l(29630),
    O = l(73153),
    U = l(165610),
    w = l(917550),
    G = l(215380),
    M = l(146587),
    z = l(281538);
function $(e) {
    let { projectId: t, user: l, activity: $, isSelf: L, previewApplicationId: k, previewFrameId: D, onClose: K } = e;
    (0, N.A)(t);
    let [W, F] = r.useState(!1),
        J = (0, i.bG)([S.Ay], () => S.Ay.getProject(t), [t]),
        Y = k ?? J?.preview_application_id ?? J?.application_id ?? null,
        q = (0, i.bG)([m.A], () => (null != Y ? m.A.getApplication(Y) : void 0), [Y]),
        H = (0, i.bG)([E.A], () => E.A.isPaused(t), [t]),
        V = null != Y ? (0, P.NB)(Y) : void 0,
        X = D ?? V?.id ?? null,
        Z = !H && null != Y && null != X,
        B = (0, x.A)($),
        { largeImage: Q, smallImage: ee } = (0, A.XN)($, q, "user_profile_activity_card"),
        et = (0, R.XC)($),
        el = (0, R.iA)($),
        en = (0, R.aw)($),
        er = $.buttons ?? [],
        ei = (0, R.Gn)($),
        ea = (0, p.A)($),
        es = ea ? $.name : ($.details ?? $.name),
        eu = ea ? void 0 : $.details_url,
        ed = ea ? $.details : $.state,
        eo = ea ? $.details_url : $.state_url,
        ec = ea ? $.state : $.assets?.large_text,
        ef = ea ? $.state_url : $.assets?.large_url,
        ep = ea && !(0, f.A)($) && null != $.party,
        em = M.intl.string(null != J && (0, T.pL)(J) ? G.default.IFjh8n : G.default.Dr7eiy),
        eA = r.useCallback(() => {
            null != Y &&
                null != el &&
                (function (e) {
                    let { applicationId: t, secret: l, frameId: n } = e,
                        r = (0, P.Rc)(t),
                        i = n ?? ((0, U.x1)(r) ? r.id : null);
                    return (
                        null != i &&
                        (O.h.dispatch({
                            type: "ACTIVITY_JOIN",
                            applicationId: t,
                            parentApplicationId: null,
                            frameId: i,
                            secret: l,
                            intent: w.W.PLAY,
                            embedded: !0,
                        }),
                        !0)
                    );
                })({ applicationId: Y, secret: el, frameId: X }) &&
                (F(!0), K?.());
        }, [el, K, Y, X]);
    return (0, n.jsx)("article", {
        "aria-label": M.intl.string(G.default.zqACp5),
        children: (0, n.jsxs)(j.A.Overlay, {
            className: z.Nr,
            children: [
                (0, n.jsx)(I.A, {
                    text: B.text,
                    tags: (0, n.jsx)(a.E, {
                        tag: "span",
                        variant: "body-xs/medium",
                        color: "text-muted",
                        className: z.jv,
                        children: M.intl.string(G.default["2T2jB8"]),
                    }),
                }),
                (0, n.jsxs)("div", {
                    className: z.Qs,
                    children: [
                        (0, n.jsx)(h.d, { image: Q, smallImage: ee, size: h.w.SIZE_60, className: z.Sl }),
                        (0, n.jsxs)("div", {
                            className: z.zH,
                            children: [
                                (0, n.jsxs)("div", {
                                    className: z.er,
                                    children: [
                                        (0, n.jsx)(g.O, {
                                            href: eu,
                                            children: (0, n.jsx)(s.D, {
                                                variant: "heading-xs/semibold",
                                                color: "text-strong",
                                                lineClamp: 1,
                                                children: es,
                                            }),
                                        }),
                                        null != ed && "" !== ed
                                            ? (0, n.jsx)(g.O, {
                                                  href: eo,
                                                  children: (0, n.jsx)(a.E, {
                                                      variant: "body-xs/normal",
                                                      color: "text-default",
                                                      lineClamp: 1,
                                                      children: ed,
                                                  }),
                                              })
                                            : null,
                                        ep || ((null == ec || "" === ec) && null == et)
                                            ? null
                                            : (0, n.jsxs)("div", {
                                                  className: z.G1,
                                                  children: [
                                                      null != ec && "" !== ec
                                                          ? (0, n.jsx)(g.O, {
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
                                (0, n.jsx)(y.A, { user: l, activity: $, className: z.jp }),
                            ],
                        }),
                    ],
                }),
                (0, v.A)($) ? (0, n.jsx)(b.A, { start: $.timestamps.start, end: $.timestamps.end }) : null,
                er.length > 0
                    ? (0, n.jsx)("div", {
                          className: z.o1,
                          children: er.map((e, t) => {
                              let l = ei[t];
                              return (0, n.jsx)(
                                  u.$,
                                  {
                                      variant: "secondary",
                                      size: "sm",
                                      fullWidth: !0,
                                      text: e,
                                      icon: null != l ? d.LinkExternalSmallIcon : void 0,
                                      iconPosition: "end",
                                      onClick: () =>
                                          (function (e) {
                                              if (null == e) return;
                                              let t = C.A.safeParseWithQuery(e);
                                              t?.protocol != null &&
                                                  t?.hostname != null &&
                                                  (0, _.h)({ href: C.A.format(t), trusted: !1 });
                                          })(l),
                                  },
                                  `${t}:${e}`,
                              );
                          }),
                      })
                    : en
                      ? (0, n.jsx)("div", {
                            className: z.o1,
                            children: L
                                ? (0, n.jsx)(o.m, {
                                      text: M.intl.string(G.default.zzvhcG),
                                      position: "top",
                                      asContainer: !0,
                                      ariaHidden: !0,
                                      children: (0, n.jsx)(u.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          fullWidth: !0,
                                          icon: c.DoorEnterIcon,
                                          text: M.intl.string(G.default.RCAaRG),
                                          disabled: !0,
                                      }),
                                  })
                                : null != el
                                  ? (0, n.jsx)(o.m, {
                                        text: Z ? null : M.intl.string(G.default.y6yM5N),
                                        position: "top",
                                        asContainer: !Z,
                                        ariaHidden: !0,
                                        children: (0, n.jsx)(u.$, {
                                            variant: "primary",
                                            size: "sm",
                                            fullWidth: !0,
                                            icon: c.DoorEnterIcon,
                                            text: M.intl.string(W ? G.default.MqK4L0 : G.default.RCAaRG),
                                            disabled: !Z,
                                            onClick: eA,
                                        }),
                                    })
                                  : null,
                        })
                      : null,
                (0, n.jsx)(a.E, { variant: "body-xs/normal", color: "text-muted", children: em }),
            ],
        }),
    });
}
