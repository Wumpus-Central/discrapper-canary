l.d(e, { A: () => W });
var n = l(477900),
    a = l(582128),
    i = l(333007),
    r = l(404778),
    s = l(331322),
    o = l(834730),
    c = l(123292),
    u = l(43990),
    d = l(858899),
    x = l(866665),
    g = l(95477),
    h = l(173936),
    m = l(957565),
    b = l(792996);
let f = [1800, 3600, 21600, 43200, 86400, 604800];
function j(t) {
    return t < 3600
        ? b.intl.formatToPlainString(b.t.iXLF9W, { minutes: t / 60 })
        : t < 86400
          ? b.intl.formatToPlainString(b.t.xCjYxK, { hours: t / 3600 })
          : b.intl.formatToPlainString(b.t["k2UNz+"], { days: t / 86400 });
}
var p = l(855986),
    k = l(73153),
    y = l(233470);
let C = { maxAgeByProjectId: {} },
    v = C;
class S extends p.Ay.PersistedStore {
    static displayName = "ConjureShareLinkMaxAgeStore";
    static persistKey = "ConjureShareLinkMaxAge";
    initialize(t) {
        v = t ?? C;
    }
    getState() {
        return v;
    }
    getMaxAge(t) {
        let e = v.maxAgeByProjectId[t];
        return null != e && f.includes(e) ? e : 604800;
    }
}
let E = new S(k.h, {
    CONJURE_SHARE_LINK_MAX_AGE_SET: function (t) {
        let { projectId: e, maxAge: l } = t;
        return v.maxAgeByProjectId[e] !== l && ((v = { maxAgeByProjectId: { ...v.maxAgeByProjectId, [e]: l } }), !0);
    },
});
function A(t, e) {
    let l,
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        a = `https://${window.GLOBAL_ENV.RELEASE_CHANNEL.startsWith("staging") ? "conjure.town" : "conjure.city"}/${t}/${
            "" ===
            (l = e
                .normalize("NFKD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .slice(0, 48)
                .replace(/^-+|-+$/g, ""))
                ? "app"
                : l
        }`;
    return null == n ? a : `${a}/${n}`;
}
var w = l(620632),
    B = l(652215),
    P = l(314116),
    _ = l(691885),
    L = l(258576);
function N(t) {
    let { shareLink: e, isOwner: l, onSaved: i } = t,
        { maxAge: r, setMaxAge: o, pending: c, disabled: x, resetLinks: g } = e,
        [h, m] = a.useState(r),
        p = a.useMemo(() => f.map((t) => ({ id: String(t), label: j(t), value: t })), []),
        k = a.useCallback(async () => {
            (await g())
                ? (0, d.P0)({ text: b.intl.string(L.default.w9w1Zh), variant: "success" })
                : (0, d.P0)({ text: b.intl.string(L.default["5lL390"]), variant: "critical" });
        }, [g]),
        y = a.useCallback(() => {
            (0, P.A)({
                title: b.intl.string(L.default.LQawVH),
                subtitle: b.intl.string(L.default.xBBqXx),
                confirmText: b.intl.string(L.default.oq0hBy),
                variant: "critical",
                onConfirm: k,
            });
        }, [k]),
        C = a.useCallback(() => {
            (h !== r && o(h), i());
        }, [h, r, o, i]);
    return (0, n.jsxs)(s.B, {
        gap: 12,
        children: [
            (0, n.jsx)(_.l, {
                selectionMode: "single",
                label: b.intl.string(L.default.eMlOXz),
                options: p,
                value: h,
                onSelectionChange: (t) => m(t),
                disabled: x || c,
                fullWidth: !0,
                autoFocus: !0,
            }),
            (0, n.jsxs)(s.B, {
                direction: "horizontal",
                justify: l ? "space-between" : "end",
                children: [
                    l
                        ? (0, n.jsx)(u.$, {
                              variant: "critical-secondary",
                              size: "sm",
                              text: b.intl.string(L.default.oq0hBy),
                              disabled: x || c,
                              onClick: y,
                          })
                        : null,
                    (0, n.jsx)(u.$, {
                        variant: "primary",
                        size: "sm",
                        text: b.intl.string(b.t["R3BPH+"]),
                        disabled: x || c,
                        onClick: C,
                    }),
                ],
            }),
        ],
    });
}
var R = l(265872),
    I = l(165862),
    z = l(477782),
    O = l(559106),
    M = l(847374),
    T = l(883282);
function $(t) {
    let { sharing: e } = t,
        { isOwner: l, options: i, mode: r, canChange: c, changing: u, changeMode: d } = e,
        [x, g] = a.useState(!1),
        h = a.useCallback(() => g(!1), []),
        m = a.useCallback(() => g((t) => !t), []),
        f = a.useRef(null),
        j = a.useId(),
        p = b.intl.string(L.default.jDBYrs),
        k = i.find((t) => t.value === r),
        y = !c || u;
    return (0, n.jsxs)("div", {
        className: T.n,
        children: [
            (0, n.jsxs)(s.B, {
                gap: 4,
                children: [
                    (0, n.jsx)(o.E, { id: j, variant: "body-md/medium", color: "text-strong", children: p }),
                    l
                        ? null
                        : (0, n.jsx)(o.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              children: b.intl.string(L.default.WLBlI4),
                          }),
                ],
            }),
            (0, n.jsx)(R.Y, {
                targetElementRef: f,
                shouldShow: x && !y,
                onRequestClose: h,
                position: "bottom",
                align: "right",
                animation: R.Y.Animation.NONE,
                renderPopout: (t) => {
                    let { closePopout: e } = t;
                    return (0, n.jsx)(I.W, {
                        navId: "conjure-sharing-mode",
                        "aria-label": p,
                        onClose: e,
                        onSelect: e,
                        children: i.map((t) =>
                            (0, n.jsx)(
                                z.iD,
                                {
                                    id: `conjure-sharing-mode-${t.value}`,
                                    group: "conjure-sharing-mode",
                                    label: t.label,
                                    checked: t.value === r,
                                    action: () => {
                                        (h(), t.value !== r && d(t.value));
                                    },
                                },
                                t.value,
                            ),
                        ),
                    });
                },
                children: (t, e) => {
                    let { onClick: l, ...a } = t,
                        { isShown: i } = e;
                    return (0, n.jsx)(O.vN, {
                        children: (0, n.jsxs)("button", {
                            ...a,
                            ref: f,
                            type: "button",
                            className: T.h,
                            "aria-labelledby": j,
                            "aria-haspopup": "menu",
                            "aria-expanded": i,
                            disabled: y,
                            onClick: m,
                            children: [
                                (0, n.jsx)(o.E, {
                                    tag: "span",
                                    variant: "body-md/medium",
                                    color: "none",
                                    children: k?.label,
                                }),
                                (0, n.jsx)(M.ChevronSmallDownIcon, { size: "sm", color: "currentColor" }),
                            ],
                        }),
                    });
                },
            }),
        ],
    });
}
function W(t) {
    let { project: e, sharing: l } = t,
        { isOwner: d, mode: x, changing: g, loadFailed: h } = l,
        m = (function (t, e) {
            let { mode: l, isOwner: n, canChange: i, changing: r, changeMode: s } = e,
                { id: o, application_id: c, name: u } = t,
                d = (0, p.bG)([E], () => E.getMaxAge(o)),
                [x, g] = a.useState(null),
                [h, m] = a.useState(!1),
                [b, f] = a.useState(!1),
                j = "link" === l,
                [C, v] = a.useState(j);
            j !== C && (v(j), g(null), f(!1), j || m(!1));
            let S = a.useRef(0);
            a.useLayoutEffect(() => {
                j || (S.current += 1);
            }, [j]);
            let P = a.useCallback(
                    (t) => {
                        (k.h.dispatch({ type: "CONJURE_SHARE_LINK_MAX_AGE_SET", projectId: o, maxAge: t }),
                            g(null),
                            f(!1));
                    },
                    [o],
                ),
                _ = A(c, u),
                L = a.useCallback(async () => {
                    (m(!0), f(!1));
                    let t = null;
                    if ("collaborators" !== l || (await s("link"))) {
                        let e = S.current;
                        try {
                            let l = await (async function (t, e) {
                                let { body: l } = await w.Bo.post({
                                    url: B.Rsh.CONJURE_PROJECT_REMIX_TICKET(t),
                                    body: { share_max_age: e },
                                    rejectWithError: !0,
                                });
                                return l.ticket;
                            })(o, d);
                            if (S.current !== e) return null;
                            ((t = A(c, u, l)), g(t));
                        } catch {
                            if (S.current !== e) return null;
                            f(!0);
                        }
                    }
                    return (m(!1), t);
                }, [l, s, o, c, u, d]),
                N = a.useCallback(async () => {
                    m(!0);
                    let t = S.current,
                        e = !0;
                    try {
                        (await (0, y.CW)(o, { reset_share_links: !0 }), g(null), f(!1));
                    } catch {
                        e = !1;
                    }
                    return (S.current === t && m(!1), e);
                }, [o]),
                R = j ? x : null;
            return {
                link: R ?? _,
                readyLink: "public" === l ? _ : R,
                maxAge: d,
                setMaxAge: P,
                pending: h,
                mintFailed: b,
                ownerOnly: "collaborators" === l && !n,
                disabled: null == l || (r && !h) || ("collaborators" === l && !i),
                prepareLink: L,
                resetLinks: N,
            };
        })(e, l),
        [f, C] = a.useState(!1),
        v = a.useRef(null);
    f && "link" !== x && C(!1);
    let S = a.useCallback(() => {
            ((0, i.flushSync)(() => C(!1)), v.current?.focus());
        }, []),
        P = null;
    return (
        "link" === x &&
            (P = f
                ? (0, n.jsxs)(n.Fragment, {
                      children: [(0, n.jsx)(r.c, {}), (0, n.jsx)(N, { shareLink: m, isOwner: d, onSaved: S })],
                  })
                : (0, n.jsxs)(s.B, {
                      direction: "horizontal",
                      gap: 4,
                      align: "center",
                      wrap: !0,
                      children: [
                          (0, n.jsx)(o.E, {
                              variant: "body-xs/normal",
                              color: "text-muted",
                              children: b.intl.formatToPlainString(L.default.BrzFak, { duration: j(m.maxAge) }),
                          }),
                          (0, n.jsx)(c.Q, {
                              buttonRef: v,
                              textVariant: "body-xs/medium",
                              text: b.intl.string(b.t["VNe8P/"]),
                              onClick: () => C(!0),
                          }),
                      ],
                  })),
        (0, n.jsxs)(s.B, {
            gap: 16,
            children: [
                (0, n.jsxs)(s.B, { gap: f ? 16 : 8, children: [(0, n.jsx)(K, { shareLink: m }), P] }),
                (0, n.jsx)(r.c, {}),
                (0, n.jsx)($, { sharing: l }),
                h && !g && "public" !== x
                    ? (0, n.jsxs)(s.B, {
                          direction: "horizontal",
                          gap: 8,
                          align: "center",
                          children: [
                              (0, n.jsx)(o.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  children: b.intl.string(L.default["0e9nOP"]),
                              }),
                              (0, n.jsx)(u.$, {
                                  variant: "secondary",
                                  size: "sm",
                                  text: b.intl.string(b.t["5911Lb"]),
                                  onClick: l.reload,
                              }),
                          ],
                      })
                    : null,
                l.saveFailed
                    ? (0, n.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: b.intl.string(L.default.wzqQPR),
                      })
                    : null,
            ],
        })
    );
}
function K(t) {
    let { shareLink: e } = t,
        { link: l, readyLink: i, pending: r, mintFailed: c, ownerOnly: u, disabled: f, prepareLink: j } = e,
        p = a.useCallback(async () => {
            let t = i ?? (await j());
            null != t &&
                (0, m.C)(
                    t,
                    () => (0, d.P0)({ text: b.intl.string(b.t["L/PwZf"]), variant: "success" }),
                    () => (0, d.P0)({ text: b.intl.string(L.default["8m6QAX"]), variant: "critical" }),
                );
        }, [i, j]),
        k = b.intl.string(b.t.WqhZss);
    return (0, n.jsxs)(s.B, {
        gap: 8,
        children: [
            (0, n.jsx)(x.m, {
                text: u ? b.intl.string(L.default["b/B1S+"]) : null,
                asContainer: !0,
                tag: "div",
                children: (0, n.jsx)(g.k, {
                    "aria-label": b.intl.string(L.default.IPmhvk),
                    value: l,
                    readOnly: !0,
                    fullWidth: !0,
                    disabled: f || r,
                    onClick: p,
                    trailing: {
                        icon: h.LinkIcon,
                        "aria-label": k,
                        tooltip: f ? void 0 : k,
                        loading: r,
                        disabled: f,
                        onClick: p,
                    },
                }),
            }),
            c
                ? (0, n.jsx)(o.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      children: b.intl.string(L.default.KIrnzC),
                  })
                : null,
        ],
    });
}
