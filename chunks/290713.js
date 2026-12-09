t.d(l, { A: () => Z });
var n = t(477900),
    a = t(582128),
    r = t(855986),
    i = t(858899),
    s = t(691885),
    u = t(150934),
    o = t(103557),
    d = t(95477),
    c = t(834730),
    f = t(43990),
    m = t(289873),
    h = t(534514),
    p = t(890497),
    v = t(300344),
    g = t(614733),
    x = t(904363),
    b = t(347941),
    j = t(225446),
    y = t(536593),
    k = t(633636),
    A = t(383668),
    w = t(442331),
    S = t(661095),
    C = t(743082),
    E = t(512976);
function P(e) {
    let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return e?.required === !0 && ("secret" !== e.type || !l);
}
var N = t(513425),
    I = t(540665),
    T = t(258576),
    M = t(792996),
    _ = t(44252),
    L = t(950902),
    O = t(331322),
    q = t(782973);
t(321073);
var $ = t(896170),
    U = t(273626),
    z = t(787763),
    D = t(760751);
let F = ["label", "description"];
function H(e) {
    let l,
        t,
        i,
        { value: s, onChange: u, maxOptionsVisible: o = 6, ...d } = e,
        { allOptions: c, runningIds: f } =
            (a.useEffect(() => {
                U.A.getDetectableGames();
            }, []),
            (l = (0, r.bG)([D.A], () => D.A.games)),
            (t = (0, r.bG)([z.Ay], () =>
                z.Ay.getRunningGames()
                    .flatMap((e) => (null != e.id ? [e.id] : []))
                    .join(","),
            )),
            (i = a.useMemo(() => {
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
            a.useMemo(() => ({ allOptions: i, runningIds: t.split(",") }), [i, t])),
        [m, h] = a.useState(""),
        v = a.useMemo(() => {
            let e, l, t, n;
            return (
                (e = new Set(s)),
                (t = new Set(
                    (l =
                        "" === m.trim()
                            ? c.filter((l) => e.has(l.value) || f.includes(l.value))
                            : (0, $.Ht)([...c], m, { keys: F }).slice(0, 50)).map((e) => e.value),
                )),
                (n = s
                    .filter((e) => !t.has(e))
                    .map((e) => c.find((l) => l.value === e) ?? { id: e, value: e, label: e })),
                (0, L.U5)([...l, ...n], s)
            );
        }, [c, m, f, s]);
    return (0, n.jsx)(p.Z, {
        ...d,
        selectionMode: "multiple",
        wrapTags: !0,
        fullWidth: !0,
        value: [...s],
        options: v,
        maxOptionsVisible: o,
        customMatchSorter: R,
        onQueryChange: (e) => h(e.target.value),
        onSelectionChange: (e) => {
            (h(""), u(e));
        },
    });
}
function R(e) {
    return e;
}
function G(e) {
    let {
            def: l,
            heading: t,
            hint: r,
            value: i,
            pickingEmpty: s,
            disabled: o,
            onChange: d,
            onPickingEmptyChange: f,
        } = e,
        m = a.useMemo(() => (Array.isArray(i) ? i : []), [i]),
        h = Array.isArray(i) && 0 === i.length && !s,
        p = a.useId(),
        v = l.key === q.B;
    return (0, n.jsxs)(O.B, {
        gap: 8,
        role: "group",
        "aria-label": l.label,
        "data-conjure-game-setting": l.key,
        children: [
            v
                ? (0, n.jsx)(c.E, {
                      variant: "body-sm/normal",
                      color: "text-default",
                      children: M.intl.string(T.default.cqWCNY),
                  })
                : t,
            (0, n.jsx)(H, {
                label: l.label,
                hideLabel: v || null != t,
                placeholder: M.intl.string(T.default["74Afoq"]),
                value: m,
                disabled: o,
                "aria-invalid": s,
                "aria-errormessage": s ? p : void 0,
                onChange: (e) => {
                    (f(0 === e.length), d(e));
                },
            }),
            s
                ? (0, n.jsx)(c.E, {
                      id: p,
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: M.intl.string(T.default["/++Pf+"]),
                  })
                : null,
            (0, n.jsx)(u.S, {
                label: M.intl.string(v ? T.default.dbuk9m : T.default["4I6yiG"]),
                checked: h,
                disabled: o,
                onChange: (e) => {
                    (f(!e), d([]));
                },
            }),
            v || null == r ? null : (0, n.jsx)(A.A, { text: r, variant: "body-xs/normal", color: "text-muted" }),
        ],
    });
}
var K = t(183265);
let W = { values: {}, secrets: {} };
function Z(e) {
    let {
            projectId: l,
            scopeKeys: t,
            note: p,
            notifyAgent: v = !1,
            isPreview: g = !1,
            onSaved: x,
            locked: O = !1,
            saveTimeoutMs: q,
            children: $,
        } = e,
        U = (0, r.bG)([w.A], () => w.A.getSettings(l)),
        [z, D] = a.useState(W),
        F = JSON.stringify(U?.values ?? null),
        [H, R] = a.useState({ storedKey: F, settings: U });
    if (H.storedKey !== F) {
        R({ storedKey: F, settings: U });
        let e = H.settings,
            l = null != e && null != U ? { ...e, schema: U.schema } : e,
            t = Object.entries(z.values).filter((e) => {
                let [t, n] = e;
                return !(0, S.L8)(l, t, n);
            });
        t.length !== Object.keys(z.values).length && D({ ...z, values: Object.fromEntries(t) });
    }
    let [Z, B] = a.useState({}),
        [Q, J] = a.useState(!1),
        X = Q || O,
        [V, ee] = a.useState(!1),
        el = a.useRef(0),
        [et, en] = a.useState(!1),
        [ea, er] = a.useState(null),
        ei = a.useId(),
        es = a.useId(),
        [eu, eo] = a.useState({}),
        ed = a.useCallback((e, l) => {
            eo((t) => (t[e] === l ? t : { ...t, [e]: l }));
        }, []),
        ec = a.useCallback(
            (e, l) => {
                (ee(!1),
                    er((l) => (l === e ? null : l)),
                    D((t) => {
                        if (!(0, S.OD)(U, e, l)) return { ...t, values: { ...t.values, [e]: l } };
                        let { [e]: n, ...a } = t.values;
                        return { ...t, values: a };
                    }));
            },
            [U],
        ),
        ef = a.useCallback((e, l) => {
            (ee(!1), D((t) => ({ ...t, secrets: { ...t.secrets, [e]: l } })));
        }, []),
        em = a.useMemo(() => U?.schema ?? [], [U]),
        eh = (0, L.Tj)(l, g);
    function ep(e) {
        return z.values[e.key] ?? U?.values[e.key];
    }
    let ev = a.useMemo(
            () =>
                (U?.secrets ?? []).map((e) => ({ ...e, def: em.find((l) => l.key === e.name && "secret" === l.type) })),
            [em, U],
        ),
        eg = em.filter((e) => "secret" !== e.type),
        ex = new Map(ev.map((e) => [e.name, e])),
        eb = (0, E.CK)(t).filter((e) => eg.some((l) => l.key === e) || ex.has(e)),
        ej = eb.length > 0,
        ey = null == U ? null : (0, E.Nx)(eb, U),
        ek = a.useMemo(() => {
            let e = {};
            for (let [l, t] of Object.entries(z.secrets)) "" !== t.trim() && (e[l] = t.trim());
            return { ...(0, S.DG)(U, z.values), ...(0, S.mU)(em, e) };
        }, [z, em, U]),
        eA = ej && null != U ? (0, _.ue)(eb, U, { values: z.values, secrets: z.secrets }) : null,
        ew = (0, _.eX)((eA ?? []).filter((e) => e.needed).map((e) => e.label));
    function eS(e) {
        let l = ej ? (0, _.q9)(e, z.values[e.key]) : null;
        if (null != l)
            return "min" === l.kind
                ? M.intl.formatToPlainString(T.default.kDApFd, { min: l.min })
                : "max" === l.kind
                  ? M.intl.formatToPlainString(T.default["5ft/Ii"], { max: l.max })
                  : M.intl.string(T.default["0A2STI"]);
    }
    let eC = (ey?.valueKeys ?? []).map((e) => eg.find((l) => l.key === e)).find((e) => null != e && null != eS(e)),
        eE = null == eC ? null : eC.key,
        eP = null != eE,
        eN = em.some((e) => "game" === e.type && !0 === eu[e.key]),
        eI = (null != ek.values || null != ek.secrets || eP) && !eN,
        eT = a.useCallback(async () => {
            if (eN) return !1;
            if (null != eE) return (en(!0), er(eE), document.getElementById(`${ei}-${eE}`)?.focus(), !1);
            if (!eI || Q) return !0;
            (J(!0), ee(!1));
            let e = ++el.current,
                t = "" !== ew;
            function n(e) {
                (!(function (e, l) {
                    let { rebuildRequired: t, notifyAgent: n, incomplete: a = !1 } = l;
                    n || N.A.hasPendingSettingsRequest(e)
                        ? a || (0, I.dv)(e, M.intl.string(T.default["08bsJL"]))
                        : t && (0, C.ss)(e);
                })(l, { rebuildRequired: e, notifyAgent: v, incomplete: t }),
                    t
                        ? (0, i.P0)({
                              text: M.intl.formatToPlainString(T.default["xfz7+k"], { items: ew }),
                              variant: "success",
                          })
                        : x?.());
            }
            let a = (0, C.nU)(l, ek);
            try {
                let l = await (0, y.W)(a, q ?? null);
                if (!l.answered)
                    return (
                        (0, y.a)(a, (l) => {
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
                                    })(e, z),
                                ),
                                B((e) =>
                                    Object.fromEntries(
                                        Object.entries(e).filter((e) => {
                                            let [l] = e;
                                            return !(l in z.secrets);
                                        }),
                                    ),
                                ),
                                ee(!1));
                        }),
                        ee(!0),
                        !1
                    );
                return (n(l.value.rebuildRequired), D(W), B({}), en(!1), !0);
            } catch {
                return (ee(!0), !1);
            } finally {
                J(!1);
            }
        }, [eI, eE, z, ei, eN, v, x, l, q, Q, ew, ek]);
    function eM(e) {
        let l = [
            e?.hint != null && "" !== e.hint ? e.hint : void 0,
            e?.requires_rebuild === !0 ? M.intl.string(T.default["4kCM6H"]) : void 0,
            e?.type === "secret" && null != e.hosts && e.hosts.length > 0
                ? M.intl.formatToPlainString(T.default.Ww9HFO, { hosts: e.hosts.join(", ") })
                : void 0,
        ].filter((e) => null != e);
        return 0 === l.length ? void 0 : l.join(" ");
    }
    function e_(e) {
        return !0 === e.requires_rebuild ? M.intl.string(T.default["4kCM6H"]) : void 0;
    }
    function eL(e) {
        let l = (function (e) {
                if (ej)
                    return (0, n.jsx)(k.A, {
                        fieldId: `${ei}-${e.key}`,
                        label: e.label,
                        help: e.hint,
                        labelsInput: !1,
                        optional: !P(e),
                    });
            })(e),
            t = eM(e),
            a = null == l ? t : e_(e),
            r = e.key;
        if ("select" === e.type) {
            let t = ep(e),
                i = (e.options ?? []).map((e) => ({ id: e.value, label: e.label, value: e.value }));
            return (0, n.jsxs)(
                "div",
                {
                    className: null == l ? K._6 : K.qs,
                    children: [
                        l,
                        !0 === e.multiple
                            ? (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: i,
                                  value: Array.isArray(t) ? t : [],
                                  onSelectionChange: (e) => ec(r, e),
                                  selectionMode: "multiple",
                                  wrapTags: !0,
                                  disabled: X,
                                  fullWidth: !0,
                              })
                            : (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: i,
                                  value: "string" == typeof t ? t : void 0,
                                  onSelectionChange: (e) => ec(r, e),
                                  selectionMode: "single",
                                  disabled: X,
                                  fullWidth: !0,
                              }),
                        null != a ? (0, n.jsx)(A.A, { text: a, variant: "body-xs/normal", color: "text-muted" }) : null,
                    ],
                },
                r,
            );
        }
        return "checkbox" === e.type
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: K._6,
                      children: [
                          (0, n.jsx)(u.S, {
                              label: e.label,
                              checked: !0 === ep(e),
                              onChange: (e) => ec(r, e),
                              disabled: X,
                          }),
                          null != t
                              ? (0, n.jsx)(A.A, {
                                    text: t,
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    shortLinks: ej,
                                })
                              : null,
                      ],
                  },
                  r,
              )
            : "game" === e.type
              ? (0, n.jsx)(
                    G,
                    {
                        def: e,
                        heading: l,
                        hint: a,
                        value: ep(e),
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
                          guildId: eh,
                          def: e,
                          heading: l,
                          hint: a,
                          value: ep(e),
                          disabled: X,
                          onChange: (e) => ec(r, e),
                          fallback: eO(e, t),
                      },
                      r,
                  )
                : eO(e, t);
    }
    function eO(e, l) {
        let t = e.key,
            a = ep(e);
        if (ej) {
            let l = `${ei}-${t}`,
                r = P(e),
                i = null != e.hint && "" !== e.hint,
                { markId: s, helpId: u } = (0, k.x)(l),
                c = [r ? null : s, i ? u : null].filter((e) => null != e).join(" "),
                f = {
                    id: l,
                    name: e.key,
                    required: r,
                    "aria-describedby": "" === c ? void 0 : c,
                    helperText: e_(e),
                    onChange: (e) => ec(t, e),
                    disabled: X,
                };
            return (0, n.jsxs)(
                "div",
                {
                    className: K.qs,
                    children: [
                        (0, n.jsx)(k.A, { fieldId: l, label: e.label, help: e.hint, optional: !r }),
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
                                  error: et ? eS(e) : void 0,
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
                      required: P(e),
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
                      className: K._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: e.label,
                              name: e.key,
                              autoComplete: "off",
                              required: P(e),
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
    function eq(e) {
        let l = e.def?.label ?? e.name;
        if (ej)
            return (0, n.jsx)(
                b.A,
                {
                    fieldId: `${ei}-${e.name}`,
                    name: e.name,
                    label: l,
                    help: e.def?.hint,
                    hosts: e.def?.hosts,
                    stored: e.set,
                    replacing: !0 === Z[e.name],
                    onReplace: () => B((l) => ({ ...l, [e.name]: !0 })),
                    required: e.def?.required === !0,
                    value: z.secrets[e.name] ?? "",
                    onChange: (l) => ef(e.name, l),
                    disabled: X,
                },
                e.name,
            );
        let t = eM(e.def);
        return e.set && !0 !== Z[e.name]
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: K.tx,
                      children: [
                          (0, n.jsxs)("div", {
                              className: K.DE,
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
                              text: M.intl.string(T.default.RsvBGf),
                              "aria-label": M.intl.formatToPlainString(T.default.WjoM7z, { label: l }),
                              disabled: X,
                              onClick: () => B((l) => ({ ...l, [e.name]: !0 })),
                          }),
                      ],
                  },
                  e.name,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: K._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: l,
                              name: e.name,
                              type: "password",
                              autoComplete: "off",
                              placeholder: e.set
                                  ? "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                                  : void 0,
                              required: P(e.def, e.set),
                              value: z.secrets[e.name] ?? "",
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
    function e$(e) {
        let l = ex.get(e);
        if (null != l) return eq(l);
        let t = eg.find((l) => l.key === e);
        return null == t ? null : eL(t);
    }
    let eU = eg.find((e) => e.key === ea),
        ez = null == eU ? void 0 : eS(eU),
        eD = null != eU && null != ez ? (0, _.hI)(eU.label, ez) : null == eA ? null : (0, _.xM)(eA),
        eF = (0, n.jsxs)("div", {
            className: ej ? K.kP : K.Ek,
            children: [
                null != p && "" !== p
                    ? (0, n.jsx)(A.A, { text: p, variant: "body-sm/normal", color: "text-default", shortLinks: ej })
                    : null,
                null == U
                    ? (0, n.jsx)("div", { className: K.kZ, children: (0, n.jsx)(m.y, {}) })
                    : 0 === eg.length && 0 === ev.length
                      ? (0, n.jsx)(c.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: M.intl.string(T.default.lJJayk),
                        })
                      : null,
                null == ey
                    ? null
                    : ej
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                ey.secretKeys.length > 0
                                    ? (0, n.jsx)(j.A, {
                                          title: M.intl.string(T.default["xEfQj/"]),
                                          children: ey.secretKeys.map(e$),
                                      })
                                    : null,
                                ey.sectioned
                                    ? (0, n.jsxs)("section", {
                                          className: K.$w,
                                          "aria-labelledby": es,
                                          children: [
                                              (0, n.jsxs)("div", {
                                                  className: K.uT,
                                                  children: [
                                                      (0, n.jsx)(h.D, {
                                                          variant: "heading-sm/semibold",
                                                          id: es,
                                                          children: M.intl.string(T.default["I+6HlE"]),
                                                      }),
                                                      (0, n.jsx)(c.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          children: M.intl.string(T.default.ZyFI3A),
                                                      }),
                                                  ],
                                              }),
                                              ey.valueKeys.map(e$),
                                          ],
                                      })
                                    : ey.valueKeys.length > 0
                                      ? (0, n.jsx)("div", { className: K.$w, children: ey.valueKeys.map(e$) })
                                      : null,
                            ],
                        })
                      : eg.map(eL),
            ],
        }),
        eH = (0, n.jsxs)("div", {
            className: K.Ek,
            children: [
                (0, n.jsx)(c.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    selectable: !0,
                    children: M.intl.string(T.default.jgDBJZ),
                }),
                ev.map(eq),
            ],
        });
    return (0, n.jsx)(n.Fragment, {
        children: $({
            fields: eF,
            secretFields: eH,
            loaded: null != U,
            valueCount: eg.length,
            secretCount: ev.length,
            canSave: eI,
            invalid: eN,
            saving: Q,
            isScoped: ej,
            progress: null == eA ? null : { filled: eA.filter((e) => e.filled).length, total: eA.length },
            status: eD,
            statusIsError: null != ez,
            saveError: V ? M.intl.string(T.default["A5TC+K"]) : null,
            submit: eT,
        }),
    });
}
function B(e) {
    let {
            def: l,
            heading: t,
            hint: a,
            value: r,
            disabled: i,
            onChange: s,
            options: u,
            placeholder: o,
            onQueryChange: d,
            matchSorterOptions: c,
        } = e,
        f = (0, L.TN)(r),
        m = (0, L.Sj)(u, r, (e) => ({ id: e, value: e, label: e })),
        h = {
            label: l.label,
            hideLabel: null != t,
            options: !0 === l.multiple ? (0, L.U5)(m, f) : m,
            placeholder: o,
            onQueryChange: d,
            matchSorterOptions: c,
            disabled: i,
            fullWidth: !0,
            clearable: !0,
        };
    return (0, n.jsxs)("div", {
        className: null == t ? K._6 : K.qs,
        children: [
            t,
            !0 === l.multiple
                ? (0, n.jsx)(p.Z, {
                      ...h,
                      selectionMode: "multiple",
                      wrapTags: !0,
                      value: f,
                      onSelectionChange: (e) => s(e ?? []),
                  })
                : (0, n.jsx)(p.Z, { ...h, selectionMode: "single", value: f[0], onSelectionChange: (e) => s(e ?? "") }),
            null != a ? (0, n.jsx)(A.A, { text: a, variant: "body-xs/normal", color: "text-muted" }) : null,
        ],
    });
}
function Q(e) {
    let { guildId: l, fallback: t, ...a } = e,
        r = (0, v.A)(l, a.def.channel_filter);
    return null == r ? t : (0, n.jsx)(B, { ...a, options: r, placeholder: M.intl.string(T.default.iZIF9m) });
}
function J(e) {
    let { guildId: l, ...t } = e;
    return (0, n.jsx)(B, { ...t, options: (0, x.A)(l) });
}
function X(e) {
    let { guildId: l, ...t } = e,
        { options: a, onQueryChange: r, matchSorterOptions: i } = (0, g.A)(l, (0, L.TN)(t.value));
    return (0, n.jsx)(B, { ...t, options: a, onQueryChange: r, matchSorterOptions: i });
}
function Y(e) {
    let { guildId: l, fallback: t, ...a } = e;
    if (null == l) return t;
    switch (a.def.type) {
        case "channel":
            return (0, n.jsx)(Q, { ...a, guildId: l, fallback: t });
        case "role":
            return (0, n.jsx)(J, { ...a, guildId: l });
        default:
            return (0, n.jsx)(X, { ...a, guildId: l });
    }
}
