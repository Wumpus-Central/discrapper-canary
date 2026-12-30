l.d(e, { A: () => w });
var n = l(477900),
    r = l(582128),
    i = l(331322),
    a = l(834730),
    u = l(123292),
    s = l(43990),
    c = l(109802),
    o = l(858899),
    d = l(668639),
    g = l(140735),
    x = l(957565),
    f = l(146587);
let h = [1800, 3600, 21600, 43200, 86400, 604800];
function p(t) {
    return t < 3600
        ? f.intl.formatToPlainString(f.t.iXLF9W, { minutes: t / 60 })
        : t < 86400
          ? f.intl.formatToPlainString(f.t.xCjYxK, { hours: t / 3600 })
          : f.intl.formatToPlainString(f.t["k2UNz+"], { days: t / 86400 });
}
var m = l(855986),
    k = l(73153);
let b = { maxAgeByProjectId: {} },
    C = b;
class j extends m.Ay.PersistedStore {
    static displayName = "ConjureShareLinkMaxAgeStore";
    static persistKey = "ConjureShareLinkMaxAge";
    initialize(t) {
        C = t ?? b;
    }
    getState() {
        return C;
    }
    getMaxAge(t) {
        let e = C.maxAgeByProjectId[t];
        return null != e && h.includes(e) ? e : 604800;
    }
}
let y = new j(k.h, {
    CONJURE_SHARE_LINK_MAX_AGE_SET: function (t) {
        let { projectId: e, maxAge: l } = t;
        return C.maxAgeByProjectId[e] !== l && ((C = { maxAgeByProjectId: { ...C.maxAgeByProjectId, [e]: l } }), !0);
    },
});
function E(t, e) {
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
var A = l(620632),
    S = l(369851),
    v = l(652215);
async function L(t, e) {
    let { body: l } = await A.Bo.post({
        url: v.Rsh.CONJURE_PROJECT_REMIX_TICKET(t),
        body: { share_max_age: e },
        rejectWithError: !0,
    });
    return ((0, S.g)(t), l.ticket);
}
var _ = l(314116),
    B = l(691885),
    P = l(215380);
function R(t) {
    let { shareLink: e, isOwner: l } = t,
        { maxAge: a, setMaxAge: u, pending: c, disabled: d, revokeLinks: g } = e,
        x = r.useMemo(() => h.map((t) => ({ id: String(t), label: p(t), value: t })), []),
        m = r.useCallback(async () => {
            (await g())
                ? (0, o.P0)({ text: f.intl.string(P.default.HzpEcv), variant: "success" })
                : (0, o.P0)({ text: f.intl.string(P.default.NAlaya), variant: "critical" });
        }, [g]),
        k = r.useCallback(() => {
            (0, _.A)({
                title: f.intl.string(P.default.rg38hP),
                subtitle: f.intl.string(P.default.LNDHxq),
                confirmText: f.intl.string(P.default.Zl16qn),
                variant: "critical",
                onConfirm: m,
            });
        }, [m]);
    return (0, n.jsxs)(i.B, {
        gap: 12,
        children: [
            (0, n.jsx)(B.l, {
                selectionMode: "single",
                label: f.intl.string(P.default.eMlOXz),
                options: x,
                value: a,
                onSelectionChange: (t) => u(t),
                disabled: d || c,
                fullWidth: !0,
                autoFocus: !0,
            }),
            l
                ? (0, n.jsx)(i.B, {
                      direction: "horizontal",
                      children: (0, n.jsx)(s.$, {
                          variant: "critical-secondary",
                          size: "sm",
                          text: f.intl.string(P.default.Zl16qn),
                          disabled: d || c,
                          onClick: k,
                      }),
                  })
                : null,
        ],
    });
}
var N = l(352631);
function w(t) {
    let { project: e, sharing: l } = t,
        { isOwner: c, options: o, mode: d, canChange: g, changing: x, loadFailed: h, changeMode: b } = l,
        C = (function (t, e) {
            let { mode: l, changing: n, changeMode: i } = e,
                { id: a, application_id: u, name: s } = t,
                c = (0, m.bG)([y], () => y.getMaxAge(a)),
                [o, d] = r.useState(null),
                [g, x] = r.useState(!1),
                [f, h] = r.useState(!1),
                p = r.useRef(!1),
                b = "link" === l,
                [C, j] = r.useState(b);
            b !== C && (j(b), d(null), h(!1), b || x(!1));
            let A = r.useRef(0);
            r.useLayoutEffect(() => {
                b || ((A.current += 1), (p.current = !1));
            }, [b]);
            let S = r.useCallback(
                    (t) => {
                        (k.h.dispatch({ type: "CONJURE_SHARE_LINK_MAX_AGE_SET", projectId: a, maxAge: t }),
                            d(null),
                            h(!1));
                    },
                    [a],
                ),
                v = E(u, s),
                _ = r.useCallback(async () => {
                    if ("public" === l) return v;
                    ((p.current = !0), x(!0), h(!1));
                    let t = null;
                    if ("link" === l || (await i("link"))) {
                        let e = A.current;
                        try {
                            let l = await L(a, c);
                            if (A.current !== e) return null;
                            ((t = E(u, s, l)), d(t));
                        } catch {
                            if (A.current !== e) return null;
                            h(!0);
                        }
                    }
                    return ((p.current = !1), x(!1), t);
                }, [l, v, i, a, u, s, c]);
            r.useEffect(() => {
                if (!b || null != o || f || p.current || n) return;
                let t = !1,
                    e = A.current;
                return (
                    !(async function () {
                        try {
                            let l = await L(a, c);
                            if (t || A.current !== e) return;
                            d(E(u, s, l));
                        } catch {
                            if (t || A.current !== e) return;
                            h(!0);
                        }
                    })(),
                    () => {
                        t = !0;
                    }
                );
            }, [b, o, f, n, a, u, s, c]);
            let B = r.useCallback(async () => {
                    ((p.current = !0), x(!0));
                    let t = A.current,
                        e = await i("collaborators");
                    return (e && (d(null), h(!1)), (p.current = !1), A.current === t && x(!1), e);
                }, [i]),
                P = b ? o : null;
            return {
                link: P ?? v,
                readyLink: "public" === l ? v : P,
                maxAge: c,
                setMaxAge: S,
                pending: g,
                mintFailed: f,
                disabled: null == l || (n && !g),
                prepareLink: _,
                revokeLinks: B,
            };
        })(e, l),
        [j, A] = r.useState(!1);
    j && "link" !== d && A(!1);
    let S = o.find((t) => t.value === d),
        v = "public" === d || "link" === d,
        _ = c ? ("collaborators" === d ? S?.description : void 0) : f.intl.string(P.default.WLBlI4);
    return (0, n.jsxs)(i.B, {
        gap: 16,
        children: [
            (0, n.jsx)(N.A, {
                options: o,
                value: d,
                loading: null == d && !h,
                disabled: !g || x,
                helperText: _,
                onChange: b,
            }),
            v
                ? (0, n.jsxs)(i.B, {
                      gap: 12,
                      children: [
                          (0, n.jsxs)(i.B, {
                              gap: 8,
                              children: [
                                  (0, n.jsx)(z, { shareLink: C, isTemporary: "link" === d }),
                                  "link" === d
                                      ? (0, n.jsxs)(a.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: [
                                                f.intl.formatToPlainString(P.default.BrzFak, { duration: p(C.maxAge) }),
                                                " ",
                                                (0, n.jsx)(u.Q, {
                                                    textVariant: "body-xs/medium",
                                                    text: f.intl.string(j ? f.t.i4jeWR : P.default.ZtU4Lm),
                                                    onClick: () => A((t) => !t),
                                                }),
                                            ],
                                        })
                                      : null,
                                  "public" === d
                                      ? (0, n.jsx)(a.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: f.intl.string(P.default.KLSEDd),
                                        })
                                      : null,
                              ],
                          }),
                          "link" === d && j ? (0, n.jsx)(R, { shareLink: C, isOwner: c }) : null,
                      ],
                  })
                : null,
            h && !x && "public" !== d
                ? (0, n.jsxs)(i.B, {
                      direction: "horizontal",
                      gap: 8,
                      align: "center",
                      role: "alert",
                      children: [
                          (0, n.jsx)(a.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              children: f.intl.string(P.default["0e9nOP"]),
                          }),
                          (0, n.jsx)(s.$, {
                              variant: "secondary",
                              size: "sm",
                              text: f.intl.string(f.t["5911Lb"]),
                              onClick: l.reload,
                          }),
                      ],
                  })
                : null,
            l.saveFailed
                ? (0, n.jsx)(a.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: f.intl.string(P.default.wzqQPR),
                  })
                : null,
        ],
    });
}
function z(t) {
    let { shareLink: e, loading: l = !1, isTemporary: u = !1 } = t,
        { readyLink: h, pending: p, mintFailed: m, disabled: k, prepareLink: b } = e,
        [C, j] = r.useState(null),
        y = r.useRef(null),
        E = r.useCallback(() => {
            null != y.current && (clearTimeout(y.current), (y.current = null));
        }, []);
    r.useEffect(() => E, [E]);
    let A = r.useCallback(() => {
            (E(),
                (y.current = setTimeout(() => {
                    (j(null), (y.current = null));
                }, 1500)));
        }, [E]),
        S = r.useCallback(async () => {
            let t = h ?? (await b());
            null != t &&
                (0, x.C)(
                    t,
                    () => {
                        (j({ link: t, mode: c.e.Modes.SUCCESS }), A());
                    },
                    () => {
                        (j({ link: t, mode: c.e.Modes.ERROR }),
                            A(),
                            (0, o.P0)({ text: f.intl.string(P.default["8m6QAX"]), variant: "critical" }));
                    },
                );
        }, [h, b, A]),
        v = r.useId(),
        L = l || (null == h && !m),
        _ = null != h && C?.link === h ? C.mode : c.e.Modes.DEFAULT,
        B = _ === c.e.Modes.SUCCESS ? f.intl.string(f.t.t5VZ88) : f.intl.string(f.t.OpuAlK);
    return (0, n.jsxs)(i.B, {
        gap: 8,
        children: [
            (0, n.jsxs)(d.hN, {
                titleId: v,
                children: [
                    (0, n.jsx)(g.A, { id: v, children: f.intl.string(u ? P.default.iVp3Nx : P.default.IPmhvk) }),
                    (0, n.jsx)(c.e, {
                        value: L ? "" : (h ?? ""),
                        placeholder: L ? f.intl.string(P.default["2hi1uN"]) : void 0,
                        text: B,
                        mode: _,
                        buttonColor: c.e.ButtonColors.BRAND,
                        supportsCopy: x.p5,
                        disabled: L || k || p,
                        onCopy: S,
                    }),
                ],
            }),
            m
                ? (0, n.jsxs)(i.B, {
                      direction: "horizontal",
                      gap: 8,
                      align: "center",
                      role: "alert",
                      children: [
                          (0, n.jsx)(a.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              children: f.intl.string(P.default.KIrnzC),
                          }),
                          (0, n.jsx)(s.$, {
                              variant: "secondary",
                              size: "sm",
                              text: f.intl.string(f.t["5911Lb"]),
                              onClick: b,
                          }),
                      ],
                  })
                : null,
        ],
    });
}
