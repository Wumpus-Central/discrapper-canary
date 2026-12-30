l.d(t, { default: () => W });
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
    k = l(490342),
    w = l(104299),
    M = l(32639),
    z = l(78921),
    S = l(95264);
l(321073);
var P = l(951178),
    K = l(984782),
    L = l(215380),
    _ = l(146587),
    G = l(991690),
    H = l(855986),
    T = l(620632),
    q = l(456006),
    D = l(91242),
    R = l(457827),
    U = l(32999),
    $ = l(165610),
    J = l(77369),
    X = l(192308),
    F = l(708225);
function Q(e) {
    let { onClose: t, ...i } = e,
        { shared: r, guildId: d, channelId: N, ticket: J } = i,
        { project: Q, application: W, canRemix: Z } = r,
        {
            frameId: B,
            demo: O,
            attempt: V,
            state: Y,
            retry: ee,
            reset: et,
        } = (function (e) {
            let { shared: t, guildId: l, channelId: a, ticket: i } = e,
                { project: s, application: r } = t,
                d = (0, U.Cz)(s, r, { guildId: l, channelId: a }),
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
                        ? { type: G.U.DEMO, instanceKey: e }
                        : null == m
                          ? { type: G.U.MAIN, shareModalId: e }
                          : { type: G.U.APP_CHANNEL, channelId: m, guildId: u, shareModalId: e };
                }, [u, m, h, f]),
                b = (0, $.VA)(x, g),
                N = g.type === G.U.DEMO,
                I = (0, H.bG)([D.A], () => (0, $.ny)(D.A.getFrame(b))?.data.demoStatus, [b]),
                A = s.application_id === x;
            n.useEffect(() => {
                if (!A) return;
                let e = !1;
                async function t() {
                    try {
                        (await (0, q.launchFrame)({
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
                        if (!N && t instanceof T.oh && (403 === t.status || 404 === t.status)) return void c(!0);
                        y({ id: b, state: "failed" });
                    }
                }
                let n = j - Date.now(),
                    s = n > 0 ? setTimeout(t, n) : null;
                return (
                    null == s && t(),
                    () => {
                        (null != s && clearTimeout(s), (e = !0), (0, R.r)(b));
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
        el = (function (e) {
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
                    label: _.intl.string(L.default.n5k0XM),
                    showSlowHint: i >= 6e3,
                }
            );
        })("pending" === Y, V),
        ea = { guildId: d, channelId: N },
        en = (0, U.Ay)(Q, W, ea),
        ei = (0, U.Sm)(Q, W, ea),
        es = W.getIconURL(96),
        [er, ed] = n.useState(),
        { owner: eo, originalOwner: ec = null, isSettled: eu } = (0, C.A)(Q, !0),
        em = (0, k.h)({ projectId: Q.id, location: "ConjureProjectAboutModal" }),
        ex = (function (e, t) {
            let l = e.supported_surfaces ?? [],
                a = [];
            for (let { surface: e, label: n } of (l.includes(P.q7.APP_CHANNEL) &&
                a.push({ icon: "app_channel", label: t, hint: _.intl.string(L.default.xI4N6Q) }),
            (0, K.Zb)(l)))
                a.push({ icon: e, label: n });
            return a;
        })(Q, W.name),
        eh =
            null != es && es !== er
                ? (0, a.jsx)("img", { src: es, onError: () => ed(es), className: F.Kk, alt: "" })
                : (0, a.jsx)(w.A, { applicationId: W.id, name: W.name, glyphSize: 24, className: F.Kk });
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsxs)("div", {
                className: F.dw,
                children: [
                    (0, a.jsxs)("div", {
                        className: s()(F.o6, O ? F.KI : F.yG),
                        children: [
                            (0, a.jsxs)("div", {
                                className: F.iA,
                                children: [
                                    (0, a.jsx)(o.CircleInformationIcon, {
                                        size: "xs",
                                        color: "currentColor",
                                        className: F.EP,
                                        "aria-hidden": !0,
                                    }),
                                    (0, a.jsx)(c.E, {
                                        variant: "body-xs/semibold",
                                        color: O ? "text-feedback-info" : "text-feedback-positive",
                                        children: _.intl.string(O ? L.default["SPpJ9/"] : L.default.JIiqbR),
                                    }),
                                    (0, a.jsx)(c.E, {
                                        variant: "body-xs/normal",
                                        color: "text-default",
                                        children: _.intl.string(O ? L.default.LNvYZ9 : L.default.JY8K8F),
                                    }),
                                ],
                            }),
                            O && "ready" === Y
                                ? (0, a.jsx)(u.m, {
                                      text: _.intl.string(L.default["jq/Gas"]),
                                      children: (0, a.jsx)(m.K, {
                                          icon: x.RefreshIcon,
                                          size: "sm",
                                          variant: "icon-only",
                                          "aria-label": _.intl.string(L.default["jq/Gas"]),
                                          onClick: et,
                                      }),
                                  })
                                : O || null == en
                                  ? null
                                  : (0, a.jsx)(h.Q, {
                                        variant: "primary",
                                        textVariant: "body-xs/semibold",
                                        text: ei ?? _.intl.string(_.t["Cia+A8"]),
                                        onClick: () => {
                                            (t(), en());
                                        },
                                    }),
                        ],
                    }),
                    (0, a.jsx)("div", {
                        className: F.JU,
                        children:
                            "ready" === Y
                                ? (0, a.jsx)(A.A, {
                                      frameId: B,
                                      level: I.A.AboveAppContent,
                                      className: F.aC,
                                      overlay: (0, a.jsx)("div", { className: F.Yr, "aria-hidden": !0 }, B),
                                  })
                                : "loading" === Y
                                  ? (0, a.jsx)(f.y, {})
                                  : "pending" === Y
                                    ? (0, a.jsxs)("div", {
                                          className: F.Z,
                                          children: [
                                              eh,
                                              (0, a.jsx)(c.E, {
                                                  variant: "body-md/medium",
                                                  color: "text-strong",
                                                  role: "status",
                                                  children: el.label,
                                              }),
                                              (0, a.jsx)(j.z, {
                                                  value: el.progress,
                                                  size: "sm",
                                                  className: F.hr,
                                                  "aria-label": el.label,
                                              }),
                                              el.showSlowHint
                                                  ? (0, a.jsx)(c.E, {
                                                        variant: "body-xs/normal",
                                                        color: "text-muted",
                                                        children: _.intl.string(L.default.N6PmyL),
                                                    })
                                                  : null,
                                          ],
                                      })
                                    : (0, a.jsxs)("div", {
                                          className: F.lm,
                                          children: [
                                              (0, a.jsx)(c.E, {
                                                  variant: "body-md/normal",
                                                  color: "text-default",
                                                  role: "status",
                                                  children: _.intl.string(O ? L.default.X0c9Bw : L.default.yP8QfR),
                                              }),
                                              (0, a.jsx)(v.$, {
                                                  size: "sm",
                                                  variant: "secondary",
                                                  text: _.intl.string(_.t["5911Lb"]),
                                                  onClick: ee,
                                              }),
                                          ],
                                      }),
                    }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: F.pz,
                children: [
                    (0, a.jsx)(p.Ip, {
                        orientation: "auto",
                        className: F.XG,
                        children: (0, a.jsxs)("div", {
                            className: F.zH,
                            children: [
                                eh,
                                (0, a.jsx)(y.D, {
                                    variant: "heading-xl/semibold",
                                    color: "text-strong",
                                    children: W.name,
                                }),
                                null != W.description && "" !== W.description
                                    ? (0, a.jsx)(c.E, {
                                          variant: "body-md/normal",
                                          color: "text-default",
                                          className: F.h_,
                                          children: W.description,
                                      })
                                    : null,
                                null != ec ? (0, a.jsx)(E.hx, { originalCreator: ec, guildId: d }) : null,
                                ex.length > 0
                                    ? (0, a.jsxs)("div", {
                                          className: F.mK,
                                          children: [
                                              (0, a.jsx)(c.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-subtle",
                                                  children: _.intl.string(L.default.BqNMms),
                                              }),
                                              (0, a.jsx)("ul", {
                                                  className: F.Ge,
                                                  children: ex.map((e) => {
                                                      let { icon: t, label: l, hint: n } = e,
                                                          i = z.P[t];
                                                      return (0, a.jsxs)(
                                                          "li",
                                                          {
                                                              className: F.nM,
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
                                                                            className: F.aK,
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
                                null != em
                                    ? (0, a.jsxs)(g.e, {
                                          size: "md",
                                          fullWidth: !0,
                                          children: [
                                              (0, a.jsx)(v.$, {
                                                  variant: "secondary",
                                                  icon: b.MagicWandIcon,
                                                  text: _.intl.string(_.t.bt75uw),
                                                  onClick: () => {
                                                      (t(), (0, M.A)(em, W.id));
                                                  },
                                              }),
                                              (0, a.jsx)(v.$, {
                                                  variant: "secondary",
                                                  text: _.intl.string(_.t.RDE0Sc),
                                                  onClick: () => {
                                                      var e;
                                                      (t(),
                                                          (e = em.id),
                                                          (0, X.mM)(async () => {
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
                                    : Z
                                      ? (0, a.jsx)(g.e, {
                                            size: "md",
                                            fullWidth: !0,
                                            children: (0, a.jsx)(v.$, {
                                                variant: "primary",
                                                text: _.intl.string(L.default.XWgAfc),
                                                onClick: () => {
                                                    (t(), (0, S.A)(Q, d, J ?? void 0));
                                                },
                                            }),
                                        })
                                      : null,
                            ],
                        }),
                    }),
                    (0, a.jsx)("div", {
                        className: F.xL,
                        children:
                            eu && null == eo
                                ? null
                                : (0, a.jsx)(E.Ay, { creator: eo, guildId: d, onBeforeOpenConjure: t }),
                    }),
                ],
            }),
        ],
    });
}
function W(e) {
    let { applicationId: t, guildId: l, channelId: i = null, ticket: s, transitionState: o, onClose: u } = e,
        x = (0, J.A)(t, s),
        h = n.useRef((0, r.vq)(document.activeElement, HTMLElement) ? document.activeElement : null);
    return (0, a.jsx)(d.d, {
        transitionState: o,
        onClose: u,
        size: "xxl",
        maxHeight: "viewport",
        returnRef: h,
        "aria-label": "ready" === x.type ? x.application.name : _.intl.string(_.t.ZTNur7),
        children: (0, a.jsxs)("div", {
            className: F.Gt,
            children: [
                (0, a.jsx)("div", {
                    className: F.VN,
                    children: (0, a.jsx)(m.K, {
                        icon: N.XLargeIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        "aria-label": _.intl.string(_.t.cpT0Cq),
                        onClick: u,
                    }),
                }),
                "ready" === x.type
                    ? (0, a.jsx)(Q, { shared: x, guildId: l, channelId: i, ticket: s, onClose: u })
                    : (0, a.jsx)("div", {
                          className: F.dw,
                          children: (0, a.jsx)("div", {
                              className: F.JU,
                              children:
                                  "loading" === x.type
                                      ? (0, a.jsx)(f.y, {})
                                      : (0, a.jsx)(c.E, {
                                            variant: "body-md/normal",
                                            color: "text-default",
                                            role: "status",
                                            children: _.intl.string(
                                                "expired" === x.type ? L.default.wahvH2 : L.default.mQma36,
                                            ),
                                        }),
                          }),
                      }),
            ],
        }),
    });
}
