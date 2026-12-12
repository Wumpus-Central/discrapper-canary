t.d(l, { A: () => W });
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
    A = t(633636),
    k = t(383668),
    w = t(442331),
    S = t(661095),
    E = t(743082),
    C = t(512976);
function I(e) {
    let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return e?.required === !0 && ("secret" !== e.type || !l);
}
var N = t(513425),
    P = t(596556),
    T = t(258576),
    _ = t(146587),
    M = t(44252),
    L = t(950902),
    O = t(331322),
    q = t(782973);
t(321073);
var $ = t(896170),
    U = t(273626),
    H = t(787763),
    D = t(760751);
let G = ["label", "description"];
function R(e) {
    let l,
        t,
        i,
        { value: s, onChange: u, maxOptionsVisible: o = 6, ...d } = e,
        { allOptions: c, runningIds: f } =
            (a.useEffect(() => {
                U.A.getDetectableGames();
            }, []),
            (l = (0, r.bG)([D.A], () => D.A.games)),
            (t = (0, r.bG)([H.Ay], () =>
                H.Ay.getRunningGames()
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
                            : (0, $.Ht)([...c], m, { keys: G }).slice(0, 50)).map((e) => e.value),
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
        customMatchSorter: z,
        onQueryChange: (e) => h(e.target.value),
        onSelectionChange: (e) => {
            (h(""), u(e));
        },
    });
}
function z(e) {
    return e;
}
function F(e) {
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
                      children: _.intl.string(T.default.cqWCNY),
                  })
                : t,
            (0, n.jsx)(R, {
                label: l.label,
                hideLabel: v || null != t,
                placeholder: _.intl.string(T.default["74Afoq"]),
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
                      children: _.intl.string(T.default["/++Pf+"]),
                  })
                : null,
            (0, n.jsx)(u.S, {
                label: _.intl.string(v ? T.default.dbuk9m : T.default["4I6yiG"]),
                checked: h,
                disabled: o,
                onChange: (e) => {
                    (f(!e), d([]));
                },
            }),
            v || null == r ? null : (0, n.jsx)(k.A, { text: r, variant: "body-xs/normal", color: "text-muted" }),
        ],
    });
}
var B = t(183265);
let K = { values: {}, secrets: {} };
function W(e) {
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
        [H, D] = a.useState(K),
        G = JSON.stringify(U?.values ?? null),
        [R, z] = a.useState({ storedKey: G, settings: U });
    if (R.storedKey !== G) {
        z({ storedKey: G, settings: U });
        let e = R.settings,
            l = null != e && null != U ? { ...e, schema: U.schema } : e,
            t = Object.entries(H.values).filter((e) => {
                let [t, n] = e;
                return !(0, S.L8)(l, t, n);
            });
        t.length !== Object.keys(H.values).length && D({ ...H, values: Object.fromEntries(t) });
    }
    let [W, Z] = a.useState({}),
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
        return H.values[e.key] ?? U?.values[e.key];
    }
    let ev = a.useMemo(
            () =>
                (U?.secrets ?? []).map((e) => ({ ...e, def: em.find((l) => l.key === e.name && "secret" === l.type) })),
            [em, U],
        ),
        eg = em.filter((e) => "secret" !== e.type),
        ex = new Map(ev.map((e) => [e.name, e])),
        eb = (0, C.CK)(t).filter((e) => eg.some((l) => l.key === e) || ex.has(e)),
        ej = eb.length > 0,
        ey = null == U ? null : (0, C.Nx)(eb, U),
        eA = a.useMemo(() => {
            let e = {};
            for (let [l, t] of Object.entries(H.secrets)) "" !== t.trim() && (e[l] = t.trim());
            return { ...(0, S.DG)(U, H.values), ...(0, S.mU)(em, e) };
        }, [H, em, U]),
        ek = ej && null != U ? (0, M.ue)(eb, U, { values: H.values, secrets: H.secrets }) : null,
        ew = (0, M.eX)((ek ?? []).filter((e) => e.needed).map((e) => e.label));
    function eS(e) {
        let l = ej ? (0, M.q9)(e, H.values[e.key]) : null;
        if (null != l)
            return "min" === l.kind
                ? _.intl.formatToPlainString(T.default.kDApFd, { min: l.min })
                : "max" === l.kind
                  ? _.intl.formatToPlainString(T.default["5ft/Ii"], { max: l.max })
                  : _.intl.string(T.default["0A2STI"]);
    }
    let eE = (ey?.valueKeys ?? []).map((e) => eg.find((l) => l.key === e)).find((e) => null != e && null != eS(e)),
        eC = null == eE ? null : eE.key,
        eI = null != eC,
        eN = em.some((e) => "game" === e.type && !0 === eu[e.key]),
        eP = (null != eA.values || null != eA.secrets || eI) && !eN,
        eT = a.useCallback(async () => {
            if (eN) return !1;
            if (null != eC) return (en(!0), er(eC), document.getElementById(`${ei}-${eC}`)?.focus(), !1);
            if (!eP || Q) return !0;
            (J(!0), ee(!1));
            let e = ++el.current,
                t = "" !== ew;
            function n(e) {
                (!(function (e, l) {
                    let { rebuildRequired: t, notifyAgent: n, incomplete: a = !1 } = l;
                    n || N.A.hasPendingSettingsRequest(e)
                        ? a || (0, P.dv)(e, _.intl.string(T.default["08bsJL"]))
                        : t && (0, E.ss)(e);
                })(l, { rebuildRequired: e, notifyAgent: v, incomplete: t }),
                    t
                        ? (0, i.P0)({
                              text: _.intl.formatToPlainString(T.default["xfz7+k"], { items: ew }),
                              variant: "success",
                          })
                        : x?.());
            }
            let a = (0, E.nU)(l, eA);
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
                                    })(e, H),
                                ),
                                Z((e) =>
                                    Object.fromEntries(
                                        Object.entries(e).filter((e) => {
                                            let [l] = e;
                                            return !(l in H.secrets);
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
                J(!1);
            }
        }, [eP, eC, H, ei, eN, v, x, l, q, Q, ew, eA]);
    function e_(e) {
        let l = [
            e?.hint != null && "" !== e.hint ? e.hint : void 0,
            e?.requires_rebuild === !0 ? _.intl.string(T.default["4kCM6H"]) : void 0,
            e?.type === "secret" && null != e.hosts && e.hosts.length > 0
                ? _.intl.formatToPlainString(T.default.Ww9HFO, { hosts: e.hosts.join(", ") })
                : void 0,
        ].filter((e) => null != e);
        return 0 === l.length ? void 0 : l.join(" ");
    }
    function eM(e) {
        return !0 === e.requires_rebuild ? _.intl.string(T.default["4kCM6H"]) : void 0;
    }
    function eL(e) {
        let t = (function (e) {
                if (ej)
                    return (0, n.jsx)(A.A, {
                        fieldId: `${ei}-${e.key}`,
                        label: e.label,
                        help: e.hint,
                        labelsInput: !1,
                        optional: !I(e),
                    });
            })(e),
            a = e_(e),
            r = null == t ? a : eM(e),
            i = e.key;
        if ("select" === e.type) {
            let l = ep(e),
                a = (e.options ?? []).map((e) => ({ id: e.value, label: e.label, value: e.value }));
            return (0, n.jsxs)(
                "div",
                {
                    className: null == t ? B._6 : B.qs,
                    children: [
                        t,
                        !0 === e.multiple
                            ? (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != t,
                                  options: a,
                                  value: Array.isArray(l) ? l : [],
                                  onSelectionChange: (e) => ec(i, e),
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
                                  onSelectionChange: (e) => ec(i, e),
                                  selectionMode: "single",
                                  disabled: X,
                                  fullWidth: !0,
                              }),
                        null != r ? (0, n.jsx)(k.A, { text: r, variant: "body-xs/normal", color: "text-muted" }) : null,
                    ],
                },
                i,
            );
        }
        return "checkbox" === e.type
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: B._6,
                      children: [
                          (0, n.jsx)(u.S, {
                              label: e.label,
                              checked: !0 === ep(e),
                              onChange: (e) => ec(i, e),
                              disabled: X,
                          }),
                          null != a
                              ? (0, n.jsx)(k.A, {
                                    text: a,
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    shortLinks: ej,
                                })
                              : null,
                      ],
                  },
                  i,
              )
            : "game" === e.type
              ? (0, n.jsx)(
                    F,
                    {
                        def: e,
                        heading: t,
                        hint: r,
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
                          projectId: l,
                          isPreview: g,
                          guildId: eh,
                          def: e,
                          heading: t,
                          hint: r,
                          value: ep(e),
                          disabled: X,
                          onChange: (e) => ec(i, e),
                          fallback: eO(e, a),
                      },
                      i,
                  )
                : eO(e, a);
    }
    function eO(e, l) {
        let t = e.key,
            a = ep(e);
        if (ej) {
            let l = `${ei}-${t}`,
                r = I(e),
                i = null != e.hint && "" !== e.hint,
                { markId: s, helpId: u } = (0, A.x)(l),
                c = [r ? null : s, i ? u : null].filter((e) => null != e).join(" "),
                f = {
                    id: l,
                    name: e.key,
                    required: r,
                    "aria-describedby": "" === c ? void 0 : c,
                    helperText: eM(e),
                    onChange: (e) => ec(t, e),
                    disabled: X,
                };
            return (0, n.jsxs)(
                "div",
                {
                    className: B.qs,
                    children: [
                        (0, n.jsx)(A.A, { fieldId: l, label: e.label, help: e.hint, optional: !r }),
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
                      required: I(e),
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
                      className: B._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: e.label,
                              name: e.key,
                              autoComplete: "off",
                              required: I(e),
                              value: Array.isArray(a) ? a.join(", ") : null == a ? "" : String(a),
                              onChange: (e) => ec(t, e),
                              disabled: X,
                              fullWidth: !0,
                              ...("number" === e.type ? { type: "number", min: e.min, max: e.max, step: e.step } : {}),
                          }),
                          null != l
                              ? (0, n.jsx)(k.A, { text: l, variant: "body-xs/normal", color: "text-muted" })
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
                    replacing: !0 === W[e.name],
                    onReplace: () => Z((l) => ({ ...l, [e.name]: !0 })),
                    required: e.def?.required === !0,
                    value: H.secrets[e.name] ?? "",
                    onChange: (l) => ef(e.name, l),
                    disabled: X,
                },
                e.name,
            );
        let t = e_(e.def);
        return e.set && !0 !== W[e.name]
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: B.tx,
                      children: [
                          (0, n.jsxs)("div", {
                              className: B.DE,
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
                                      ? (0, n.jsx)(k.A, { text: t, variant: "body-xs/normal", color: "text-muted" })
                                      : null,
                              ],
                          }),
                          (0, n.jsx)(f.$, {
                              variant: "secondary",
                              size: "sm",
                              text: _.intl.string(T.default.RsvBGf),
                              "aria-label": _.intl.formatToPlainString(T.default.WjoM7z, { label: l }),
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
                      className: B._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: l,
                              name: e.name,
                              type: "password",
                              autoComplete: "off",
                              placeholder: e.set
                                  ? "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                                  : void 0,
                              required: I(e.def, e.set),
                              value: H.secrets[e.name] ?? "",
                              onChange: (l) => ef(e.name, l),
                              disabled: X,
                              fullWidth: !0,
                          }),
                          null != t
                              ? (0, n.jsx)(k.A, { text: t, variant: "body-xs/normal", color: "text-muted" })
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
        eH = null == eU ? void 0 : eS(eU),
        eD = null != eU && null != eH ? (0, M.hI)(eU.label, eH) : null == ek ? null : (0, M.xM)(ek),
        eG = (0, n.jsxs)("div", {
            className: ej ? B.kP : B.Ek,
            children: [
                null != p && "" !== p
                    ? (0, n.jsx)(k.A, { text: p, variant: "body-sm/normal", color: "text-default", shortLinks: ej })
                    : null,
                null == U
                    ? (0, n.jsx)("div", { className: B.kZ, children: (0, n.jsx)(m.y, {}) })
                    : 0 === eg.length && 0 === ev.length
                      ? (0, n.jsx)(c.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: _.intl.string(T.default.lJJayk),
                        })
                      : null,
                null == ey
                    ? null
                    : ej
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                ey.secretKeys.length > 0
                                    ? (0, n.jsx)(j.A, {
                                          title: _.intl.string(T.default["xEfQj/"]),
                                          children: ey.secretKeys.map(e$),
                                      })
                                    : null,
                                ey.sectioned
                                    ? (0, n.jsxs)("section", {
                                          className: B.$w,
                                          "aria-labelledby": es,
                                          children: [
                                              (0, n.jsxs)("div", {
                                                  className: B.uT,
                                                  children: [
                                                      (0, n.jsx)(h.D, {
                                                          variant: "heading-sm/semibold",
                                                          id: es,
                                                          children: _.intl.string(T.default["I+6HlE"]),
                                                      }),
                                                      (0, n.jsx)(c.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          children: _.intl.string(T.default.ZyFI3A),
                                                      }),
                                                  ],
                                              }),
                                              ey.valueKeys.map(e$),
                                          ],
                                      })
                                    : ey.valueKeys.length > 0
                                      ? (0, n.jsx)("div", { className: B.$w, children: ey.valueKeys.map(e$) })
                                      : null,
                            ],
                        })
                      : eg.map(eL),
            ],
        }),
        eR = (0, n.jsxs)("div", {
            className: B.Ek,
            children: [
                (0, n.jsx)(c.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    selectable: !0,
                    children: _.intl.string(T.default.jgDBJZ),
                }),
                ev.map(eq),
            ],
        });
    return (0, n.jsx)(n.Fragment, {
        children: $({
            fields: eG,
            secretFields: eR,
            loaded: null != U,
            valueCount: eg.length,
            secretCount: ev.length,
            canSave: eP,
            invalid: eN,
            saving: Q,
            isScoped: ej,
            progress: null == ek ? null : { filled: ek.filter((e) => e.filled).length, total: ek.length },
            status: eD,
            statusIsError: null != eH,
            saveError: V ? _.intl.string(T.default["A5TC+K"]) : null,
            submit: eT,
        }),
    });
}
function Z(e) {
    let {
            def: l,
            heading: t,
            hint: a,
            value: r,
            disabled: i,
            onChange: s,
            options: u,
            placeholder: o,
            warning: d,
            onQueryChange: f,
            matchSorterOptions: m,
        } = e,
        h = (0, L.TN)(r),
        v = (0, L.Sj)(u, r, (e) => ({ id: e, value: e, label: e })),
        g = {
            label: l.label,
            hideLabel: null != t,
            options: !0 === l.multiple ? (0, L.U5)(v, h) : v,
            placeholder: o,
            onQueryChange: f,
            matchSorterOptions: m,
            disabled: i,
            fullWidth: !0,
            clearable: !0,
        };
    return (0, n.jsxs)("div", {
        className: null == t ? B._6 : B.qs,
        children: [
            t,
            !0 === l.multiple
                ? (0, n.jsx)(p.Z, {
                      ...g,
                      selectionMode: "multiple",
                      wrapTags: !0,
                      value: h,
                      onSelectionChange: (e) => s(e ?? []),
                  })
                : (0, n.jsx)(p.Z, { ...g, selectionMode: "single", value: h[0], onSelectionChange: (e) => s(e ?? "") }),
            null != d
                ? (0, n.jsx)(c.E, { variant: "body-xs/normal", color: "text-feedback-warning", children: d })
                : null,
            null != a ? (0, n.jsx)(k.A, { text: a, variant: "body-xs/normal", color: "text-muted" }) : null,
        ],
    });
}
function Q(e) {
    let { projectId: l, isPreview: t, guildId: r, fallback: i, ...s } = e,
        u = (0, v.A)(r, s.def.channel_filter),
        o = a.useMemo(() => (0, L.TN)(s.value), [s.value]),
        d = (0, L.Q_)(l, r, t, o);
    return null == u
        ? i
        : (0, n.jsx)(Z, {
              ...s,
              options: u,
              placeholder: _.intl.string(T.default.iZIF9m),
              warning: d ? _.intl.string(T.default.BudgU2) : void 0,
          });
}
function J(e) {
    let { guildId: l, ...t } = e;
    return (0, n.jsx)(Z, { ...t, options: (0, x.A)(l) });
}
function X(e) {
    let { guildId: l, ...t } = e,
        { options: a, onQueryChange: r, matchSorterOptions: i } = (0, g.A)(l, (0, L.TN)(t.value));
    return (0, n.jsx)(Z, { ...t, options: a, onQueryChange: r, matchSorterOptions: i });
}
function Y(e) {
    let { projectId: l, isPreview: t, guildId: a, fallback: r, ...i } = e;
    if (null == a) return r;
    switch (i.def.type) {
        case "channel":
            return (0, n.jsx)(Q, { ...i, projectId: l, isPreview: t, guildId: a, fallback: r });
        case "role":
            return (0, n.jsx)(J, { ...i, guildId: a });
        default:
            return (0, n.jsx)(X, { ...i, guildId: a });
    }
}
