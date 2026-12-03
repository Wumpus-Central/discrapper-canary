n.d(e, { A: () => W });
var l = n(477900),
    a = n(582128),
    i = n(333007),
    r = n(404778),
    s = n(331322),
    o = n(834730),
    c = n(123292),
    u = n(821609),
    d = n(858899),
    x = n(866665),
    g = n(95477),
    h = n(173936),
    f = n(957565),
    m = n(792996);
let b = [1800, 3600, 21600, 43200, 86400, 604800];
function j(t) {
    return t < 3600
        ? m.intl.formatToPlainString(m.t.iXLF9W, { minutes: t / 60 })
        : t < 86400
          ? m.intl.formatToPlainString(m.t.xCjYxK, { hours: t / 3600 })
          : m.intl.formatToPlainString(m.t["k2UNz+"], { days: t / 86400 });
}
var p = n(855986),
    k = n(73153),
    v = n(233470);
let y = { maxAgeByProjectId: {} },
    C = y;
class S extends p.Ay.PersistedStore {
    static displayName = "ConjureShareLinkMaxAgeStore";
    static persistKey = "ConjureShareLinkMaxAge";
    initialize(t) {
        C = t ?? y;
    }
    getState() {
        return C;
    }
    getMaxAge(t) {
        let e = C.maxAgeByProjectId[t];
        return null != e && b.includes(e) ? e : 604800;
    }
}
let E = new S(k.h, {
    CONJURE_SHARE_LINK_MAX_AGE_SET: function (t) {
        let { projectId: e, maxAge: n } = t;
        return C.maxAgeByProjectId[e] !== n && ((C = { maxAgeByProjectId: { ...C.maxAgeByProjectId, [e]: n } }), !0);
    },
});
function A(t, e) {
    let n,
        l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        a = `https://${window.GLOBAL_ENV.RELEASE_CHANNEL.startsWith("staging") ? "conjure.town" : "conjure.city"}/${t}/${
            "" ===
            (n = e
                .normalize("NFKD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .slice(0, 48)
                .replace(/^-+|-+$/g, ""))
                ? "app"
                : n
        }`;
    return null == l ? a : `${a}/${l}`;
}
var w = n(620632),
    B = n(652215),
    P = n(314116),
    _ = n(691885),
    L = n(258576);
function I(t) {
    let { shareLink: e, isOwner: n, onSaved: i } = t,
        { maxAge: r, setMaxAge: o, pending: c, disabled: x, resetLinks: g } = e,
        [h, f] = a.useState(r),
        p = a.useMemo(() => b.map((t) => ({ id: String(t), label: j(t), value: t })), []),
        k = a.useCallback(async () => {
            (await g())
                ? (0, d.P0)({ text: m.intl.string(L.default.w9w1Zh), variant: "success" })
                : (0, d.P0)({ text: m.intl.string(L.default["5lL390"]), variant: "critical" });
        }, [g]),
        v = a.useCallback(() => {
            (0, P.A)({
                title: m.intl.string(L.default.LQawVH),
                subtitle: m.intl.string(L.default.xBBqXx),
                confirmText: m.intl.string(L.default.oq0hBy),
                variant: "critical",
                onConfirm: k,
            });
        }, [k]),
        y = a.useCallback(() => {
            (h !== r && o(h), i());
        }, [h, r, o, i]);
    return (0, l.jsxs)(s.B, {
        gap: 12,
        children: [
            (0, l.jsx)(_.l, {
                selectionMode: "single",
                label: m.intl.string(L.default.eMlOXz),
                options: p,
                value: h,
                onSelectionChange: (t) => f(t),
                disabled: x || c,
                fullWidth: !0,
                autoFocus: !0,
            }),
            (0, l.jsxs)(s.B, {
                direction: "horizontal",
                justify: n ? "space-between" : "end",
                children: [
                    n
                        ? (0, l.jsx)(u.$, {
                              variant: "critical-secondary",
                              size: "sm",
                              text: m.intl.string(L.default.oq0hBy),
                              disabled: x || c,
                              onClick: v,
                          })
                        : null,
                    (0, l.jsx)(u.$, {
                        variant: "primary",
                        size: "sm",
                        text: m.intl.string(m.t["R3BPH+"]),
                        disabled: x || c,
                        onClick: y,
                    }),
                ],
            }),
        ],
    });
}
var N = n(265872),
    R = n(165862),
    z = n(477782),
    O = n(559106),
    M = n(847374),
    T = n(883282);
function $(t) {
    let { sharing: e } = t,
        { isOwner: n, options: i, mode: r, canChange: c, changing: u, changeMode: d } = e,
        [x, g] = a.useState(!1),
        h = a.useCallback(() => g(!1), []),
        f = a.useCallback(() => g((t) => !t), []),
        b = a.useRef(null),
        j = a.useId(),
        p = m.intl.string(L.default.jDBYrs),
        k = i.find((t) => t.value === r),
        v = !c || u;
    return (0, l.jsxs)("div", {
        className: T.n,
        children: [
            (0, l.jsxs)(s.B, {
                gap: 4,
                children: [
                    (0, l.jsx)(o.E, { id: j, variant: "body-md/medium", color: "text-strong", children: p }),
                    n
                        ? null
                        : (0, l.jsx)(o.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              children: m.intl.string(L.default.WLBlI4),
                          }),
                ],
            }),
            (0, l.jsx)(N.Y, {
                targetElementRef: b,
                shouldShow: x && !v,
                onRequestClose: h,
                position: "bottom",
                align: "right",
                animation: N.Y.Animation.NONE,
                renderPopout: (t) => {
                    let { closePopout: e } = t;
                    return (0, l.jsx)(R.W, {
                        navId: "conjure-sharing-mode",
                        "aria-label": p,
                        onClose: e,
                        onSelect: e,
                        children: i.map((t) =>
                            (0, l.jsx)(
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
                    let { onClick: n, ...a } = t,
                        { isShown: i } = e;
                    return (0, l.jsx)(O.vN, {
                        children: (0, l.jsxs)("button", {
                            ...a,
                            ref: b,
                            type: "button",
                            className: T.h,
                            "aria-labelledby": j,
                            "aria-haspopup": "menu",
                            "aria-expanded": i,
                            disabled: v,
                            onClick: f,
                            children: [
                                (0, l.jsx)(o.E, {
                                    tag: "span",
                                    variant: "body-md/medium",
                                    color: "none",
                                    children: k?.label,
                                }),
                                (0, l.jsx)(M.ChevronSmallDownIcon, { size: "sm", color: "currentColor" }),
                            ],
                        }),
                    });
                },
            }),
        ],
    });
}
function W(t) {
    let { project: e, sharing: n } = t,
        { isOwner: d, mode: x, changing: g, loadFailed: h } = n,
        f = (function (t, e) {
            let { mode: n, isOwner: l, canChange: i, changing: r, changeMode: s } = e,
                { id: o, application_id: c, name: u } = t,
                d = (0, p.bG)([E], () => E.getMaxAge(o)),
                [x, g] = a.useState(null),
                [h, f] = a.useState(!1),
                [m, b] = a.useState(!1),
                j = "link" === n,
                [y, C] = a.useState(j);
            j !== y && (C(j), g(null), b(!1), j || f(!1));
            let S = a.useRef(0);
            a.useLayoutEffect(() => {
                j || (S.current += 1);
            }, [j]);
            let P = a.useCallback(
                    (t) => {
                        (k.h.dispatch({ type: "CONJURE_SHARE_LINK_MAX_AGE_SET", projectId: o, maxAge: t }),
                            g(null),
                            b(!1));
                    },
                    [o],
                ),
                _ = A(c, u),
                L = a.useCallback(async () => {
                    (f(!0), b(!1));
                    let t = null;
                    if ("collaborators" !== n || (await s("link"))) {
                        let e = S.current;
                        try {
                            let n = await (async function (t, e) {
                                let { body: n } = await w.Bo.post({
                                    url: B.Rsh.CONJURE_PROJECT_REMIX_TICKET(t),
                                    body: { share_max_age: e },
                                    rejectWithError: !0,
                                });
                                return n.ticket;
                            })(o, d);
                            if (S.current !== e) return null;
                            ((t = A(c, u, n)), g(t));
                        } catch {
                            if (S.current !== e) return null;
                            b(!0);
                        }
                    }
                    return (f(!1), t);
                }, [n, s, o, c, u, d]),
                I = a.useCallback(async () => {
                    f(!0);
                    let t = S.current,
                        e = !0;
                    try {
                        (await (0, v.CW)(o, { reset_share_links: !0 }), g(null), b(!1));
                    } catch {
                        e = !1;
                    }
                    return (S.current === t && f(!1), e);
                }, [o]),
                N = j ? x : null;
            return {
                link: N ?? _,
                readyLink: "public" === n ? _ : N,
                maxAge: d,
                setMaxAge: P,
                pending: h,
                mintFailed: m,
                ownerOnly: "collaborators" === n && !l,
                disabled: null == n || (r && !h) || ("collaborators" === n && !i),
                prepareLink: L,
                resetLinks: I,
            };
        })(e, n),
        [b, y] = a.useState(!1),
        C = a.useRef(null);
    b && "link" !== x && y(!1);
    let S = a.useCallback(() => {
            ((0, i.flushSync)(() => y(!1)), C.current?.focus());
        }, []),
        P = null;
    return (
        "link" === x &&
            (P = b
                ? (0, l.jsxs)(l.Fragment, {
                      children: [(0, l.jsx)(r.c, {}), (0, l.jsx)(I, { shareLink: f, isOwner: d, onSaved: S })],
                  })
                : (0, l.jsxs)(s.B, {
                      direction: "horizontal",
                      gap: 4,
                      align: "center",
                      wrap: !0,
                      children: [
                          (0, l.jsx)(o.E, {
                              variant: "body-xs/normal",
                              color: "text-muted",
                              children: m.intl.formatToPlainString(L.default.BrzFak, { duration: j(f.maxAge) }),
                          }),
                          (0, l.jsx)(c.Q, {
                              buttonRef: C,
                              textVariant: "body-xs/medium",
                              text: m.intl.string(m.t["VNe8P/"]),
                              onClick: () => y(!0),
                          }),
                      ],
                  })),
        (0, l.jsxs)(s.B, {
            gap: 16,
            children: [
                (0, l.jsxs)(s.B, { gap: b ? 16 : 8, children: [(0, l.jsx)(K, { shareLink: f }), P] }),
                (0, l.jsx)(r.c, {}),
                (0, l.jsx)($, { sharing: n }),
                h && !g && "public" !== x
                    ? (0, l.jsxs)(s.B, {
                          direction: "horizontal",
                          gap: 8,
                          align: "center",
                          children: [
                              (0, l.jsx)(o.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  children: m.intl.string(L.default["0e9nOP"]),
                              }),
                              (0, l.jsx)(u.$, {
                                  variant: "secondary",
                                  size: "sm",
                                  text: m.intl.string(m.t["5911Lb"]),
                                  onClick: n.reload,
                              }),
                          ],
                      })
                    : null,
                n.saveFailed
                    ? (0, l.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: m.intl.string(L.default.wzqQPR),
                      })
                    : null,
            ],
        })
    );
}
function K(t) {
    let { shareLink: e } = t,
        { link: n, readyLink: i, pending: r, mintFailed: c, ownerOnly: u, disabled: b, prepareLink: j } = e,
        p = a.useCallback(async () => {
            let t = i ?? (await j());
            null != t &&
                (0, f.C)(
                    t,
                    () => (0, d.P0)({ text: m.intl.string(m.t["L/PwZf"]), variant: "success" }),
                    () => (0, d.P0)({ text: m.intl.string(L.default["8m6QAX"]), variant: "critical" }),
                );
        }, [i, j]),
        k = m.intl.string(m.t.WqhZss);
    return (0, l.jsxs)(s.B, {
        gap: 8,
        children: [
            (0, l.jsx)(x.m, {
                text: u ? m.intl.string(L.default["b/B1S+"]) : null,
                asContainer: !0,
                tag: "div",
                children: (0, l.jsx)(g.k, {
                    "aria-label": m.intl.string(L.default.IPmhvk),
                    value: n,
                    readOnly: !0,
                    fullWidth: !0,
                    disabled: b || r,
                    onClick: p,
                    trailing: {
                        icon: h.LinkIcon,
                        "aria-label": k,
                        tooltip: b ? void 0 : k,
                        loading: r,
                        disabled: b,
                        onClick: p,
                    },
                }),
            }),
            c
                ? (0, l.jsx)(o.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      children: m.intl.string(L.default.KIrnzC),
                  })
                : null,
        ],
    });
}
