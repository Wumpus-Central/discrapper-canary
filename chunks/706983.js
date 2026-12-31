l.d(t, { default: () => Z });
var a = l(477900),
    n = l(582128),
    i = l(503698),
    s = l.n(i),
    r = l(621466),
    d = l(234103),
    o = l(885574),
    c = l(834730),
    u = l(866665),
    m = l(408278),
    x = l(663417),
    h = l(123292),
    f = l(289873),
    j = l(911608),
    v = l(43990),
    p = l(95362),
    y = l(534514),
    g = l(825484),
    b = l(152367),
    N = l(972213),
    I = l(343030),
    A = l(11411),
    C = l(631030),
    E = l(995377),
    k = l(605106),
    w = l(490342),
    M = l(104299),
    z = l(32639),
    S = l(78921),
    P = l(95264);
l(321073);
var K = l(951178),
    L = l(984782),
    _ = l(215380),
    G = l(146587),
    H = l(991690),
    T = l(855986),
    q = l(620632),
    D = l(456006),
    R = l(91242),
    U = l(457827),
    X = l(32999),
    $ = l(165610),
    J = l(77369),
    F = l(192308),
    Q = l(708225);
function W(e) {
    let { onClose: t, ...i } = e,
        { shared: r, guildId: d, channelId: N, ticket: J } = i,
        { project: W, application: Z, canRemix: B } = r,
        {
            frameId: O,
            demo: V,
            attempt: Y,
            state: ee,
            retry: et,
            reset: el,
        } = (function (e) {
            let { shared: t, guildId: l, channelId: a, ticket: i } = e,
                { project: s, application: r } = t,
                d = (0, X.Cz)(s, r, { guildId: l, channelId: a }),
                [o, c] = n.useState(!1),
                u = o ? void 0 : d?.guildId,
                m = d?.channelId,
                x = r.id,
                h = n.useId(),
                [{ attempt: f, startAt: j }, v] = n.useState({ attempt: 0, startAt: 0 }),
                [p, y] = n.useState(),
                g = n.useMemo(() => {
                    let e = `share-${h}-${f}`;
                    return null == u
                        ? { type: H.U.DEMO, instanceKey: e }
                        : null == m
                          ? { type: H.U.MAIN, shareModalId: e }
                          : { type: H.U.APP_CHANNEL, channelId: m, guildId: u, shareModalId: e };
                }, [u, m, h, f]),
                b = (0, $.VA)(x, g),
                N = g.type === H.U.DEMO,
                I = (0, T.bG)([R.A], () => (0, $.ny)(R.A.getFrame(b))?.data.demoStatus, [b]),
                A = s.application_id === x;
            n.useEffect(() => {
                if (!A) return;
                let e = !1;
                async function t() {
                    try {
                        (await (0, D.launchFrame)({
                            applicationId: x,
                            surface: g,
                            showErrorModal: !1,
                            ...(N
                                ? { shareTicket: i }
                                : { launch: { entry: "share", sourceChannelId: a ?? void 0, sourceGuildId: l } }),
                        }),
                            e || y({ id: b, state: "ready" }));
                    } catch (t) {
                        if (e) return;
                        if (!N && t instanceof q.oh && (403 === t.status || 404 === t.status)) return void c(!0);
                        y({ id: b, state: "failed" });
                    }
                }
                let n = j - Date.now(),
                    s = n > 0 ? setTimeout(t, n) : null;
                return (
                    null == s && t(),
                    () => {
                        (null != s && clearTimeout(s), (e = !0), (0, U.r)(b));
                    }
                );
            }, [x, a, N, b, l, A, j, g, i]);
            let C = p?.id === b ? p.state : void 0,
                E = N && "ready" === C && null == I;
            return (
                n.useEffect(() => {
                    if (!E) return;
                    let e = setTimeout(() => y({ id: b, state: "failed" }), 12e4);
                    return () => clearTimeout(e);
                }, [b, E]),
                {
                    frameId: b,
                    demo: N,
                    attempt: f,
                    retry: function () {
                        v({ attempt: f + 1, startAt: null != I && "ready" !== I ? I.retryAt : 0 });
                    },
                    reset: function () {
                        v({ attempt: f + 1, startAt: 0 });
                    },
                    state:
                        A && "failed" !== C && (null == I || "ready" === I)
                            ? null == C || E
                                ? N
                                    ? "pending"
                                    : "loading"
                                : "ready"
                            : "failed",
                }
            );
        })(i),
        ea = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                [l, a] = n.useState({ active: e, resetKey: t }),
                [i, s] = n.useState(0);
            return (
                (l.active !== e || l.resetKey !== t) && (a({ active: e, resetKey: t }), s(0)),
                n.useEffect(() => {
                    if (!e) return;
                    let t = Date.now(),
                        l = setInterval(() => {
                            s(Math.max(0, Date.now() - t));
                        }, 250);
                    return () => clearInterval(l);
                }, [e, t]),
                {
                    progress: Math.round(8 + 86 * (1 - Math.exp(-i / 18e3))),
                    label: G.intl.string(_.default.n5k0XM),
                    showSlowHint: i >= 6e3,
                }
            );
        })("pending" === ee, Y),
        en = { guildId: d, channelId: N },
        ei = (0, X.Ay)(W, Z, en),
        es = (0, X.Sm)(W, Z, en),
        er = Z.getIconURL(96),
        [ed, eo] = n.useState(),
        { owner: ec, originalOwner: eu = null, isSettled: em } = (0, C.A)(W, !0),
        ex = (0, w.h)({ projectId: W.id, location: "ConjureProjectAboutModal" }),
        eh = (function (e, t) {
            let l = e.supported_surfaces ?? [],
                a = [];
            for (let { surface: e, label: n } of (l.includes(K.q7.APP_CHANNEL) &&
                a.push({ icon: "app_channel", label: t, hint: G.intl.string(_.default.xI4N6Q) }),
            (0, L.Zb)(l)))
                a.push({ icon: e, label: n });
            return a;
        })(W, Z.name),
        ef =
            null != er && er !== ed
                ? (0, a.jsx)("img", { src: er, onError: () => eo(er), className: Q.Kk, alt: "" })
                : (0, a.jsx)(M.A, { applicationId: Z.id, name: Z.name, glyphSize: 24, className: Q.Kk });
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsxs)("div", {
                className: Q.dw,
                children: [
                    (0, a.jsxs)("div", {
                        className: s()(Q.o6, V ? Q.KI : Q.yG),
                        children: [
                            (0, a.jsxs)("div", {
                                className: Q.iA,
                                children: [
                                    (0, a.jsx)(o.CircleInformationIcon, {
                                        size: "xs",
                                        color: "currentColor",
                                        className: Q.EP,
                                        "aria-hidden": !0,
                                    }),
                                    (0, a.jsx)(c.E, {
                                        variant: "body-xs/semibold",
                                        color: V ? "text-feedback-info" : "text-feedback-positive",
                                        children: G.intl.string(V ? _.default["SPpJ9/"] : _.default.JIiqbR),
                                    }),
                                    (0, a.jsx)(c.E, {
                                        variant: "body-xs/normal",
                                        color: "text-default",
                                        children: G.intl.string(V ? _.default.LNvYZ9 : _.default.JY8K8F),
                                    }),
                                ],
                            }),
                            V && "ready" === ee
                                ? (0, a.jsx)(u.m, {
                                      text: G.intl.string(_.default["jq/Gas"]),
                                      children: (0, a.jsx)(m.K, {
                                          icon: x.RefreshIcon,
                                          size: "sm",
                                          variant: "icon-only",
                                          "aria-label": G.intl.string(_.default["jq/Gas"]),
                                          onClick: el,
                                      }),
                                  })
                                : V || null == ei
                                  ? null
                                  : (0, a.jsx)(h.Q, {
                                        variant: "primary",
                                        textVariant: "body-xs/semibold",
                                        text: es ?? G.intl.string(G.t["Cia+A8"]),
                                        onClick: () => {
                                            (t(), ei());
                                        },
                                    }),
                        ],
                    }),
                    (0, a.jsx)("div", {
                        className: Q.JU,
                        children:
                            "ready" === ee
                                ? (0, a.jsx)(A.A, {
                                      frameId: O,
                                      level: I.A.AboveAppContent,
                                      className: Q.aC,
                                      overlay: (0, a.jsx)("div", { className: Q.Yr, "aria-hidden": !0 }, O),
                                  })
                                : "loading" === ee
                                  ? (0, a.jsx)(f.y, {})
                                  : "pending" === ee
                                    ? (0, a.jsxs)("div", {
                                          className: Q.Z,
                                          children: [
                                              ef,
                                              (0, a.jsx)(c.E, {
                                                  variant: "body-md/medium",
                                                  color: "text-strong",
                                                  role: "status",
                                                  children: ea.label,
                                              }),
                                              (0, a.jsx)(j.z, {
                                                  value: ea.progress,
                                                  size: "sm",
                                                  className: Q.hr,
                                                  "aria-label": ea.label,
                                              }),
                                              ea.showSlowHint
                                                  ? (0, a.jsx)(c.E, {
                                                        variant: "body-xs/normal",
                                                        color: "text-muted",
                                                        children: G.intl.string(_.default.N6PmyL),
                                                    })
                                                  : null,
                                          ],
                                      })
                                    : (0, a.jsxs)("div", {
                                          className: Q.lm,
                                          children: [
                                              (0, a.jsx)(c.E, {
                                                  variant: "body-md/normal",
                                                  color: "text-default",
                                                  role: "status",
                                                  children: G.intl.string(V ? _.default.X0c9Bw : _.default.yP8QfR),
                                              }),
                                              (0, a.jsx)(v.$, {
                                                  size: "sm",
                                                  variant: "secondary",
                                                  text: G.intl.string(G.t["5911Lb"]),
                                                  onClick: et,
                                              }),
                                          ],
                                      }),
                    }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: Q.pz,
                children: [
                    (0, a.jsx)(p.Ip, {
                        orientation: "auto",
                        className: Q.XG,
                        children: (0, a.jsxs)("div", {
                            className: Q.zH,
                            children: [
                                ef,
                                (0, a.jsx)(y.D, {
                                    variant: "heading-xl/semibold",
                                    color: "text-strong",
                                    children: Z.name,
                                }),
                                null != Z.description && "" !== Z.description
                                    ? (0, a.jsx)(c.E, {
                                          variant: "body-md/normal",
                                          color: "text-default",
                                          className: Q.h_,
                                          children: Z.description,
                                      })
                                    : null,
                                null != eu ? (0, a.jsx)(E.hx, { originalCreator: eu, guildId: d }) : null,
                                eh.length > 0
                                    ? (0, a.jsxs)("div", {
                                          className: Q.mK,
                                          children: [
                                              (0, a.jsx)(c.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-subtle",
                                                  children: G.intl.string(_.default.BqNMms),
                                              }),
                                              (0, a.jsx)("ul", {
                                                  className: Q.Ge,
                                                  children: eh.map((e) => {
                                                      let { icon: t, label: l, hint: n } = e,
                                                          i = S.P[t];
                                                      return (0, a.jsxs)(
                                                          "li",
                                                          {
                                                              className: Q.nM,
                                                              children: [
                                                                  (0, a.jsx)(i, {
                                                                      size: "refresh_sm",
                                                                      color: "currentColor",
                                                                      "aria-hidden": !0,
                                                                  }),
                                                                  (0, a.jsx)(c.E, {
                                                                      variant: "body-md/medium",
                                                                      color: "text-default",
                                                                      lineClamp: 1,
                                                                      children: l,
                                                                  }),
                                                                  null != n
                                                                      ? (0, a.jsx)(c.E, {
                                                                            className: Q.aK,
                                                                            variant: "body-xs/normal",
                                                                            color: "text-subtle",
                                                                            children: n,
                                                                        })
                                                                      : null,
                                                              ],
                                                          },
                                                          t,
                                                      );
                                                  }),
                                              }),
                                          ],
                                      })
                                    : null,
                                null != ex
                                    ? (0, a.jsxs)(g.e, {
                                          size: "md",
                                          fullWidth: !0,
                                          children: [
                                              (0, a.jsx)(v.$, {
                                                  variant: "secondary",
                                                  icon: b.MagicWandIcon,
                                                  text: G.intl.string(G.t.bt75uw),
                                                  onClick: () => {
                                                      (t(), (0, z.A)(ex, Z.id));
                                                  },
                                              }),
                                              (0, a.jsx)(v.$, {
                                                  variant: "secondary",
                                                  text: G.intl.string(G.t.RDE0Sc),
                                                  onClick: () => {
                                                      var e;
                                                      (t(),
                                                          (e = ex.id),
                                                          (0, F.mM)(async () => {
                                                              let { default: t } = await Promise.all([
                                                                  l.e(730931),
                                                                  l.e(481442),
                                                                  l.e(837687),
                                                                  l.e(441532),
                                                                  l.e(422716),
                                                                  l.e(843328),
                                                                  l.e(594617),
                                                              ]).then(l.bind(l, 351392));
                                                              return (l) => (0, a.jsx)(t, { ...l, projectId: e });
                                                          }));
                                                  },
                                              }),
                                          ],
                                      })
                                    : B
                                      ? (0, a.jsx)(g.e, {
                                            size: "md",
                                            fullWidth: !0,
                                            children: (0, a.jsx)(v.$, {
                                                variant: "primary",
                                                text: G.intl.string(_.default.XWgAfc),
                                                onClick: () => {
                                                    (t(), (0, P.A)(W, d, J ?? void 0));
                                                },
                                            }),
                                        })
                                      : null,
                            ],
                        }),
                    }),
                    (0, a.jsx)("div", {
                        className: Q.xL,
                        children:
                            em && null == ec
                                ? null
                                : (0, a.jsx)(E.Ay, {
                                      creator: ec,
                                      guildId: d,
                                      surface: (0, k.X)(W, d),
                                      onBeforeOpenConjure: t,
                                  }),
                    }),
                ],
            }),
        ],
    });
}
function Z(e) {
    let { applicationId: t, guildId: l, channelId: i = null, ticket: s, transitionState: o, onClose: u } = e,
        x = (0, J.A)(t, s),
        h = n.useRef((0, r.vq)(document.activeElement, HTMLElement) ? document.activeElement : null);
    return (0, a.jsx)(d.d, {
        transitionState: o,
        onClose: u,
        size: "xxl",
        maxHeight: "viewport",
        returnRef: h,
        "aria-label": "ready" === x.type ? x.application.name : G.intl.string(G.t.ZTNur7),
        children: (0, a.jsxs)("div", {
            className: Q.Gt,
            children: [
                (0, a.jsx)("div", {
                    className: Q.VN,
                    children: (0, a.jsx)(m.K, {
                        icon: N.XLargeIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        "aria-label": G.intl.string(G.t.cpT0Cq),
                        onClick: u,
                    }),
                }),
                "ready" === x.type
                    ? (0, a.jsx)(W, { shared: x, guildId: l, channelId: i, ticket: s, onClose: u })
                    : (0, a.jsx)("div", {
                          className: Q.dw,
                          children: (0, a.jsx)("div", {
                              className: Q.JU,
                              children:
                                  "loading" === x.type
                                      ? (0, a.jsx)(f.y, {})
                                      : (0, a.jsx)(c.E, {
                                            variant: "body-md/normal",
                                            color: "text-default",
                                            role: "status",
                                            children: G.intl.string(
                                                "expired" === x.type ? _.default.wahvH2 : _.default.mQma36,
                                            ),
                                        }),
                          }),
                      }),
            ],
        }),
    });
}
