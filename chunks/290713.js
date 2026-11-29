t.d(l, { A: () => B });
var n = t(477900),
    a = t(582128),
    r = t(855986),
    i = t(858899),
    s = t(691885),
    u = t(150934),
    o = t(103557),
    d = t(95477),
    c = t(834730),
    f = t(821609),
    m = t(289873),
    h = t(534514),
    g = t(890497),
    p = t(300344),
    v = t(614733),
    x = t(904363),
    b = t(347941),
    j = t(225446),
    y = t(633636),
    k = t(383668),
    A = t(442331),
    S = t(661095),
    w = t(743082),
    C = t(512976);
function E(e) {
    let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return e?.required === !0 && ("secret" !== e.type || !l);
}
var P = t(513425),
    T = t(540665),
    I = t(258576),
    N = t(792996),
    _ = t(44252),
    M = t(950902),
    L = t(331322),
    q = t(782973);
t(321073);
var $ = t(896170),
    z = t(273626),
    D = t(644727),
    O = t(760751);
let F = ["label", "description"];
function U(e) {
    let l,
        t,
        i,
        { value: s, onChange: u, maxOptionsVisible: o = 6, ...d } = e,
        { allOptions: c, runningIds: f } =
            (a.useEffect(() => {
                z.A.getDetectableGames();
            }, []),
            (l = (0, r.bG)([O.A], () => O.A.games)),
            (t = (0, r.bG)([D.Ay], () =>
                D.Ay.getRunningGames()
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
        p = a.useMemo(() => {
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
                (0, M.U5)([...l, ...n], s)
            );
        }, [c, m, f, s]);
    return (0, n.jsx)(g.Z, {
        ...d,
        selectionMode: "multiple",
        wrapTags: !0,
        fullWidth: !0,
        value: [...s],
        options: p,
        maxOptionsVisible: o,
        customMatchSorter: G,
        onQueryChange: (e) => h(e.target.value),
        onSelectionChange: (e) => {
            (h(""), u(e));
        },
    });
}
function G(e) {
    return e;
}
function H(e) {
    let { def: l, hint: t, value: r, pickingEmpty: i, disabled: s, onChange: o, onPickingEmptyChange: d } = e,
        f = a.useMemo(() => (Array.isArray(r) ? r : []), [r]),
        m = Array.isArray(r) && 0 === r.length && !i,
        h = a.useId(),
        g = l.key === q.B ? N.intl.string(I.default.cqWCNY) : (t ?? l.label);
    return (0, n.jsxs)(L.B, {
        gap: 8,
        "data-conjure-game-setting": l.key,
        children: [
            (0, n.jsx)(c.E, { variant: "body-sm/normal", color: "text-default", children: g }),
            (0, n.jsx)(U, {
                label: l.label,
                hideLabel: !0,
                placeholder: N.intl.string(I.default["74Afoq"]),
                value: f,
                disabled: s,
                "aria-invalid": i,
                "aria-errormessage": i ? h : void 0,
                onChange: (e) => {
                    (d(0 === e.length), o(e));
                },
            }),
            i
                ? (0, n.jsx)(c.E, {
                      id: h,
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: N.intl.string(I.default["/++Pf+"]),
                  })
                : null,
            (0, n.jsx)(u.S, {
                label: N.intl.string(I.default.dbuk9m),
                checked: m,
                disabled: s,
                onChange: (e) => {
                    (d(!e), o([]));
                },
            }),
        ],
    });
}
var R = t(183265);
let W = { values: {}, secrets: {} };
function B(e) {
    var l;
    let { projectId: t, scopeKeys: g, note: p, notifyAgent: v = !1, isPreview: x = !1, onSaved: L, children: q } = e,
        $ = (0, r.bG)([A.A], () => A.A.getSettings(t)),
        [z, D] = a.useState(W),
        [O, F] = a.useState({}),
        [U, G] = a.useState(!1),
        [B, K] = a.useState(!1),
        [Z, Q] = a.useState(!1),
        [V, Y] = a.useState(null),
        J = a.useId(),
        ee = a.useId(),
        [el, et] = a.useState({}),
        en = a.useCallback((e, l) => {
            et((t) => (t[e] === l ? t : { ...t, [e]: l }));
        }, []),
        ea = a.useCallback((e, l) => {
            (K(!1), Y((l) => (l === e ? null : l)), D((t) => ({ ...t, values: { ...t.values, [e]: l } })));
        }, []),
        er = a.useCallback((e, l) => {
            (K(!1), D((t) => ({ ...t, secrets: { ...t.secrets, [e]: l } })));
        }, []),
        ei = a.useMemo(() => $?.schema ?? [], [$]),
        es = (0, M.Tj)(t, x),
        { servers: eu, serverId: eo, setServerId: ed } = (0, M.v4)(t, x);
    function ec(e) {
        return (0, S.$c)(e, eo);
    }
    function ef(e) {
        return z.values[ec(e)] ?? (0, S.pn)($, e, eo);
    }
    let em = a.useMemo(
            () =>
                ($?.secrets ?? []).map((e) => ({ ...e, def: ei.find((l) => l.key === e.name && "secret" === l.type) })),
            [ei, $],
        ),
        eh = ei.filter((e) => "secret" !== e.type),
        eg = new Map(em.map((e) => [e.name, e])),
        ep = (0, C.CK)(g).filter((e) => eh.some((l) => l.key === e) || eg.has(e)),
        ev = ep.length > 0,
        ex = null == $ ? null : (0, C.Nx)(ep, $),
        eb = a.useMemo(() => {
            let e = {};
            for (let [l, t] of Object.entries(z.secrets)) "" !== t.trim() && (e[l] = t.trim());
            return { ...(0, S.DG)($, z.values), ...(0, S.mU)(ei, e) };
        }, [z, ei, $]),
        ej = ev && null != $ ? (0, _.ue)(ep, $, { values: z.values, secrets: z.secrets, serverId: eo }) : null,
        ey = (0, _.eX)((ej ?? []).filter((e) => e.needed).map((e) => e.label));
    function ek(e) {
        let l = ev ? (0, _.q9)(e, z.values[ec(e)]) : null;
        if (null != l)
            return "min" === l.kind
                ? N.intl.formatToPlainString(I.default.kDApFd, { min: l.min })
                : "max" === l.kind
                  ? N.intl.formatToPlainString(I.default["5ft/Ii"], { max: l.max })
                  : N.intl.string(I.default["0A2STI"]);
    }
    let eA = (ex?.valueKeys ?? []).map((e) => eh.find((l) => l.key === e)).find((e) => null != e && null != ek(e)),
        eS = null == eA ? null : ec(eA),
        ew = null != eS,
        eC = ei.some((e) => "game" === e.type && !0 === el[e.key]),
        eE = (null != eb.values || null != eb.server_values || null != eb.secrets || ew) && !eC,
        eP = a.useCallback(async () => {
            if (eC) return !1;
            if (null != eS) return (Q(!0), Y(eS), document.getElementById(`${J}-${eS}`)?.focus(), !1);
            if (!eE || U) return !0;
            (G(!0), K(!1));
            try {
                let { rebuildRequired: e } = await (0, w.nU)(t, eb),
                    l = "" !== ey;
                return (
                    !(function (e, l) {
                        let { rebuildRequired: t, notifyAgent: n, incomplete: a = !1 } = l;
                        n || P.A.hasPendingSettingsRequest(e)
                            ? a || (0, T.dv)(e, N.intl.string(I.default["08bsJL"]))
                            : t && (0, w.ss)(e);
                    })(t, { rebuildRequired: e, notifyAgent: v, incomplete: l }),
                    D(W),
                    F({}),
                    Q(!1),
                    l
                        ? (0, i.P0)({
                              text: N.intl.formatToPlainString(I.default["xfz7+k"], { items: ey }),
                              variant: "success",
                          })
                        : L?.(),
                    !0
                );
            } catch {
                return (K(!0), !1);
            } finally {
                G(!1);
            }
        }, [eE, eS, J, eC, v, L, t, U, ey, eb]);
    function eT(e) {
        let l = [
            e?.hint != null && "" !== e.hint ? e.hint : void 0,
            e?.requires_rebuild === !0 ? N.intl.string(I.default["4kCM6H"]) : void 0,
            e?.type === "secret" && null != e.hosts && e.hosts.length > 0
                ? N.intl.formatToPlainString(I.default.Ww9HFO, { hosts: e.hosts.join(", ") })
                : void 0,
        ].filter((e) => null != e);
        return 0 === l.length ? void 0 : l.join(" ");
    }
    function eI(e) {
        return !0 === e.requires_rebuild ? N.intl.string(I.default["4kCM6H"]) : void 0;
    }
    function eN(e) {
        let l = (function (e) {
                if (ev)
                    return (0, n.jsx)(y.A, {
                        fieldId: `${J}-${ec(e)}`,
                        label: e.label,
                        help: e.hint,
                        labelsInput: !1,
                        optional: !E(e),
                    });
            })(e),
            t = eT(e),
            a = null == l ? t : eI(e),
            r = ec(e);
        if ("select" === e.type) {
            let t = ef(e),
                i = (e.options ?? []).map((e) => ({ id: e.value, label: e.label, value: e.value }));
            return (0, n.jsxs)(
                "div",
                {
                    className: null == l ? R._6 : R.qs,
                    children: [
                        l,
                        !0 === e.multiple
                            ? (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: i,
                                  value: Array.isArray(t) ? t : [],
                                  onSelectionChange: (e) => ea(r, e),
                                  selectionMode: "multiple",
                                  wrapTags: !0,
                                  disabled: U,
                                  fullWidth: !0,
                              })
                            : (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: i,
                                  value: "string" == typeof t ? t : void 0,
                                  onSelectionChange: (e) => ea(r, e),
                                  selectionMode: "single",
                                  disabled: U,
                                  fullWidth: !0,
                              }),
                        null != a ? (0, n.jsx)(k.A, { text: a, variant: "body-xs/normal", color: "text-muted" }) : null,
                    ],
                },
                r,
            );
        }
        return "checkbox" === e.type
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: R._6,
                      children: [
                          (0, n.jsx)(u.S, {
                              label: e.label,
                              checked: !0 === ef(e),
                              onChange: (e) => ea(r, e),
                              disabled: U,
                          }),
                          null != t
                              ? (0, n.jsx)(k.A, {
                                    text: t,
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    shortLinks: ev,
                                })
                              : null,
                      ],
                  },
                  r,
              )
            : "game" === e.type
              ? (0, n.jsx)(
                    H,
                    {
                        def: e,
                        hint: t,
                        value: ef(e),
                        pickingEmpty: !0 === el[e.key],
                        disabled: U,
                        onChange: (l) => ea(e.key, l),
                        onPickingEmptyChange: (l) => en(e.key, l),
                    },
                    e.key,
                )
              : "channel" === e.type || "role" === e.type || "user" === e.type
                ? (0, n.jsx)(
                      X,
                      {
                          guildId: !0 === e.per_server ? eo : es,
                          def: e,
                          heading: l,
                          hint: a,
                          value: ef(e),
                          disabled: U,
                          onChange: (e) => ea(r, e),
                          fallback: e_(e, t),
                      },
                      r,
                  )
                : e_(e, t);
    }
    function e_(e, l) {
        let t = ec(e),
            a = ef(e);
        if (ev) {
            let l = `${J}-${t}`,
                r = E(e),
                i = null != e.hint && "" !== e.hint,
                { markId: s, helpId: u } = (0, y.x)(l),
                c = [r ? null : s, i ? u : null].filter((e) => null != e).join(" "),
                f = {
                    id: l,
                    name: e.key,
                    required: r,
                    "aria-describedby": "" === c ? void 0 : c,
                    helperText: eI(e),
                    onChange: (e) => ea(t, e),
                    disabled: U,
                };
            return (0, n.jsxs)(
                "div",
                {
                    className: R.qs,
                    children: [
                        (0, n.jsx)(y.A, { fieldId: l, label: e.label, help: e.hint, optional: !r }),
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
                                  error: Z ? ek(e) : void 0,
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
                      onChange: (e) => ea(t, e),
                      disabled: U,
                      rows: 6,
                      maxRows: 15,
                      autosize: !0,
                  },
                  t,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: R._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: e.label,
                              name: e.key,
                              autoComplete: "off",
                              required: E(e),
                              value: Array.isArray(a) ? a.join(", ") : null == a ? "" : String(a),
                              onChange: (e) => ea(t, e),
                              disabled: U,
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
    function eM(e) {
        let l = e.def?.label ?? e.name;
        if (ev)
            return (0, n.jsx)(
                b.A,
                {
                    fieldId: `${J}-${e.name}`,
                    name: e.name,
                    label: l,
                    help: e.def?.hint,
                    hosts: e.def?.hosts,
                    stored: e.set,
                    replacing: !0 === O[e.name],
                    onReplace: () => F((l) => ({ ...l, [e.name]: !0 })),
                    required: e.def?.required === !0,
                    value: z.secrets[e.name] ?? "",
                    onChange: (l) => er(e.name, l),
                    disabled: U,
                },
                e.name,
            );
        let t = eT(e.def);
        return e.set && !0 !== O[e.name]
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: R.tx,
                      children: [
                          (0, n.jsxs)("div", {
                              className: R.DE,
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
                              text: N.intl.string(I.default.RsvBGf),
                              "aria-label": N.intl.formatToPlainString(I.default.WjoM7z, { label: l }),
                              disabled: U,
                              onClick: () => F((l) => ({ ...l, [e.name]: !0 })),
                          }),
                      ],
                  },
                  e.name,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: R._6,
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
                              value: z.secrets[e.name] ?? "",
                              onChange: (l) => er(e.name, l),
                              disabled: U,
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
    function eL(e) {
        let l = eg.get(e);
        if (null != l) return eM(l);
        let t = eh.find((l) => l.key === e);
        return null == t ? null : eN(t);
    }
    let eq =
            0 === (l = (ev ? eh.filter((e) => ep.includes(e.key)) : eh).filter((e) => !0 === e.per_server)).length
                ? null
                : null == eo
                  ? (0, n.jsx)(c.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: N.intl.string(I.default.IT21e4),
                    })
                  : (0, n.jsxs)(n.Fragment, {
                        children: [
                            eu.length > 1
                                ? (0, n.jsxs)("div", {
                                      className: R._6,
                                      children: [
                                          (0, n.jsx)(s.l, {
                                              label: N.intl.string(I.default["6FmRyw"]),
                                              options: eu.map((e) => ({
                                                  id: e.guildId,
                                                  label: e.name,
                                                  value: e.guildId,
                                              })),
                                              value: eo,
                                              onSelectionChange: (e) => ed(e),
                                              selectionMode: "single",
                                              disabled: U,
                                              fullWidth: !0,
                                          }),
                                          (0, n.jsx)(c.E, {
                                              variant: "body-xs/normal",
                                              color: "text-muted",
                                              children: N.intl.string(I.default["NVQu+I"]),
                                          }),
                                      ],
                                  })
                                : null,
                            l.map(eN),
                        ],
                    }),
        e$ = B
            ? (0, n.jsx)(c.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  role: "alert",
                  children: N.intl.string(I.default["A5TC+K"]),
              })
            : null,
        ez = eh.find((e) => ec(e) === V),
        eD = null == ez ? void 0 : ek(ez),
        eO = null != ez && null != eD ? (0, _.hI)(ez.label, eD) : null == ej ? null : (0, _.xM)(ej),
        eF = (ex?.valueKeys ?? []).filter((e) => !eh.some((l) => l.key === e && !0 === l.per_server)),
        eU = (0, n.jsxs)("div", {
            className: ev ? R.kP : R.Ek,
            children: [
                null != p && "" !== p
                    ? (0, n.jsx)(k.A, { text: p, variant: "body-sm/normal", color: "text-default", shortLinks: ev })
                    : null,
                null == $
                    ? (0, n.jsx)("div", { className: R.kZ, children: (0, n.jsx)(m.y, {}) })
                    : 0 === eh.length && 0 === em.length
                      ? (0, n.jsx)(c.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: N.intl.string(I.default.lJJayk),
                        })
                      : null,
                null == ex
                    ? null
                    : ev
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                ex.secretKeys.length > 0
                                    ? (0, n.jsx)(j.A, {
                                          title: N.intl.string(I.default["xEfQj/"]),
                                          children: ex.secretKeys.map(eL),
                                      })
                                    : null,
                                ex.sectioned
                                    ? (0, n.jsxs)("section", {
                                          className: R.$w,
                                          "aria-labelledby": ee,
                                          children: [
                                              (0, n.jsxs)("div", {
                                                  className: R.uT,
                                                  children: [
                                                      (0, n.jsx)(h.D, {
                                                          variant: "heading-sm/semibold",
                                                          id: ee,
                                                          children: N.intl.string(I.default["I+6HlE"]),
                                                      }),
                                                      (0, n.jsx)(c.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          children: N.intl.string(I.default.ZyFI3A),
                                                      }),
                                                  ],
                                              }),
                                              eF.map(eL),
                                              eq,
                                          ],
                                      })
                                    : ex.valueKeys.length > 0
                                      ? (0, n.jsxs)("div", { className: R.$w, children: [eF.map(eL), eq] })
                                      : null,
                            ],
                        })
                      : (0, n.jsxs)(n.Fragment, { children: [eh.filter((e) => !0 !== e.per_server).map(eN), eq] }),
                e$,
            ],
        }),
        eG = (0, n.jsxs)("div", {
            className: R.Ek,
            children: [
                (0, n.jsx)(c.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    selectable: !0,
                    children: N.intl.string(I.default.jgDBJZ),
                }),
                em.map(eM),
                e$,
            ],
        });
    return (0, n.jsx)(n.Fragment, {
        children: q({
            fields: eU,
            secretFields: eG,
            loaded: null != $,
            valueCount: eh.length,
            secretCount: em.length,
            canSave: eE,
            invalid: eC,
            saving: U,
            isScoped: ev,
            progress: null == ej ? null : { filled: ej.filter((e) => e.filled).length, total: ej.length },
            status: eO,
            statusIsError: null != eD,
            submit: eP,
        }),
    });
}
function K(e) {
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
        f = (0, M.TN)(r),
        m = (0, M.Sj)(u, r, (e) => ({ id: e, value: e, label: e })),
        h = {
            label: l.label,
            hideLabel: null != t,
            options: !0 === l.multiple ? (0, M.U5)(m, f) : m,
            placeholder: o,
            onQueryChange: d,
            matchSorterOptions: c,
            disabled: i,
            fullWidth: !0,
            clearable: !0,
        };
    return (0, n.jsxs)("div", {
        className: null == t ? R._6 : R.qs,
        children: [
            t,
            !0 === l.multiple
                ? (0, n.jsx)(g.Z, {
                      ...h,
                      selectionMode: "multiple",
                      wrapTags: !0,
                      value: f,
                      onSelectionChange: (e) => s(e ?? []),
                  })
                : (0, n.jsx)(g.Z, { ...h, selectionMode: "single", value: f[0], onSelectionChange: (e) => s(e ?? "") }),
            null != a ? (0, n.jsx)(k.A, { text: a, variant: "body-xs/normal", color: "text-muted" }) : null,
        ],
    });
}
function Z(e) {
    let { guildId: l, fallback: t, ...a } = e,
        r = (0, p.A)(l, a.def.channel_filter);
    return null == r ? t : (0, n.jsx)(K, { ...a, options: r, placeholder: N.intl.string(I.default.iZIF9m) });
}
function Q(e) {
    let { guildId: l, ...t } = e;
    return (0, n.jsx)(K, { ...t, options: (0, x.A)(l) });
}
function V(e) {
    let { guildId: l, ...t } = e,
        { options: a, onQueryChange: r, matchSorterOptions: i } = (0, v.A)(l, (0, M.TN)(t.value));
    return (0, n.jsx)(K, { ...t, options: a, onQueryChange: r, matchSorterOptions: i });
}
function X(e) {
    let { guildId: l, fallback: t, ...a } = e;
    if (null == l) return t;
    switch (a.def.type) {
        case "channel":
            return (0, n.jsx)(Z, { ...a, guildId: l, fallback: t });
        case "role":
            return (0, n.jsx)(Q, { ...a, guildId: l });
        default:
            return (0, n.jsx)(V, { ...a, guildId: l });
    }
}
