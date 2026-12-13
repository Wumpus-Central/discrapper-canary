t.d(l, { A: () => W });
var n = t(477900),
    a = t(582128),
    i = t(855986),
    r = t(858899),
    s = t(691885),
    u = t(150934),
    o = t(103557),
    d = t(95477),
    c = t(834730),
    f = t(43990),
    p = t(289873),
    m = t(534514),
    v = t(890497),
    h = t(300344),
    g = t(614733),
    b = t(904363),
    x = t(347941),
    y = t(225446),
    j = t(536593),
    k = t(633636),
    A = t(383668),
    w = t(442331),
    _ = t(661095),
    S = t(743082),
    C = t(512976);
function E(e) {
    let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return e?.required === !0 && ("secret" !== e.type || !l);
}
var I = t(513425),
    P = t(596556),
    N = t(258576),
    T = t(146587),
    M = t(44252),
    L = t(950902),
    O = t(331322),
    $ = t(782973);
t(321073);
var q = t(896170),
    R = t(273626),
    U = t(787763),
    D = t(760751);
let G = ["label", "description"];
function H(e) {
    let l,
        t,
        r,
        { value: s, onChange: u, maxOptionsVisible: o = 6, ...d } = e,
        { allOptions: c, runningIds: f } =
            (a.useEffect(() => {
                R.A.getDetectableGames();
            }, []),
            (l = (0, i.bG)([D.A], () => D.A.games)),
            (t = (0, i.bG)([U.Ay], () =>
                U.Ay.getRunningGames()
                    .flatMap((e) => (null != e.id ? [e.id] : []))
                    .join(","),
            )),
            (r = a.useMemo(() => {
                let e = new Set(),
                    t = [];
                for (let n of l)
                    e.has(n.id) ||
                        (e.add(n.id),
                        t.push({
                            id: n.id,
                            value: n.id,
                            label: n.name,
                            description: n.aliases.length > 0 ? n.aliases.join(", ") : void 0,
                        }));
                return t;
            }, [l])),
            a.useMemo(() => ({ allOptions: r, runningIds: t.split(",") }), [r, t])),
        [p, m] = a.useState(""),
        h = a.useMemo(() => {
            let e, l, t, n;
            return (
                (e = new Set(s)),
                (t = new Set(
                    (l =
                        "" === p.trim()
                            ? c.filter((l) => e.has(l.value) || f.includes(l.value))
                            : (0, q.Ht)([...c], p, { keys: G }).slice(0, 50)).map((e) => e.value),
                )),
                (n = s
                    .filter((e) => !t.has(e))
                    .map((e) => c.find((l) => l.value === e) ?? { id: e, value: e, label: e })),
                (0, L.U5)([...l, ...n], s)
            );
        }, [c, p, f, s]);
    return (0, n.jsx)(v.Z, {
        ...d,
        selectionMode: "multiple",
        wrapTags: !0,
        fullWidth: !0,
        value: [...s],
        options: h,
        maxOptionsVisible: o,
        customMatchSorter: F,
        onQueryChange: (e) => m(e.target.value),
        onSelectionChange: (e) => {
            (m(""), u(e));
        },
    });
}
function F(e) {
    return e;
}
function B(e) {
    let {
            def: l,
            heading: t,
            hint: i,
            value: r,
            pickingEmpty: s,
            disabled: o,
            onChange: d,
            onPickingEmptyChange: f,
        } = e,
        p = a.useMemo(() => (Array.isArray(r) ? r : []), [r]),
        m = Array.isArray(r) && 0 === r.length && !s,
        v = a.useId(),
        h = l.key === $.B;
    return (0, n.jsxs)(O.B, {
        gap: 8,
        role: "group",
        "aria-label": l.label,
        "data-conjure-game-setting": l.key,
        children: [
            h
                ? (0, n.jsx)(c.E, {
                      variant: "body-sm/normal",
                      color: "text-default",
                      children: T.intl.string(N.default.cqWCNY),
                  })
                : t,
            (0, n.jsx)(H, {
                label: l.label,
                hideLabel: h || null != t,
                placeholder: T.intl.string(N.default["74Afoq"]),
                value: p,
                disabled: o,
                "aria-invalid": s,
                "aria-errormessage": s ? v : void 0,
                onChange: (e) => {
                    (f(0 === e.length), d(e));
                },
            }),
            s
                ? (0, n.jsx)(c.E, {
                      id: v,
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: T.intl.string(N.default["/++Pf+"]),
                  })
                : null,
            (0, n.jsx)(u.S, {
                label: T.intl.string(h ? N.default.dbuk9m : N.default["4I6yiG"]),
                checked: m,
                disabled: o,
                onChange: (e) => {
                    (f(!e), d([]));
                },
            }),
            h || null == i ? null : (0, n.jsx)(A.A, { text: i, variant: "body-xs/normal", color: "text-muted" }),
        ],
    });
}
var z = t(183265);
let K = { values: {}, secrets: {} };
function W(e) {
    let {
            projectId: l,
            scopeKeys: t,
            note: v,
            notifyAgent: h = !1,
            isPreview: g = !1,
            onSaved: b,
            locked: O = !1,
            saveTimeoutMs: $,
            children: q,
        } = e,
        R = (0, i.bG)([w.A], () => w.A.getSettings(l)),
        [U, D] = a.useState(K),
        G = JSON.stringify(R?.values ?? null),
        [H, F] = a.useState({ storedKey: G, settings: R });
    if (H.storedKey !== G) {
        F({ storedKey: G, settings: R });
        let e = H.settings,
            l = null != e && null != R ? { ...e, schema: R.schema } : e,
            t = Object.entries(U.values).filter((e) => {
                let [t, n] = e;
                return !(0, _.L8)(l, t, n);
            });
        t.length !== Object.keys(U.values).length && D({ ...U, values: Object.fromEntries(t) });
    }
    let [W, Z] = a.useState({}),
        [Q, V] = a.useState(!1),
        X = Q || O,
        [J, ee] = a.useState(!1),
        el = a.useRef(0),
        [et, en] = a.useState(!1),
        [ea, ei] = a.useState(null),
        er = a.useId(),
        es = a.useId(),
        [eu, eo] = a.useState({}),
        ed = a.useCallback((e, l) => {
            eo((t) => (t[e] === l ? t : { ...t, [e]: l }));
        }, []),
        ec = a.useCallback(
            (e, l) => {
                (ee(!1),
                    ei((l) => (l === e ? null : l)),
                    D((t) => {
                        if (!(0, _.OD)(R, e, l)) return { ...t, values: { ...t.values, [e]: l } };
                        let { [e]: n, ...a } = t.values;
                        return { ...t, values: a };
                    }));
            },
            [R],
        ),
        ef = a.useCallback((e, l) => {
            (ee(!1), D((t) => ({ ...t, secrets: { ...t.secrets, [e]: l } })));
        }, []),
        ep = a.useMemo(() => R?.schema ?? [], [R]),
        em = (0, L.Tj)(l, g);
    function ev(e) {
        return U.values[e.key] ?? R?.values[e.key];
    }
    let eh = a.useMemo(
            () =>
                (R?.secrets ?? []).map((e) => ({ ...e, def: ep.find((l) => l.key === e.name && "secret" === l.type) })),
            [ep, R],
        ),
        eg = ep.filter((e) => "secret" !== e.type),
        eb = new Map(eh.map((e) => [e.name, e])),
        ex = (0, C.CK)(t).filter((e) => eg.some((l) => l.key === e) || eb.has(e)),
        ey = ex.length > 0,
        ej = null == R ? null : (0, C.Nx)(ex, R),
        ek = a.useMemo(() => {
            let e = {};
            for (let [l, t] of Object.entries(U.secrets)) "" !== t.trim() && (e[l] = t.trim());
            return { ...(0, _.DG)(R, U.values), ...(0, _.mU)(ep, e) };
        }, [U, ep, R]),
        eA = ey && null != R ? (0, M.ue)(ex, R, { values: U.values, secrets: U.secrets }) : null,
        ew = (0, M.eX)((eA ?? []).filter((e) => e.needed).map((e) => e.label));
    function e_(e) {
        let l = ey ? (0, M.q9)(e, U.values[e.key]) : null;
        if (null != l)
            return "min" === l.kind
                ? T.intl.formatToPlainString(N.default.kDApFd, { min: l.min })
                : "max" === l.kind
                  ? T.intl.formatToPlainString(N.default["5ft/Ii"], { max: l.max })
                  : T.intl.string(N.default["0A2STI"]);
    }
    let eS = (ej?.valueKeys ?? []).map((e) => eg.find((l) => l.key === e)).find((e) => null != e && null != e_(e)),
        eC = null == eS ? null : eS.key,
        eE = null != eC,
        eI = ep.some((e) => "game" === e.type && !0 === eu[e.key]),
        eP = (null != ek.values || null != ek.secrets || eE) && !eI,
        eN = a.useCallback(async () => {
            if (eI) return !1;
            if (null != eC) return (en(!0), ei(eC), document.getElementById(`${er}-${eC}`)?.focus(), !1);
            if (!eP || Q) return !0;
            (V(!0), ee(!1));
            let e = ++el.current,
                t = "" !== ew;
            function n(e) {
                (!(function (e, l) {
                    let { rebuildRequired: t, notifyAgent: n, incomplete: a = !1 } = l;
                    n || I.A.hasPendingSettingsRequest(e)
                        ? a || (0, P.dv)(e, T.intl.string(N.default["08bsJL"]))
                        : t && (0, S.ss)(e);
                })(l, { rebuildRequired: e, notifyAgent: h, incomplete: t }),
                    t
                        ? (0, r.P0)({
                              text: T.intl.formatToPlainString(N.default["xfz7+k"], { items: ew }),
                              variant: "success",
                          })
                        : b?.());
            }
            let a = (0, S.nU)(l, ek);
            try {
                let l = await (0, j.W)(a, $ ?? null);
                if (!l.answered)
                    return (
                        (0, j.a)(a, (l) => {
                            let { rebuildRequired: t } = l;
                            el.current === e &&
                                (n(t),
                                D((e) =>
                                    (function (e, l) {
                                        function t(e, l) {
                                            return Object.fromEntries(
                                                Object.entries(e).filter((e) => {
                                                    let [t, n] = e;
                                                    return !(t in l) || l[t] !== n;
                                                }),
                                            );
                                        }
                                        return { values: t(e.values, l.values), secrets: t(e.secrets, l.secrets) };
                                    })(e, U),
                                ),
                                Z((e) =>
                                    Object.fromEntries(
                                        Object.entries(e).filter((e) => {
                                            let [l] = e;
                                            return !(l in U.secrets);
                                        }),
                                    ),
                                ),
                                ee(!1));
                        }),
                        ee(!0),
                        !1
                    );
                return (n(l.value.rebuildRequired), D(K), Z({}), en(!1), !0);
            } catch {
                return (ee(!0), !1);
            } finally {
                V(!1);
            }
        }, [eP, eC, U, er, eI, h, b, l, $, Q, ew, ek]);
    function eT(e) {
        let l = [
            e?.hint != null && "" !== e.hint ? e.hint : void 0,
            e?.requires_rebuild === !0 ? T.intl.string(N.default["4kCM6H"]) : void 0,
            e?.type === "secret" && null != e.hosts && e.hosts.length > 0
                ? T.intl.formatToPlainString(N.default.Ww9HFO, { hosts: e.hosts.join(", ") })
                : void 0,
        ].filter((e) => null != e);
        return 0 === l.length ? void 0 : l.join(" ");
    }
    function eM(e) {
        return !0 === e.requires_rebuild ? T.intl.string(N.default["4kCM6H"]) : void 0;
    }
    function eL(e) {
        let t = (function (e) {
                if (ey)
                    return (0, n.jsx)(k.A, {
                        fieldId: `${er}-${e.key}`,
                        label: e.label,
                        help: e.hint,
                        labelsInput: !1,
                        optional: !E(e),
                    });
            })(e),
            a = eT(e),
            i = null == t ? a : eM(e),
            r = e.key;
        if ("select" === e.type) {
            let l = ev(e),
                a = (e.options ?? []).map((e) => ({ id: e.value, label: e.label, value: e.value }));
            return (0, n.jsxs)(
                "div",
                {
                    className: null == t ? z._6 : z.qs,
                    children: [
                        t,
                        !0 === e.multiple
                            ? (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != t,
                                  options: a,
                                  value: Array.isArray(l) ? l : [],
                                  onSelectionChange: (e) => ec(r, e),
                                  selectionMode: "multiple",
                                  wrapTags: !0,
                                  disabled: X,
                                  fullWidth: !0,
                              })
                            : (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != t,
                                  options: a,
                                  value: "string" == typeof l ? l : void 0,
                                  onSelectionChange: (e) => ec(r, e),
                                  selectionMode: "single",
                                  disabled: X,
                                  fullWidth: !0,
                              }),
                        null != i ? (0, n.jsx)(A.A, { text: i, variant: "body-xs/normal", color: "text-muted" }) : null,
                    ],
                },
                r,
            );
        }
        return "checkbox" === e.type
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: z._6,
                      children: [
                          (0, n.jsx)(u.S, {
                              label: e.label,
                              checked: !0 === ev(e),
                              onChange: (e) => ec(r, e),
                              disabled: X,
                          }),
                          null != a
                              ? (0, n.jsx)(A.A, {
                                    text: a,
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    shortLinks: ey,
                                })
                              : null,
                      ],
                  },
                  r,
              )
            : "game" === e.type
              ? (0, n.jsx)(
                    B,
                    {
                        def: e,
                        heading: t,
                        hint: i,
                        value: ev(e),
                        pickingEmpty: !0 === eu[e.key],
                        disabled: X,
                        onChange: (l) => ec(e.key, l),
                        onPickingEmptyChange: (l) => ed(e.key, l),
                    },
                    e.key,
                )
              : "channel" === e.type || "role" === e.type || "user" === e.type
                ? (0, n.jsx)(
                      Y,
                      {
                          projectId: l,
                          isPreview: g,
                          guildId: em,
                          def: e,
                          heading: t,
                          hint: i,
                          value: ev(e),
                          disabled: X,
                          onChange: (e) => ec(r, e),
                          fallback: eO(e, a),
                      },
                      r,
                  )
                : eO(e, a);
    }
    function eO(e, l) {
        let t = e.key,
            a = ev(e);
        if (ey) {
            let l = `${er}-${t}`,
                i = E(e),
                r = null != e.hint && "" !== e.hint,
                { markId: s, helpId: u } = (0, k.x)(l),
                c = [i ? null : s, r ? u : null].filter((e) => null != e).join(" "),
                f = {
                    id: l,
                    name: e.key,
                    required: i,
                    "aria-describedby": "" === c ? void 0 : c,
                    helperText: eM(e),
                    onChange: (e) => ec(t, e),
                    disabled: X,
                };
            return (0, n.jsxs)(
                "div",
                {
                    className: z.qs,
                    children: [
                        (0, n.jsx)(k.A, { fieldId: l, label: e.label, help: e.hint, optional: !i }),
                        !0 === e.multiline
                            ? (0, n.jsx)(o.f, {
                                  ...f,
                                  value: "string" == typeof a ? a : "",
                                  rows: 6,
                                  maxRows: 15,
                                  autosize: !0,
                              })
                            : (0, n.jsx)(d.k, {
                                  ...f,
                                  autoComplete: "off",
                                  error: et ? e_(e) : void 0,
                                  value: Array.isArray(a) ? a.join(", ") : null == a ? "" : String(a),
                                  fullWidth: !0,
                                  ...("number" === e.type
                                      ? { type: "number", min: e.min, max: e.max, step: e.step }
                                      : {}),
                              }),
                    ],
                },
                t,
            );
        }
        return !0 === e.multiline
            ? (0, n.jsx)(
                  o.f,
                  {
                      label: e.label,
                      helperText: l,
                      required: E(e),
                      value: "string" == typeof a ? a : "",
                      onChange: (e) => ec(t, e),
                      disabled: X,
                      rows: 6,
                      maxRows: 15,
                      autosize: !0,
                  },
                  t,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: z._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: e.label,
                              name: e.key,
                              autoComplete: "off",
                              required: E(e),
                              value: Array.isArray(a) ? a.join(", ") : null == a ? "" : String(a),
                              onChange: (e) => ec(t, e),
                              disabled: X,
                              fullWidth: !0,
                              ...("number" === e.type ? { type: "number", min: e.min, max: e.max, step: e.step } : {}),
                          }),
                          null != l
                              ? (0, n.jsx)(A.A, { text: l, variant: "body-xs/normal", color: "text-muted" })
                              : null,
                      ],
                  },
                  t,
              );
    }
    function e$(e) {
        let l = e.def?.label ?? e.name;
        if (ey)
            return (0, n.jsx)(
                x.A,
                {
                    fieldId: `${er}-${e.name}`,
                    name: e.name,
                    label: l,
                    help: e.def?.hint,
                    hosts: e.def?.hosts,
                    stored: e.set,
                    replacing: !0 === W[e.name],
                    onReplace: () => Z((l) => ({ ...l, [e.name]: !0 })),
                    required: e.def?.required === !0,
                    value: U.secrets[e.name] ?? "",
                    onChange: (l) => ef(e.name, l),
                    disabled: X,
                },
                e.name,
            );
        let t = eT(e.def);
        return e.set && !0 !== W[e.name]
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: z.tx,
                      children: [
                          (0, n.jsxs)("div", {
                              className: z.DE,
                              children: [
                                  (0, n.jsx)(c.E, { variant: "body-sm/medium", color: "text-default", children: l }),
                                  (0, n.jsx)(c.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      tag: "span",
                                      children:
                                          "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                                  }),
                                  null != t
                                      ? (0, n.jsx)(A.A, { text: t, variant: "body-xs/normal", color: "text-muted" })
                                      : null,
                              ],
                          }),
                          (0, n.jsx)(f.$, {
                              variant: "secondary",
                              size: "sm",
                              text: T.intl.string(N.default.RsvBGf),
                              "aria-label": T.intl.formatToPlainString(N.default.WjoM7z, { label: l }),
                              disabled: X,
                              onClick: () => Z((l) => ({ ...l, [e.name]: !0 })),
                          }),
                      ],
                  },
                  e.name,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: z._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: l,
                              name: e.name,
                              type: "password",
                              autoComplete: "off",
                              placeholder: e.set
                                  ? "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                                  : void 0,
                              required: E(e.def, e.set),
                              value: U.secrets[e.name] ?? "",
                              onChange: (l) => ef(e.name, l),
                              disabled: X,
                              fullWidth: !0,
                          }),
                          null != t
                              ? (0, n.jsx)(A.A, { text: t, variant: "body-xs/normal", color: "text-muted" })
                              : null,
                      ],
                  },
                  e.name,
              );
    }
    function eq(e) {
        let l = eb.get(e);
        if (null != l) return e$(l);
        let t = eg.find((l) => l.key === e);
        return null == t ? null : eL(t);
    }
    let eR = eg.find((e) => e.key === ea),
        eU = null == eR ? void 0 : e_(eR),
        eD = null != eR && null != eU ? (0, M.hI)(eR.label, eU) : null == eA ? null : (0, M.xM)(eA),
        eG = (0, n.jsxs)("div", {
            className: ey ? z.kP : z.Ek,
            children: [
                null != v && "" !== v
                    ? (0, n.jsx)(A.A, { text: v, variant: "body-sm/normal", color: "text-default", shortLinks: ey })
                    : null,
                null == R
                    ? (0, n.jsx)("div", { className: z.kZ, children: (0, n.jsx)(p.y, {}) })
                    : 0 === eg.length && 0 === eh.length
                      ? (0, n.jsx)(c.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: T.intl.string(N.default.lJJayk),
                        })
                      : null,
                null == ej
                    ? null
                    : ey
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                ej.secretKeys.length > 0
                                    ? (0, n.jsx)(y.A, {
                                          title: T.intl.string(N.default["xEfQj/"]),
                                          children: ej.secretKeys.map(eq),
                                      })
                                    : null,
                                ej.sectioned
                                    ? (0, n.jsxs)("section", {
                                          className: z.$w,
                                          "aria-labelledby": es,
                                          children: [
                                              (0, n.jsxs)("div", {
                                                  className: z.uT,
                                                  children: [
                                                      (0, n.jsx)(m.D, {
                                                          variant: "heading-sm/semibold",
                                                          id: es,
                                                          children: T.intl.string(N.default["I+6HlE"]),
                                                      }),
                                                      (0, n.jsx)(c.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          children: T.intl.string(N.default.ZyFI3A),
                                                      }),
                                                  ],
                                              }),
                                              ej.valueKeys.map(eq),
                                          ],
                                      })
                                    : ej.valueKeys.length > 0
                                      ? (0, n.jsx)("div", { className: z.$w, children: ej.valueKeys.map(eq) })
                                      : null,
                            ],
                        })
                      : eg.map(eL),
            ],
        }),
        eH = (0, n.jsxs)("div", {
            className: z.Ek,
            children: [
                (0, n.jsx)(c.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    selectable: !0,
                    children: T.intl.string(N.default.jgDBJZ),
                }),
                eh.map(e$),
            ],
        });
    return (0, n.jsx)(n.Fragment, {
        children: q({
            fields: eG,
            secretFields: eH,
            loaded: null != R,
            valueCount: eg.length,
            secretCount: eh.length,
            canSave: eP,
            invalid: eI,
            saving: Q,
            isScoped: ey,
            progress: null == eA ? null : { filled: eA.filter((e) => e.filled).length, total: eA.length },
            status: eD,
            statusIsError: null != eU,
            saveError: J ? T.intl.string(N.default["A5TC+K"]) : null,
            submit: eN,
        }),
    });
}
function Z(e) {
    let {
            def: l,
            heading: t,
            hint: a,
            value: i,
            disabled: r,
            onChange: s,
            options: u,
            placeholder: o,
            warning: d,
            onQueryChange: f,
            matchSorterOptions: p,
        } = e,
        m = (0, L.TN)(i),
        h = (0, L.Sj)(u, i, (e) => ({ id: e, value: e, label: e })),
        g = {
            label: l.label,
            hideLabel: null != t,
            options: !0 === l.multiple ? (0, L.U5)(h, m) : h,
            placeholder: o,
            onQueryChange: f,
            matchSorterOptions: p,
            disabled: r,
            fullWidth: !0,
            clearable: !0,
        };
    return (0, n.jsxs)("div", {
        className: null == t ? z._6 : z.qs,
        children: [
            t,
            !0 === l.multiple
                ? (0, n.jsx)(v.Z, {
                      ...g,
                      selectionMode: "multiple",
                      wrapTags: !0,
                      value: m,
                      onSelectionChange: (e) => s(e ?? []),
                  })
                : (0, n.jsx)(v.Z, { ...g, selectionMode: "single", value: m[0], onSelectionChange: (e) => s(e ?? "") }),
            null != d
                ? (0, n.jsx)(c.E, { variant: "body-xs/normal", color: "text-feedback-warning", children: d })
                : null,
            null != a ? (0, n.jsx)(A.A, { text: a, variant: "body-xs/normal", color: "text-muted" }) : null,
        ],
    });
}
function Q(e) {
    let { projectId: l, isPreview: t, guildId: i, fallback: r, ...s } = e,
        u = (0, h.A)(i, s.def.channel_filter),
        o = a.useMemo(() => (0, L.TN)(s.value), [s.value]),
        d = (0, L.Q_)(l, i, t, o);
    return null == u
        ? r
        : (0, n.jsx)(Z, {
              ...s,
              options: u,
              placeholder: T.intl.string(N.default.iZIF9m),
              warning: d ? T.intl.string(N.default.BudgU2) : void 0,
          });
}
function V(e) {
    let { guildId: l, ...t } = e;
    return (0, n.jsx)(Z, { ...t, options: (0, b.A)(l) });
}
function X(e) {
    let { guildId: l, ...t } = e,
        { options: a, onQueryChange: i, matchSorterOptions: r } = (0, g.A)(l, (0, L.TN)(t.value));
    return (0, n.jsx)(Z, { ...t, options: a, onQueryChange: i, matchSorterOptions: r });
}
function Y(e) {
    let { projectId: l, isPreview: t, guildId: a, fallback: i, ...r } = e;
    if (null == a) return i;
    switch (r.def.type) {
        case "channel":
            return (0, n.jsx)(Q, { ...r, projectId: l, isPreview: t, guildId: a, fallback: i });
        case "role":
            return (0, n.jsx)(V, { ...r, guildId: a });
        default:
            return (0, n.jsx)(X, { ...r, guildId: a });
    }
}
