l.d(t, { default: () => Y });
var n = l(477900),
    a = l(582128),
    s = l(503698),
    i = l.n(s),
    r = l(621466),
    d = l(234103),
    o = l(834730),
    c = l(911608),
    u = l(885574),
    m = l(866665),
    h = l(408278),
    x = l(663417),
    p = l(123292),
    f = l(289873),
    g = l(43990),
    j = l(95362),
    v = l(534514),
    y = l(825484),
    N = l(152367),
    b = l(972213),
    A = l(343030),
    I = l(11411),
    M = l(631030),
    C = l(995377),
    E = l(605106),
    w = l(490342),
    P = l(104299),
    k = l(32639),
    S = l(78921),
    F = l(95264);
l(321073);
var z = l(951178),
    D = l(984782),
    H = l(215380),
    K = l(146587),
    T = l(855986),
    q = l(775602);
function G(e) {
    return Math.min(94, Math.round(12 + 46 * (1 - Math.exp(-e / 1800)) + 36 * (1 - Math.exp(-e / 22e3))));
}
var L = l(991690),
    R = l(620632),
    _ = l(456006),
    U = l(91242),
    $ = l(457827),
    X = l(32999),
    J = l(165610),
    Q = l(77369),
    Z = l(192308),
    O = l(708225);
function W(e) {
    let { appIcon: t, label: l, progress: a, showSlowHint: s, completing: r = !1 } = e;
    return (0, n.jsxs)("div", {
        className: i()(O.Z, r && O.A),
        children: [
            (0, n.jsxs)("div", {
                className: O.S3,
                children: [
                    r ? null : (0, n.jsx)("div", { className: O.eM, "aria-hidden": !0 }),
                    (0, n.jsx)("div", { className: r ? O.RQ : O.UX, children: t }),
                ],
            }),
            (0, n.jsx)(o.E, {
                variant: "body-md/medium",
                color: "text-strong",
                role: r ? void 0 : "status",
                children: l,
            }),
            (0, n.jsx)(c.z, { value: a, size: "sm", className: O.hr, "aria-label": l }),
            s
                ? (0, n.jsx)(o.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: r ? void 0 : O.Z4,
                      children: K.intl.string(H.default.N6PmyL),
                  })
                : null,
        ],
    });
}
function B(e) {
    let { appIcon: t, demoProgress: l } = e,
        [s, i] = a.useState(l.completedFromProgress);
    return (
        a.useEffect(() => {
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => i(100));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, []),
        (0, n.jsx)("div", {
            className: O.gO,
            "aria-hidden": !0,
            children: (0, n.jsx)(W, {
                appIcon: t,
                label: l.label,
                progress: s,
                showSlowHint: l.showSlowHint,
                completing: !0,
            }),
        })
    );
}
function V(e) {
    let { onClose: t, ...s } = e,
        { shared: r, guildId: d, channelId: c, ticket: b } = s,
        { project: Q, application: V, canRemix: Y } = r,
        {
            frameId: ee,
            demo: et,
            attempt: el,
            state: en,
            retry: ea,
            reset: es,
        } = (function (e) {
            let { shared: t, guildId: l, channelId: n, ticket: s } = e,
                { project: i, application: r } = t,
                d = (0, X.Cz)(i, r, { guildId: l, channelId: n }),
                [o, c] = a.useState(!1),
                u = o ? void 0 : d?.guildId,
                m = d?.channelId,
                h = r.id,
                x = a.useId(),
                [{ attempt: p, startAt: f }, g] = a.useState({ attempt: 0, startAt: 0 }),
                [j, v] = a.useState(),
                y = a.useMemo(() => {
                    let e = `share-${x}-${p}`;
                    return null == u
                        ? { type: L.U.DEMO, instanceKey: e }
                        : null == m
                          ? { type: L.U.MAIN, shareModalId: e }
                          : { type: L.U.APP_CHANNEL, channelId: m, guildId: u, shareModalId: e };
                }, [u, m, x, p]),
                N = (0, J.VA)(h, y),
                b = y.type === L.U.DEMO,
                A = (0, T.bG)([U.A], () => (0, J.ny)(U.A.getFrame(N))?.data.demoStatus, [N]),
                I = i.application_id === h;
            a.useEffect(() => {
                if (!I) return;
                let e = !1;
                async function t() {
                    try {
                        (await (0, _.launchFrame)({
                            applicationId: h,
                            surface: y,
                            showErrorModal: !1,
                            ...(b
                                ? { shareTicket: s }
                                : { launch: { entry: "share", sourceChannelId: n ?? void 0, sourceGuildId: l } }),
                        }),
                            e || v({ id: N, state: "ready" }));
                    } catch (t) {
                        if (e) return;
                        if (!b && t instanceof R.oh && (403 === t.status || 404 === t.status)) return void c(!0);
                        v({ id: N, state: "failed" });
                    }
                }
                let a = f - Date.now(),
                    i = a > 0 ? setTimeout(t, a) : null;
                return (
                    null == i && t(),
                    () => {
                        (null != i && clearTimeout(i), (e = !0), (0, $.r)(N));
                    }
                );
            }, [h, n, b, N, l, I, f, y, s]);
            let M = j?.id === N ? j.state : void 0,
                C = b && "ready" === M && null == A;
            return (
                a.useEffect(() => {
                    if (!C) return;
                    let e = setTimeout(() => v({ id: N, state: "failed" }), 12e4);
                    return () => clearTimeout(e);
                }, [N, C]),
                {
                    frameId: N,
                    demo: b,
                    attempt: p,
                    retry: function () {
                        g({ attempt: p + 1, startAt: null != A && "ready" !== A ? A.retryAt : 0 });
                    },
                    reset: function () {
                        g({ attempt: p + 1, startAt: 0 });
                    },
                    state:
                        I && "failed" !== M && (null == A || "ready" === A)
                            ? null == M || C
                                ? b
                                    ? "pending"
                                    : "loading"
                                : "ready"
                            : "failed",
                }
            );
        })(s),
        ei = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                n = (0, T.bG)([q.Ay], () => q.Ay.useReducedMotion),
                [s, i] = a.useState(() => ({
                    resetKey: l,
                    pending: e,
                    ready: t,
                    hadPending: e,
                    elapsedMs: 0,
                    completedFromProgress: 12,
                    completionDone: !1,
                })),
                r = s;
            if (s.resetKey !== l)
                i(
                    (r = {
                        resetKey: l,
                        pending: e,
                        ready: t,
                        hadPending: e,
                        elapsedMs: 0,
                        completedFromProgress: 12,
                        completionDone: !1,
                    }),
                );
            else if (s.pending !== e || s.ready !== t) {
                let n = e && !s.pending,
                    a = t && !s.ready;
                i(
                    (r = {
                        resetKey: l,
                        pending: e,
                        ready: t,
                        hadPending: s.hadPending || e,
                        elapsedMs: n ? 0 : s.elapsedMs,
                        completedFromProgress: a ? G(s.elapsedMs) : s.completedFromProgress,
                        completionDone: !n && s.completionDone,
                    }),
                );
            }
            let d = e ? "loading" : t ? (!r.hadPending || n || r.completionDone ? "done" : "completing") : "idle";
            (a.useEffect(() => {
                if ("loading" !== d) return;
                let e = Date.now(),
                    t = setInterval(() => {
                        let t = Math.max(0, Date.now() - e);
                        i((e) => (e.resetKey === l && e.pending ? { ...e, elapsedMs: t } : e));
                    }, 100);
                return () => clearInterval(t);
            }, [d, l]),
                a.useEffect(() => {
                    if ("completing" !== d) return;
                    let e = setTimeout(() => {
                        i((e) => (e.resetKey === l ? { ...e, completionDone: !0 } : e));
                    }, 440);
                    return () => clearTimeout(e);
                }, [d, l]));
            let o = "completing" === d || "done" === d ? 100 : G(r.elapsedMs);
            return {
                phase: d,
                progress: o,
                completedFromProgress: r.completedFromProgress,
                label: K.intl.string(H.default.n5k0XM),
                showSlowHint: ("loading" === d || "completing" === d) && r.elapsedMs >= 6e3,
            };
        })("pending" === en, et && "ready" === en, el),
        er = { guildId: d, channelId: c },
        ed = (0, X.Ay)(Q, V, er),
        eo = (0, X.Sm)(Q, V, er),
        ec = V.getIconURL(96),
        [eu, em] = a.useState(),
        { owner: eh, originalOwner: ex = null, isSettled: ep } = (0, M.A)(Q, !0),
        ef = (0, w.h)({ projectId: Q.id, location: "ConjureProjectAboutModal" }),
        eg = (function (e, t) {
            let l = e.supported_surfaces ?? [],
                n = [];
            for (let { surface: e, label: a } of (l.includes(z.q7.APP_CHANNEL) &&
                n.push({ icon: "app_channel", label: t, hint: K.intl.string(H.default.xI4N6Q) }),
            (0, D.Zb)(l)))
                n.push({ icon: e, label: a });
            return n;
        })(Q, V.name),
        ej =
            null != ec && ec !== eu
                ? (0, n.jsx)("img", { src: ec, onError: () => em(ec), className: O.Kk, alt: "" })
                : (0, n.jsx)(P.A, { applicationId: V.id, name: V.name, glyphSize: 24, className: O.Kk });
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)("div", {
                className: O.dw,
                children: [
                    (0, n.jsxs)("div", {
                        className: i()(O.o6, et ? O.KI : O.yG),
                        children: [
                            (0, n.jsxs)("div", {
                                className: O.iA,
                                children: [
                                    (0, n.jsx)(u.CircleInformationIcon, {
                                        size: "xs",
                                        color: "currentColor",
                                        className: O.EP,
                                        "aria-hidden": !0,
                                    }),
                                    (0, n.jsx)(o.E, {
                                        variant: "body-xs/semibold",
                                        color: et ? "text-feedback-info" : "text-feedback-positive",
                                        children: K.intl.string(et ? H.default["SPpJ9/"] : H.default.JIiqbR),
                                    }),
                                    (0, n.jsx)(o.E, {
                                        variant: "body-xs/normal",
                                        color: "text-default",
                                        children: K.intl.string(et ? H.default.LNvYZ9 : H.default.JY8K8F),
                                    }),
                                ],
                            }),
                            et && "ready" === en
                                ? (0, n.jsx)(m.m, {
                                      text: K.intl.string(H.default["jq/Gas"]),
                                      children: (0, n.jsx)(h.K, {
                                          icon: x.RefreshIcon,
                                          size: "sm",
                                          variant: "icon-only",
                                          "aria-label": K.intl.string(H.default["jq/Gas"]),
                                          onClick: es,
                                      }),
                                  })
                                : et || null == ed
                                  ? null
                                  : (0, n.jsx)(p.Q, {
                                        variant: "primary",
                                        textVariant: "body-xs/semibold",
                                        text: eo ?? K.intl.string(K.t["Cia+A8"]),
                                        onClick: () => {
                                            (t(), ed());
                                        },
                                    }),
                        ],
                    }),
                    (0, n.jsx)("div", {
                        className: O.JU,
                        children:
                            "ready" === en
                                ? (0, n.jsx)(I.A, {
                                      frameId: ee,
                                      level: A.A.AboveAppContent,
                                      className: O.aC,
                                      overlay:
                                          "completing" === ei.phase
                                              ? (0, n.jsx)(B, { appIcon: ej, demoProgress: ei }, `${ee}:${el}`)
                                              : et
                                                ? void 0
                                                : (0, n.jsx)("div", { className: O.Yr, "aria-hidden": !0 }, ee),
                                  })
                                : "loading" === en
                                  ? (0, n.jsx)(f.y, {})
                                  : "pending" === en
                                    ? (0, n.jsx)(W, {
                                          appIcon: ej,
                                          label: ei.label,
                                          progress: ei.progress,
                                          showSlowHint: ei.showSlowHint,
                                      })
                                    : (0, n.jsxs)("div", {
                                          className: O.lm,
                                          children: [
                                              (0, n.jsx)(o.E, {
                                                  variant: "body-md/normal",
                                                  color: "text-default",
                                                  role: "status",
                                                  children: K.intl.string(et ? H.default.X0c9Bw : H.default.yP8QfR),
                                              }),
                                              (0, n.jsx)(g.$, {
                                                  size: "sm",
                                                  variant: "secondary",
                                                  text: K.intl.string(K.t["5911Lb"]),
                                                  onClick: ea,
                                              }),
                                          ],
                                      }),
                    }),
                ],
            }),
            (0, n.jsxs)("div", {
                className: O.pz,
                children: [
                    (0, n.jsx)(j.Ip, {
                        orientation: "auto",
                        className: O.XG,
                        children: (0, n.jsxs)("div", {
                            className: O.zH,
                            children: [
                                ej,
                                (0, n.jsx)(v.D, {
                                    variant: "heading-xl/semibold",
                                    color: "text-strong",
                                    children: V.name,
                                }),
                                null != V.description && "" !== V.description
                                    ? (0, n.jsx)(o.E, {
                                          variant: "body-md/normal",
                                          color: "text-default",
                                          className: O.h_,
                                          children: V.description,
                                      })
                                    : null,
                                null != ex ? (0, n.jsx)(C.hx, { originalCreator: ex, guildId: d }) : null,
                                eg.length > 0
                                    ? (0, n.jsxs)("div", {
                                          className: O.mK,
                                          children: [
                                              (0, n.jsx)(o.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-subtle",
                                                  children: K.intl.string(H.default.BqNMms),
                                              }),
                                              (0, n.jsx)("ul", {
                                                  className: O.Ge,
                                                  children: eg.map((e) => {
                                                      let { icon: t, label: l, hint: a } = e,
                                                          s = S.P[t];
                                                      return (0, n.jsxs)(
                                                          "li",
                                                          {
                                                              className: O.nM,
                                                              children: [
                                                                  (0, n.jsx)(s, {
                                                                      size: "refresh_sm",
                                                                      color: "currentColor",
                                                                      "aria-hidden": !0,
                                                                  }),
                                                                  (0, n.jsx)(o.E, {
                                                                      variant: "body-md/medium",
                                                                      color: "text-default",
                                                                      lineClamp: 1,
                                                                      children: l,
                                                                  }),
                                                                  null != a
                                                                      ? (0, n.jsx)(o.E, {
                                                                            className: O.aK,
                                                                            variant: "body-xs/normal",
                                                                            color: "text-subtle",
                                                                            children: a,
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
                                null != ef
                                    ? (0, n.jsxs)(y.e, {
                                          size: "md",
                                          fullWidth: !0,
                                          children: [
                                              (0, n.jsx)(g.$, {
                                                  variant: "secondary",
                                                  icon: N.MagicWandIcon,
                                                  text: K.intl.string(K.t.bt75uw),
                                                  onClick: () => {
                                                      (t(), (0, k.A)(ef, V.id));
                                                  },
                                              }),
                                              (0, n.jsx)(g.$, {
                                                  variant: "secondary",
                                                  text: K.intl.string(K.t.RDE0Sc),
                                                  onClick: () => {
                                                      var e;
                                                      (t(),
                                                          (e = ef.id),
                                                          (0, Z.mM)(async () => {
                                                              let { default: t } = await Promise.all([
                                                                  l.e(730931),
                                                                  l.e(481442),
                                                                  l.e(837687),
                                                                  l.e(441532),
                                                                  l.e(422716),
                                                                  l.e(843328),
                                                                  l.e(594617),
                                                              ]).then(l.bind(l, 351392));
                                                              return (l) => (0, n.jsx)(t, { ...l, projectId: e });
                                                          }));
                                                  },
                                              }),
                                          ],
                                      })
                                    : Y
                                      ? (0, n.jsx)(y.e, {
                                            size: "md",
                                            fullWidth: !0,
                                            children: (0, n.jsx)(g.$, {
                                                variant: "primary",
                                                text: K.intl.string(H.default.XWgAfc),
                                                onClick: () => {
                                                    (t(), (0, F.A)(Q, d, b ?? void 0));
                                                },
                                            }),
                                        })
                                      : null,
                            ],
                        }),
                    }),
                    (0, n.jsx)("div", {
                        className: O.xL,
                        children:
                            ep && null == eh
                                ? null
                                : (0, n.jsx)(C.Ay, {
                                      creator: eh,
                                      guildId: d,
                                      surface: (0, E.X)(Q, d),
                                      onBeforeOpenConjure: t,
                                  }),
                    }),
                ],
            }),
        ],
    });
}
function Y(e) {
    let { applicationId: t, guildId: l, channelId: s = null, ticket: i, transitionState: c, onClose: u } = e,
        m = (0, Q.A)(t, i),
        x = a.useRef((0, r.vq)(document.activeElement, HTMLElement) ? document.activeElement : null);
    return (0, n.jsx)(d.d, {
        transitionState: c,
        onClose: u,
        size: "xxl",
        maxHeight: "viewport",
        returnRef: x,
        "aria-label": "ready" === m.type ? m.application.name : K.intl.string(K.t.ZTNur7),
        children: (0, n.jsxs)("div", {
            className: O.Gt,
            children: [
                (0, n.jsx)("div", {
                    className: O.VN,
                    children: (0, n.jsx)(h.K, {
                        icon: b.XLargeIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        "aria-label": K.intl.string(K.t.cpT0Cq),
                        onClick: u,
                    }),
                }),
                "ready" === m.type
                    ? (0, n.jsx)(V, { shared: m, guildId: l, channelId: s, ticket: i, onClose: u })
                    : (0, n.jsx)("div", {
                          className: O.dw,
                          children: (0, n.jsx)("div", {
                              className: O.JU,
                              children:
                                  "loading" === m.type
                                      ? (0, n.jsx)(f.y, {})
                                      : (0, n.jsx)(o.E, {
                                            variant: "body-md/normal",
                                            color: "text-default",
                                            role: "status",
                                            children: K.intl.string(
                                                "expired" === m.type ? H.default.wahvH2 : H.default.mQma36,
                                            ),
                                        }),
                          }),
                      }),
            ],
        }),
    });
}
