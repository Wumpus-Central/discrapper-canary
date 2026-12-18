l.d(t, { default: () => $ });
var a = l(477900),
    n = l(582128),
    s = l(621466),
    i = l(234103),
    r = l(289873),
    d = l(834730),
    u = l(43990),
    o = l(95362),
    c = l(534514),
    m = l(825484),
    h = l(408278),
    x = l(972213),
    p = l(343030),
    f = l(11411),
    y = l(631030),
    j = l(827656),
    v = l(976860),
    g = l(751841),
    N = l(71393),
    A = l(246338),
    b = l(104299),
    E = l(78921),
    C = l(95264);
l(321073);
var I = l(951178),
    k = l(984782),
    w = l(817784),
    M = l(146587),
    T = l(991690),
    _ = l(855986),
    z = l(620632),
    S = l(456006),
    L = l(91242),
    P = l(457827),
    G = l(616233),
    H = l(165610),
    U = l(77369),
    K = l(708225);
function X(e) {
    let { onClose: t, ...l } = e,
        { shared: s, guildId: i, ticket: h } = l,
        { project: x, application: U, canRemix: X } = s,
        {
            frameId: $,
            demo: q,
            state: D,
            retry: Q,
        } = (function (e) {
            let { shared: t, guildId: l, channelId: a, ticket: s } = e,
                { project: i, application: r } = t,
                d = (0, G.C)(i, r, { guildId: l, channelId: a }),
                [u, o] = n.useState(!1),
                c = u ? void 0 : d?.guildId,
                m = d?.channelId,
                h = r.id,
                x = n.useId(),
                [{ attempt: p, startAt: f }, y] = n.useState({ attempt: 0, startAt: 0 }),
                [j, v] = n.useState(),
                g = n.useMemo(() => {
                    let e = `share-${x}-${p}`;
                    return null == c
                        ? { type: T.U.DEMO, instanceKey: e }
                        : null == m
                          ? { type: T.U.MAIN, shareModalId: e }
                          : { type: T.U.APP_CHANNEL, channelId: m, guildId: c, shareModalId: e };
                }, [c, m, x, p]),
                N = (0, H.VA)(h, g),
                A = g.type === T.U.DEMO,
                b = (0, _.bG)([L.A], () => (0, H.ny)(L.A.getFrame(N))?.data.demoStatus, [N]),
                E = i.application_id === h;
            n.useEffect(() => {
                if (!E) return;
                let e = !1;
                async function t() {
                    try {
                        (await (0, S.launchFrame)({
                            applicationId: h,
                            surface: g,
                            showErrorModal: !1,
                            ...(A
                                ? { shareTicket: s }
                                : { launch: { entry: "share", sourceChannelId: a ?? void 0, sourceGuildId: l } }),
                        }),
                            e || v({ id: N, state: "ready" }));
                    } catch (t) {
                        if (e) return;
                        if (!A && t instanceof z.oh && (403 === t.status || 404 === t.status)) return void o(!0);
                        v({ id: N, state: "failed" });
                    }
                }
                let n = f - Date.now(),
                    i = n > 0 ? setTimeout(t, n) : null;
                return (
                    null == i && t(),
                    () => {
                        (null != i && clearTimeout(i), (e = !0), (0, P.r)(N));
                    }
                );
            }, [h, a, A, N, l, E, f, g, s]);
            let C = j?.id === N ? j.state : void 0,
                I = A && "ready" === C && null == b;
            return (
                n.useEffect(() => {
                    if (!I) return;
                    let e = setTimeout(() => v({ id: N, state: "failed" }), 12e4);
                    return () => clearTimeout(e);
                }, [N, I]),
                {
                    frameId: N,
                    demo: A,
                    retry: function () {
                        y({ attempt: p + 1, startAt: null != b && "ready" !== b ? b.retryAt : 0 });
                    },
                    state:
                        E && "failed" !== C && (null == b || "ready" === b)
                            ? null == C || I
                                ? A
                                    ? "pending"
                                    : "loading"
                                : "ready"
                            : "failed",
                }
            );
        })(l),
        R = U.getIconURL(96),
        [B, F] = n.useState(),
        { owner: O, isSettled: V } = (0, y.A)(x, !0),
        W = (function (e, t) {
            let l = e.supported_surfaces ?? [],
                a = [];
            for (let { surface: e, label: n } of (l.includes(I.q7.APP_CHANNEL) &&
                a.push({ icon: "app_channel", label: t, hint: M.intl.string(w.default.xI4N6Q) }),
            (0, k.Zb)(l)))
                a.push({ icon: e, label: n });
            return a;
        })(x, U.name);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)("div", {
                className: K.dw,
                children:
                    "ready" === D
                        ? (0, a.jsx)(f.A, { frameId: $, level: p.A.AboveAppContent, className: K.aC })
                        : "loading" === D
                          ? (0, a.jsx)(r.y, {})
                          : (0, a.jsxs)("div", {
                                className: K.lm,
                                children: [
                                    (0, a.jsx)(d.E, {
                                        variant: "body-md/normal",
                                        color: "text-default",
                                        role: "status",
                                        children: M.intl.string(
                                            "pending" === D
                                                ? w.default.ierTQT
                                                : q
                                                  ? w.default.X0c9Bw
                                                  : w.default.yP8QfR,
                                        ),
                                    }),
                                    "failed" === D
                                        ? (0, a.jsx)(u.$, {
                                              size: "sm",
                                              variant: "secondary",
                                              text: M.intl.string(M.t["5911Lb"]),
                                              onClick: Q,
                                          })
                                        : null,
                                ],
                            }),
            }),
            (0, a.jsx)("div", {
                className: K.pz,
                children: (0, a.jsxs)(o.Ip, {
                    orientation: "auto",
                    className: K.XG,
                    children: [
                        (0, a.jsxs)("div", {
                            className: K.zH,
                            children: [
                                null != R && R !== B
                                    ? (0, a.jsx)("img", { src: R, onError: () => F(R), className: K.Kk, alt: "" })
                                    : (0, a.jsx)(b.A, {
                                          applicationId: U.id,
                                          name: U.name,
                                          glyphSize: 24,
                                          className: K.Kk,
                                      }),
                                (0, a.jsx)(c.D, {
                                    variant: "heading-xl/semibold",
                                    color: "text-strong",
                                    children: U.name,
                                }),
                                null != U.description && "" !== U.description
                                    ? (0, a.jsx)(d.E, {
                                          variant: "body-md/normal",
                                          color: "text-default",
                                          className: K.h_,
                                          children: U.description,
                                      })
                                    : null,
                                q
                                    ? (0, a.jsx)(d.E, {
                                          variant: "body-sm/normal",
                                          color: "text-subtle",
                                          children: M.intl.string(w.default["cYSEh+"]),
                                      })
                                    : null,
                                W.length > 0
                                    ? (0, a.jsxs)("div", {
                                          className: K.mK,
                                          children: [
                                              (0, a.jsx)(d.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-subtle",
                                                  children: M.intl.string(w.default.BqNMms),
                                              }),
                                              (0, a.jsx)("ul", {
                                                  className: K.Ge,
                                                  children: W.map((e) => {
                                                      let { icon: t, label: l, hint: n } = e,
                                                          s = E.P[t];
                                                      return (0, a.jsxs)(
                                                          "li",
                                                          {
                                                              className: K.nM,
                                                              children: [
                                                                  (0, a.jsx)(s, {
                                                                      size: "refresh_sm",
                                                                      color: "currentColor",
                                                                      "aria-hidden": !0,
                                                                  }),
                                                                  (0, a.jsx)(d.E, {
                                                                      variant: "body-md/medium",
                                                                      color: "text-default",
                                                                      lineClamp: 1,
                                                                      children: l,
                                                                  }),
                                                                  null != n
                                                                      ? (0, a.jsx)(d.E, {
                                                                            className: K.aK,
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
                                (0, a.jsxs)(m.e, {
                                    size: "md",
                                    fullWidth: !0,
                                    children: [
                                        X
                                            ? (0, a.jsx)(u.$, {
                                                  variant: "primary",
                                                  text: M.intl.string(w.default.XWgAfc),
                                                  onClick: () => {
                                                      (t(), (0, C.A)(x, i, h ?? void 0));
                                                  },
                                              })
                                            : null,
                                        (0, a.jsx)(u.$, {
                                            variant: "secondary",
                                            text: M.intl.string(w.default["wjP/aC"]),
                                            onClick: () => {
                                                let e, l;
                                                (t(),
                                                    (l =
                                                        null != (e = null != i ? N.A.getGuild(i) : null) &&
                                                        (0, A.sM)(e, "openConjureMakeYourOwn")
                                                            ? e.id
                                                            : null),
                                                    (0, v.pX)(null != l ? (0, g.EB)(l) : (0, g.hU)(null)));
                                            },
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        (0, a.jsx)("div", {
                            className: K.xL,
                            children: V && null == O ? null : (0, a.jsx)(j.A, { creator: O, guildId: i }),
                        }),
                    ],
                }),
            }),
        ],
    });
}
function $(e) {
    let { applicationId: t, guildId: l, channelId: u = null, ticket: o, transitionState: c, onClose: m } = e,
        p = (0, U.A)(t, o),
        f = n.useRef((0, s.vq)(document.activeElement, HTMLElement) ? document.activeElement : null);
    return (0, a.jsx)(i.d, {
        transitionState: c,
        onClose: m,
        size: "xxl",
        maxHeight: "viewport",
        returnRef: f,
        "aria-label": "ready" === p.type ? p.application.name : M.intl.string(M.t.ZTNur7),
        children: (0, a.jsxs)("div", {
            className: K.Gt,
            children: [
                (0, a.jsx)("div", {
                    className: K.VN,
                    children: (0, a.jsx)(h.K, {
                        icon: x.XLargeIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        "aria-label": M.intl.string(M.t.cpT0Cq),
                        onClick: m,
                    }),
                }),
                "ready" === p.type
                    ? (0, a.jsx)(X, { shared: p, guildId: l, channelId: u, ticket: o, onClose: m })
                    : (0, a.jsx)("div", {
                          className: K.dw,
                          children:
                              "loading" === p.type
                                  ? (0, a.jsx)(r.y, {})
                                  : (0, a.jsx)(d.E, {
                                        variant: "body-md/normal",
                                        color: "text-default",
                                        role: "status",
                                        children: M.intl.string(
                                            "expired" === p.type ? w.default.wahvH2 : w.default.mQma36,
                                        ),
                                    }),
                      }),
            ],
        }),
    });
}
