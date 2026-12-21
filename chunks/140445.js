l.d(e, { default: () => K });
var n = l(477900),
    r = l(582128),
    i = l(331322),
    a = l(580342),
    s = l(628886),
    u = l(641655),
    c = l(834730),
    o = l(123292),
    d = l(43990),
    g = l(109802),
    x = l(858899),
    f = l(668639),
    p = l(140735),
    h = l(957565),
    m = l(146587);
let b = [1800, 3600, 21600, 43200, 86400, 604800];
function j(t) {
    return t < 3600
        ? m.intl.formatToPlainString(m.t.iXLF9W, { minutes: t / 60 })
        : t < 86400
          ? m.intl.formatToPlainString(m.t.xCjYxK, { hours: t / 3600 })
          : m.intl.formatToPlainString(m.t["k2UNz+"], { days: t / 86400 });
}
var k = l(855986),
    C = l(73153);
let y = { maxAgeByProjectId: {} },
    A = y;
class E extends k.Ay.PersistedStore {
    static displayName = "ConjureShareLinkMaxAgeStore";
    static persistKey = "ConjureShareLinkMaxAge";
    initialize(t) {
        A = t ?? y;
    }
    getState() {
        return A;
    }
    getMaxAge(t) {
        let e = A.maxAgeByProjectId[t];
        return null != e && b.includes(e) ? e : 604800;
    }
}
let S = new E(C.h, {
    CONJURE_SHARE_LINK_MAX_AGE_SET: function (t) {
        let { projectId: e, maxAge: l } = t;
        return A.maxAgeByProjectId[e] !== l && ((A = { maxAgeByProjectId: { ...A.maxAgeByProjectId, [e]: l } }), !0);
    },
});
function v(t, e) {
    let l,
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        r = `https://${window.GLOBAL_ENV.RELEASE_CHANNEL.startsWith("staging") ? "conjure.town" : "conjure.city"}/${t}/${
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
    return null == n ? r : `${r}/${n}`;
}
var L = l(620632),
    B = l(369851),
    _ = l(652215);
async function P(t, e) {
    let { body: l } = await L.Bo.post({
        url: _.Rsh.CONJURE_PROJECT_REMIX_TICKET(t),
        body: { share_max_age: e },
        rejectWithError: !0,
    });
    return ((0, B.g)(t), l.ticket);
}
var N = l(314116),
    R = l(691885),
    w = l(215380);
function T(t) {
    let { shareLink: e, isOwner: l } = t,
        { maxAge: a, setMaxAge: s, pending: u, disabled: c, revokeLinks: o } = e,
        g = r.useMemo(() => b.map((t) => ({ id: String(t), label: j(t), value: t })), []),
        f = r.useCallback(async () => {
            (await o())
                ? (0, x.P0)({ text: m.intl.string(w.default.HzpEcv), variant: "success" })
                : (0, x.P0)({ text: m.intl.string(w.default.NAlaya), variant: "critical" });
        }, [o]),
        p = r.useCallback(() => {
            (0, N.A)({
                title: m.intl.string(w.default.rg38hP),
                subtitle: m.intl.string(w.default.LNDHxq),
                confirmText: m.intl.string(w.default.Zl16qn),
                variant: "critical",
                onConfirm: f,
            });
        }, [f]);
    return (0, n.jsxs)(i.B, {
        gap: 12,
        children: [
            (0, n.jsx)(R.l, {
                selectionMode: "single",
                label: m.intl.string(w.default.eMlOXz),
                options: g,
                value: a,
                onSelectionChange: (t) => s(t),
                disabled: c || u,
                fullWidth: !0,
                autoFocus: !0,
            }),
            l
                ? (0, n.jsx)(i.B, {
                      direction: "horizontal",
                      children: (0, n.jsx)(d.$, {
                          variant: "critical-secondary",
                          size: "sm",
                          text: m.intl.string(w.default.Zl16qn),
                          disabled: c || u,
                          onClick: p,
                      }),
                  })
                : null,
        ],
    });
}
var z = l(352631);
function I(t) {
    let { project: e, sharing: l } = t,
        { isOwner: a, options: s, mode: u, canChange: g, changing: x, loadFailed: f, changeMode: p } = l,
        h = (function (t, e) {
            let { mode: l, changing: n, changeMode: i } = e,
                { id: a, application_id: s, name: u } = t,
                c = (0, k.bG)([S], () => S.getMaxAge(a)),
                [o, d] = r.useState(null),
                [g, x] = r.useState(!1),
                [f, p] = r.useState(!1),
                h = r.useRef(!1),
                m = "link" === l,
                [b, j] = r.useState(m);
            m !== b && (j(m), d(null), p(!1), m || x(!1));
            let y = r.useRef(0);
            r.useLayoutEffect(() => {
                m || ((y.current += 1), (h.current = !1));
            }, [m]);
            let A = r.useCallback(
                    (t) => {
                        (C.h.dispatch({ type: "CONJURE_SHARE_LINK_MAX_AGE_SET", projectId: a, maxAge: t }),
                            d(null),
                            p(!1));
                    },
                    [a],
                ),
                E = v(s, u),
                L = r.useCallback(async () => {
                    if ("public" === l) return E;
                    ((h.current = !0), x(!0), p(!1));
                    let t = null;
                    if ("link" === l || (await i("link"))) {
                        let e = y.current;
                        try {
                            let l = await P(a, c);
                            if (y.current !== e) return null;
                            ((t = v(s, u, l)), d(t));
                        } catch {
                            if (y.current !== e) return null;
                            p(!0);
                        }
                    }
                    return ((h.current = !1), x(!1), t);
                }, [l, E, i, a, s, u, c]);
            r.useEffect(() => {
                if (!m || null != o || f || h.current || n) return;
                let t = !1,
                    e = y.current;
                return (
                    !(async function () {
                        try {
                            let l = await P(a, c);
                            if (t || y.current !== e) return;
                            d(v(s, u, l));
                        } catch {
                            if (t || y.current !== e) return;
                            p(!0);
                        }
                    })(),
                    () => {
                        t = !0;
                    }
                );
            }, [m, o, f, n, a, s, u, c]);
            let B = r.useCallback(async () => {
                    ((h.current = !0), x(!0));
                    let t = y.current,
                        e = await i("collaborators");
                    return (e && (d(null), p(!1)), (h.current = !1), y.current === t && x(!1), e);
                }, [i]),
                _ = m ? o : null;
            return {
                link: _ ?? E,
                readyLink: "public" === l ? E : _,
                maxAge: c,
                setMaxAge: A,
                pending: g,
                mintFailed: f,
                disabled: null == l || (n && !g),
                prepareLink: L,
                revokeLinks: B,
            };
        })(e, l),
        [b, y] = r.useState(!1);
    b && "link" !== u && y(!1);
    let A = s.find((t) => t.value === u),
        E = "public" === u || "link" === u,
        L = a ? ("collaborators" === u ? A?.description : void 0) : m.intl.string(w.default.WLBlI4);
    return (0, n.jsxs)(i.B, {
        gap: 16,
        children: [
            (0, n.jsx)(z.A, {
                options: s,
                value: u,
                loading: null == u && !f,
                disabled: !g || x,
                helperText: L,
                onChange: p,
            }),
            E
                ? (0, n.jsxs)(i.B, {
                      gap: 12,
                      children: [
                          (0, n.jsxs)(i.B, {
                              gap: 8,
                              children: [
                                  (0, n.jsx)(M, { shareLink: h, isTemporary: "link" === u }),
                                  "link" === u
                                      ? (0, n.jsxs)(c.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: [
                                                m.intl.formatToPlainString(w.default.BrzFak, { duration: j(h.maxAge) }),
                                                " ",
                                                (0, n.jsx)(o.Q, {
                                                    textVariant: "body-xs/medium",
                                                    text: m.intl.string(b ? m.t.i4jeWR : w.default.ZtU4Lm),
                                                    onClick: () => y((t) => !t),
                                                }),
                                            ],
                                        })
                                      : null,
                                  "public" === u
                                      ? (0, n.jsx)(c.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: m.intl.string(w.default.KLSEDd),
                                        })
                                      : null,
                              ],
                          }),
                          "link" === u && b ? (0, n.jsx)(T, { shareLink: h, isOwner: a }) : null,
                      ],
                  })
                : null,
            f && !x && "public" !== u
                ? (0, n.jsxs)(i.B, {
                      direction: "horizontal",
                      gap: 8,
                      align: "center",
                      role: "alert",
                      children: [
                          (0, n.jsx)(c.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              children: m.intl.string(w.default["0e9nOP"]),
                          }),
                          (0, n.jsx)(d.$, {
                              variant: "secondary",
                              size: "sm",
                              text: m.intl.string(m.t["5911Lb"]),
                              onClick: l.reload,
                          }),
                      ],
                  })
                : null,
            l.saveFailed
                ? (0, n.jsx)(c.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: m.intl.string(w.default.wzqQPR),
                  })
                : null,
        ],
    });
}
function M(t) {
    let { shareLink: e, loading: l = !1, isTemporary: a = !1 } = t,
        { readyLink: s, pending: u, mintFailed: o, disabled: b, prepareLink: j } = e,
        [k, C] = r.useState(null),
        y = r.useRef(null),
        A = r.useCallback(() => {
            null != y.current && (clearTimeout(y.current), (y.current = null));
        }, []);
    r.useEffect(() => A, [A]);
    let E = r.useCallback(() => {
            (A(),
                (y.current = setTimeout(() => {
                    (C(null), (y.current = null));
                }, 1500)));
        }, [A]),
        S = r.useCallback(async () => {
            let t = s ?? (await j());
            null != t &&
                (0, h.C)(
                    t,
                    () => {
                        (C({ link: t, mode: g.e.Modes.SUCCESS }), E());
                    },
                    () => {
                        (C({ link: t, mode: g.e.Modes.ERROR }),
                            E(),
                            (0, x.P0)({ text: m.intl.string(w.default["8m6QAX"]), variant: "critical" }));
                    },
                );
        }, [s, j, E]),
        v = r.useId(),
        L = l || (null == s && !o),
        B = null != s && k?.link === s ? k.mode : g.e.Modes.DEFAULT,
        _ = B === g.e.Modes.SUCCESS ? m.intl.string(m.t.t5VZ88) : m.intl.string(m.t.OpuAlK);
    return (0, n.jsxs)(i.B, {
        gap: 8,
        children: [
            (0, n.jsxs)(f.hN, {
                titleId: v,
                children: [
                    (0, n.jsx)(p.A, { id: v, children: m.intl.string(a ? w.default.iVp3Nx : w.default.IPmhvk) }),
                    (0, n.jsx)(g.e, {
                        value: L ? "" : (s ?? ""),
                        placeholder: L ? m.intl.string(w.default["2hi1uN"]) : void 0,
                        text: _,
                        mode: B,
                        buttonColor: g.e.ButtonColors.BRAND,
                        supportsCopy: h.p5,
                        disabled: L || b || u,
                        onCopy: S,
                    }),
                ],
            }),
            o
                ? (0, n.jsxs)(i.B, {
                      direction: "horizontal",
                      gap: 8,
                      align: "center",
                      role: "alert",
                      children: [
                          (0, n.jsx)(c.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              children: m.intl.string(w.default.KIrnzC),
                          }),
                          (0, n.jsx)(d.$, {
                              variant: "secondary",
                              size: "sm",
                              text: m.intl.string(m.t["5911Lb"]),
                              onClick: j,
                          }),
                      ],
                  })
                : null,
        ],
    });
}
var O = l(566600);
function K(t) {
    let { projectId: e } = t,
        l = (0, u.A)(e);
    (0, a.A)(e);
    let { project: r } = l,
        c = m.intl.formatToPlainString(w.default.pgxjO4, { app: r?.name ?? "" }),
        o = m.intl.string(w.default.mbybxl);
    return (0, n.jsx)("div", {
        className: O.n,
        role: "dialog",
        "aria-label": c,
        children: (0, n.jsxs)(i.B, {
            gap: 16,
            children: [
                (0, n.jsx)(s.A, { title: c, description: o }),
                null == r ? null : (0, n.jsx)(I, { project: r, sharing: l }),
            ],
        }),
    });
}
