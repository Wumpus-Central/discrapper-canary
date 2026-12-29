l.d(t, { default: () => Y });
var a = l(477900),
    n = l(582128),
    s = l(503698),
    i = l.n(s),
    r = l(621466),
    d = l(234103),
    o = l(885574),
    c = l(834730),
    u = l(866665),
    m = l(408278),
    x = l(663417),
    h = l(123292),
    f = l(289873),
    p = l(911608),
    v = l(43990),
    j = l(95362),
    y = l(534514),
    g = l(825484),
    N = l(972213),
    b = l(343030),
    I = l(11411),
    A = l(631030),
    C = l(827656),
    E = l(976860),
    k = l(751841),
    w = l(71393),
    M = l(246338),
    z = l(104299),
    S = l(78921),
    P = l(95264);
l(321073);
var G = l(951178),
    K = l(984782),
    L = l(215380),
    _ = l(146587),
    H = l(991690),
    T = l(855986),
    U = l(620632),
    q = l(456006),
    D = l(91242),
    R = l(457827),
    X = l(32999),
    J = l(165610),
    $ = l(77369),
    F = l(708225);
function Q(e) {
    let { onClose: t, ...l } = e,
        { shared: s, guildId: r, channelId: d, ticket: N } = l,
        { project: $, application: Q, canRemix: Y } = s,
        {
            frameId: Z,
            demo: B,
            attempt: O,
            state: V,
            retry: W,
            reset: ee,
        } = (function (e) {
            let { shared: t, guildId: l, channelId: a, ticket: s } = e,
                { project: i, application: r } = t,
                d = (0, X.Cz)(i, r, { guildId: l, channelId: a }),
                [o, c] = n.useState(!1),
                u = o ? void 0 : d?.guildId,
                m = d?.channelId,
                x = r.id,
                h = n.useId(),
                [{ attempt: f, startAt: p }, v] = n.useState({ attempt: 0, startAt: 0 }),
                [j, y] = n.useState(),
                g = n.useMemo(() => {
                    let e = `share-${h}-${f}`;
                    return null == u
                        ? { type: H.U.DEMO, instanceKey: e }
                        : null == m
                          ? { type: H.U.MAIN, shareModalId: e }
                          : { type: H.U.APP_CHANNEL, channelId: m, guildId: u, shareModalId: e };
                }, [u, m, h, f]),
                N = (0, J.VA)(x, g),
                b = g.type === H.U.DEMO,
                I = (0, T.bG)([D.A], () => (0, J.ny)(D.A.getFrame(N))?.data.demoStatus, [N]),
                A = i.application_id === x;
            n.useEffect(() => {
                if (!A) return;
                let e = !1;
                async function t() {
                    try {
                        (await (0, q.launchFrame)({
                            applicationId: x,
                            surface: g,
                            showErrorModal: !1,
                            ...(b
                                ? { shareTicket: s }
                                : { launch: { entry: "share", sourceChannelId: a ?? void 0, sourceGuildId: l } }),
                        }),
                            e || y({ id: N, state: "ready" }));
                    } catch (t) {
                        if (e) return;
                        if (!b && t instanceof U.oh && (403 === t.status || 404 === t.status)) return void c(!0);
                        y({ id: N, state: "failed" });
                    }
                }
                let n = p - Date.now(),
                    i = n > 0 ? setTimeout(t, n) : null;
                return (
                    null == i && t(),
                    () => {
                        (null != i && clearTimeout(i), (e = !0), (0, R.r)(N));
                    }
                );
            }, [x, a, b, N, l, A, p, g, s]);
            let C = j?.id === N ? j.state : void 0,
                E = b && "ready" === C && null == I;
            return (
                n.useEffect(() => {
                    if (!E) return;
                    let e = setTimeout(() => y({ id: N, state: "failed" }), 12e4);
                    return () => clearTimeout(e);
                }, [N, E]),
                {
                    frameId: N,
                    demo: b,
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
                                ? b
                                    ? "pending"
                                    : "loading"
                                : "ready"
                            : "failed",
                }
            );
        })(l),
        et = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                [l, a] = n.useState({ active: e, resetKey: t }),
                [s, i] = n.useState(0);
            return (
                (l.active !== e || l.resetKey !== t) && (a({ active: e, resetKey: t }), i(0)),
                n.useEffect(() => {
                    if (!e) return;
                    let t = Date.now(),
                        l = setInterval(() => {
                            i(Math.max(0, Date.now() - t));
                        }, 250);
                    return () => clearInterval(l);
                }, [e, t]),
                {
                    progress: Math.round(8 + 86 * (1 - Math.exp(-s / 18e3))),
                    label: _.intl.string(L.default.n5k0XM),
                    showSlowHint: s >= 6e3,
                }
            );
        })("pending" === V, O),
        el = { guildId: r, channelId: d },
        ea = (0, X.Ay)($, Q, el),
        en = (0, X.Sm)($, Q, el),
        es = Q.getIconURL(96),
        [ei, er] = n.useState(),
        { owner: ed, originalOwner: eo = null, isSettled: ec } = (0, A.A)($, !0),
        eu = (function (e, t) {
            let l = e.supported_surfaces ?? [],
                a = [];
            for (let { surface: e, label: n } of (l.includes(G.q7.APP_CHANNEL) &&
                a.push({ icon: "app_channel", label: t, hint: _.intl.string(L.default.xI4N6Q) }),
            (0, K.Zb)(l)))
                a.push({ icon: e, label: n });
            return a;
        })($, Q.name),
        em =
            null != es && es !== ei
                ? (0, a.jsx)("img", { src: es, onError: () => er(es), className: F.Kk, alt: "" })
                : (0, a.jsx)(z.A, { applicationId: Q.id, name: Q.name, glyphSize: 24, className: F.Kk });
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsxs)("div", {
                className: F.dw,
                children: [
                    (0, a.jsxs)("div", {
                        className: i()(F.o6, B ? F.KI : F.yG),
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
                                        color: B ? "text-feedback-info" : "text-feedback-positive",
                                        children: _.intl.string(B ? L.default["SPpJ9/"] : L.default.JIiqbR),
                                    }),
                                    (0, a.jsx)(c.E, {
                                        variant: "body-xs/normal",
                                        color: "text-default",
                                        children: _.intl.string(B ? L.default.LNvYZ9 : L.default.JY8K8F),
                                    }),
                                ],
                            }),
                            B && "ready" === V
                                ? (0, a.jsx)(u.m, {
                                      text: _.intl.string(L.default["jq/Gas"]),
                                      children: (0, a.jsx)(m.K, {
                                          icon: x.RefreshIcon,
                                          size: "sm",
                                          variant: "icon-only",
                                          "aria-label": _.intl.string(L.default["jq/Gas"]),
                                          onClick: ee,
                                      }),
                                  })
                                : B || null == ea
                                  ? null
                                  : (0, a.jsx)(h.Q, {
                                        variant: "primary",
                                        textVariant: "body-xs/semibold",
                                        text: en ?? _.intl.string(_.t["Cia+A8"]),
                                        onClick: () => {
                                            (t(), ea());
                                        },
                                    }),
                        ],
                    }),
                    (0, a.jsx)("div", {
                        className: F.JU,
                        children:
                            "ready" === V
                                ? (0, a.jsx)(I.A, {
                                      frameId: Z,
                                      level: b.A.AboveAppContent,
                                      className: F.aC,
                                      overlay: (0, a.jsx)("div", { className: F.Yr, "aria-hidden": !0 }, Z),
                                  })
                                : "loading" === V
                                  ? (0, a.jsx)(f.y, {})
                                  : "pending" === V
                                    ? (0, a.jsxs)("div", {
                                          className: F.Z,
                                          children: [
                                              em,
                                              (0, a.jsx)(c.E, {
                                                  variant: "body-md/medium",
                                                  color: "text-strong",
                                                  role: "status",
                                                  children: et.label,
                                              }),
                                              (0, a.jsx)(p.z, {
                                                  value: et.progress,
                                                  size: "sm",
                                                  className: F.hr,
                                                  "aria-label": et.label,
                                              }),
                                              et.showSlowHint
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
                                                  children: _.intl.string(B ? L.default.X0c9Bw : L.default.yP8QfR),
                                              }),
                                              (0, a.jsx)(v.$, {
                                                  size: "sm",
                                                  variant: "secondary",
                                                  text: _.intl.string(_.t["5911Lb"]),
                                                  onClick: W,
                                              }),
                                          ],
                                      }),
                    }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: F.pz,
                children: [
                    (0, a.jsx)(j.Ip, {
                        orientation: "auto",
                        className: F.XG,
                        children: (0, a.jsxs)("div", {
                            className: F.zH,
                            children: [
                                em,
                                (0, a.jsx)(y.D, {
                                    variant: "heading-xl/semibold",
                                    color: "text-strong",
                                    children: Q.name,
                                }),
                                null != Q.description && "" !== Q.description
                                    ? (0, a.jsx)(c.E, {
                                          variant: "body-md/normal",
                                          color: "text-default",
                                          className: F.h_,
                                          children: Q.description,
                                      })
                                    : null,
                                null != eo ? (0, a.jsx)(C.h, { originalCreator: eo, guildId: r }) : null,
                                eu.length > 0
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
                                                  children: eu.map((e) => {
                                                      let { icon: t, label: l, hint: n } = e,
                                                          s = S.P[t];
                                                      return (0, a.jsxs)(
                                                          "li",
                                                          {
                                                              className: F.nM,
                                                              children: [
                                                                  (0, a.jsx)(s, {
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
                                (0, a.jsxs)(g.e, {
                                    size: "md",
                                    fullWidth: !0,
                                    children: [
                                        Y
                                            ? (0, a.jsx)(v.$, {
                                                  variant: "primary",
                                                  text: _.intl.string(L.default.XWgAfc),
                                                  onClick: () => {
                                                      (t(), (0, P.A)($, r, N ?? void 0));
                                                  },
                                              })
                                            : null,
                                        (0, a.jsx)(v.$, {
                                            variant: "secondary",
                                            text: _.intl.string(L.default["wjP/aC"]),
                                            onClick: () => {
                                                let e, l;
                                                (t(),
                                                    (l =
                                                        null != (e = null != r ? w.A.getGuild(r) : null) &&
                                                        (0, M.sM)(e, "openConjureMakeYourOwn")
                                                            ? e.id
                                                            : null),
                                                    (0, E.pX)(null != l ? (0, k.EB)(l) : (0, k.hU)(null)));
                                            },
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                    (0, a.jsx)("div", {
                        className: F.xL,
                        children:
                            ec && null == ed ? null : (0, a.jsx)(C.A, { creator: ed, isCopy: null != eo, guildId: r }),
                    }),
                ],
            }),
        ],
    });
}
function Y(e) {
    let { applicationId: t, guildId: l, channelId: s = null, ticket: i, transitionState: o, onClose: u } = e,
        x = (0, $.A)(t, i),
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
                    ? (0, a.jsx)(Q, { shared: x, guildId: l, channelId: s, ticket: i, onClose: u })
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
