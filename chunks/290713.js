t.d(l, { A: () => Z });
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
    m = t(289873),
    h = t(534514),
    p = t(890497),
    v = t(300344),
    g = t(614733),
    x = t(904363),
    b = t(347941),
    j = t(225446),
    y = t(633636),
    k = t(383668),
    A = t(442331),
    w = t(661095),
    S = t(743082),
    C = t(512976);
function E(e) {
    let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return e?.required === !0 && ("secret" !== e.type || !l);
}
var P = t(513425),
    N = t(540665),
    I = t(258576),
    T = t(792996),
    M = t(44252),
    _ = t(950902),
    L = t(331322),
    q = t(782973);
t(321073);
var $ = t(896170),
    O = t(273626),
    U = t(787763),
    z = t(760751);
let F = ["label", "description"];
function D(e) {
    let l,
        t,
        r,
        { value: s, onChange: u, maxOptionsVisible: o = 6, ...d } = e,
        { allOptions: c, runningIds: f } =
            (a.useEffect(() => {
                O.A.getDetectableGames();
            }, []),
            (l = (0, i.bG)([z.A], () => z.A.games)),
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
                (0, _.U5)([...l, ...n], s)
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
        customMatchSorter: H,
        onQueryChange: (e) => h(e.target.value),
        onSelectionChange: (e) => {
            (h(""), u(e));
        },
    });
}
function H(e) {
    return e;
}
function R(e) {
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
        m = a.useMemo(() => (Array.isArray(r) ? r : []), [r]),
        h = Array.isArray(r) && 0 === r.length && !s,
        p = a.useId(),
        v = l.key === q.B;
    return (0, n.jsxs)(L.B, {
        gap: 8,
        role: "group",
        "aria-label": l.label,
        "data-conjure-game-setting": l.key,
        children: [
            v
                ? (0, n.jsx)(c.E, {
                      variant: "body-sm/normal",
                      color: "text-default",
                      children: T.intl.string(I.default.cqWCNY),
                  })
                : t,
            (0, n.jsx)(D, {
                label: l.label,
                hideLabel: v || null != t,
                placeholder: T.intl.string(I.default["74Afoq"]),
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
                      children: T.intl.string(I.default["/++Pf+"]),
                  })
                : null,
            (0, n.jsx)(u.S, {
                label: T.intl.string(v ? I.default.dbuk9m : I.default["4I6yiG"]),
                checked: h,
                disabled: o,
                onChange: (e) => {
                    (f(!e), d([]));
                },
            }),
            v || null == i ? null : (0, n.jsx)(k.A, { text: i, variant: "body-xs/normal", color: "text-muted" }),
        ],
    });
}
var G = t(183265);
let K = { values: {}, secrets: {} };
function Z(e) {
    let { projectId: l, scopeKeys: t, note: p, notifyAgent: v = !1, isPreview: g = !1, onSaved: x, children: L } = e,
        q = (0, i.bG)([A.A], () => A.A.getSettings(l)),
        [$, O] = a.useState(K),
        [U, z] = a.useState({}),
        [F, D] = a.useState(!1),
        [H, Z] = a.useState(!1),
        [W, B] = a.useState(!1),
        [Q, X] = a.useState(null),
        Y = a.useId(),
        V = a.useId(),
        [ee, el] = a.useState({}),
        et = a.useCallback((e, l) => {
            el((t) => (t[e] === l ? t : { ...t, [e]: l }));
        }, []),
        en = a.useCallback((e, l) => {
            (Z(!1), X((l) => (l === e ? null : l)), O((t) => ({ ...t, values: { ...t.values, [e]: l } })));
        }, []),
        ea = a.useCallback((e, l) => {
            (Z(!1), O((t) => ({ ...t, secrets: { ...t.secrets, [e]: l } })));
        }, []),
        ei = a.useMemo(() => q?.schema ?? [], [q]),
        er = (0, _.Tj)(l, g);
    function es(e) {
        return $.values[e.key] ?? q?.values[e.key];
    }
    let eu = a.useMemo(
            () =>
                (q?.secrets ?? []).map((e) => ({ ...e, def: ei.find((l) => l.key === e.name && "secret" === l.type) })),
            [ei, q],
        ),
        eo = ei.filter((e) => "secret" !== e.type),
        ed = new Map(eu.map((e) => [e.name, e])),
        ec = (0, C.CK)(t).filter((e) => eo.some((l) => l.key === e) || ed.has(e)),
        ef = ec.length > 0,
        em = null == q ? null : (0, C.Nx)(ec, q),
        eh = a.useMemo(() => {
            let e = {};
            for (let [l, t] of Object.entries($.secrets)) "" !== t.trim() && (e[l] = t.trim());
            return { ...(0, w.DG)(q, $.values), ...(0, w.mU)(ei, e) };
        }, [$, ei, q]),
        ep = ef && null != q ? (0, M.ue)(ec, q, { values: $.values, secrets: $.secrets }) : null,
        ev = (0, M.eX)((ep ?? []).filter((e) => e.needed).map((e) => e.label));
    function eg(e) {
        let l = ef ? (0, M.q9)(e, $.values[e.key]) : null;
        if (null != l)
            return "min" === l.kind
                ? T.intl.formatToPlainString(I.default.kDApFd, { min: l.min })
                : "max" === l.kind
                  ? T.intl.formatToPlainString(I.default["5ft/Ii"], { max: l.max })
                  : T.intl.string(I.default["0A2STI"]);
    }
    let ex = (em?.valueKeys ?? []).map((e) => eo.find((l) => l.key === e)).find((e) => null != e && null != eg(e)),
        eb = null == ex ? null : ex.key,
        ej = null != eb,
        ey = ei.some((e) => "game" === e.type && !0 === ee[e.key]),
        ek = (null != eh.values || null != eh.secrets || ej) && !ey,
        eA = a.useCallback(async () => {
            if (ey) return !1;
            if (null != eb) return (B(!0), X(eb), document.getElementById(`${Y}-${eb}`)?.focus(), !1);
            if (!ek || F) return !0;
            (D(!0), Z(!1));
            try {
                let { rebuildRequired: e } = await (0, S.nU)(l, eh),
                    t = "" !== ev;
                return (
                    !(function (e, l) {
                        let { rebuildRequired: t, notifyAgent: n, incomplete: a = !1 } = l;
                        n || P.A.hasPendingSettingsRequest(e)
                            ? a || (0, N.dv)(e, T.intl.string(I.default["08bsJL"]))
                            : t && (0, S.ss)(e);
                    })(l, { rebuildRequired: e, notifyAgent: v, incomplete: t }),
                    O(K),
                    z({}),
                    B(!1),
                    t
                        ? (0, r.P0)({
                              text: T.intl.formatToPlainString(I.default["xfz7+k"], { items: ev }),
                              variant: "success",
                          })
                        : x?.(),
                    !0
                );
            } catch {
                return (Z(!0), !1);
            } finally {
                D(!1);
            }
        }, [ek, eb, Y, ey, v, x, l, F, ev, eh]);
    function ew(e) {
        let l = [
            e?.hint != null && "" !== e.hint ? e.hint : void 0,
            e?.requires_rebuild === !0 ? T.intl.string(I.default["4kCM6H"]) : void 0,
            e?.type === "secret" && null != e.hosts && e.hosts.length > 0
                ? T.intl.formatToPlainString(I.default.Ww9HFO, { hosts: e.hosts.join(", ") })
                : void 0,
        ].filter((e) => null != e);
        return 0 === l.length ? void 0 : l.join(" ");
    }
    function eS(e) {
        return !0 === e.requires_rebuild ? T.intl.string(I.default["4kCM6H"]) : void 0;
    }
    function eC(e) {
        let l = (function (e) {
                if (ef)
                    return (0, n.jsx)(y.A, {
                        fieldId: `${Y}-${e.key}`,
                        label: e.label,
                        help: e.hint,
                        labelsInput: !1,
                        optional: !E(e),
                    });
            })(e),
            t = ew(e),
            a = null == l ? t : eS(e),
            i = e.key;
        if ("select" === e.type) {
            let t = es(e),
                r = (e.options ?? []).map((e) => ({ id: e.value, label: e.label, value: e.value }));
            return (0, n.jsxs)(
                "div",
                {
                    className: null == l ? G._6 : G.qs,
                    children: [
                        l,
                        !0 === e.multiple
                            ? (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: r,
                                  value: Array.isArray(t) ? t : [],
                                  onSelectionChange: (e) => en(i, e),
                                  selectionMode: "multiple",
                                  wrapTags: !0,
                                  disabled: F,
                                  fullWidth: !0,
                              })
                            : (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: r,
                                  value: "string" == typeof t ? t : void 0,
                                  onSelectionChange: (e) => en(i, e),
                                  selectionMode: "single",
                                  disabled: F,
                                  fullWidth: !0,
                              }),
                        null != a ? (0, n.jsx)(k.A, { text: a, variant: "body-xs/normal", color: "text-muted" }) : null,
                    ],
                },
                i,
            );
        }
        return "checkbox" === e.type
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: G._6,
                      children: [
                          (0, n.jsx)(u.S, {
                              label: e.label,
                              checked: !0 === es(e),
                              onChange: (e) => en(i, e),
                              disabled: F,
                          }),
                          null != t
                              ? (0, n.jsx)(k.A, {
                                    text: t,
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    shortLinks: ef,
                                })
                              : null,
                      ],
                  },
                  i,
              )
            : "game" === e.type
              ? (0, n.jsx)(
                    R,
                    {
                        def: e,
                        heading: l,
                        hint: a,
                        value: es(e),
                        pickingEmpty: !0 === ee[e.key],
                        disabled: F,
                        onChange: (l) => en(e.key, l),
                        onPickingEmptyChange: (l) => et(e.key, l),
                    },
                    e.key,
                )
              : "channel" === e.type || "role" === e.type || "user" === e.type
                ? (0, n.jsx)(
                      J,
                      {
                          guildId: er,
                          def: e,
                          heading: l,
                          hint: a,
                          value: es(e),
                          disabled: F,
                          onChange: (e) => en(i, e),
                          fallback: eE(e, t),
                      },
                      i,
                  )
                : eE(e, t);
    }
    function eE(e, l) {
        let t = e.key,
            a = es(e);
        if (ef) {
            let l = `${Y}-${t}`,
                i = E(e),
                r = null != e.hint && "" !== e.hint,
                { markId: s, helpId: u } = (0, y.x)(l),
                c = [i ? null : s, r ? u : null].filter((e) => null != e).join(" "),
                f = {
                    id: l,
                    name: e.key,
                    required: i,
                    "aria-describedby": "" === c ? void 0 : c,
                    helperText: eS(e),
                    onChange: (e) => en(t, e),
                    disabled: F,
                };
            return (0, n.jsxs)(
                "div",
                {
                    className: G.qs,
                    children: [
                        (0, n.jsx)(y.A, { fieldId: l, label: e.label, help: e.hint, optional: !i }),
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
                                  error: W ? eg(e) : void 0,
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
                      onChange: (e) => en(t, e),
                      disabled: F,
                      rows: 6,
                      maxRows: 15,
                      autosize: !0,
                  },
                  t,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: G._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: e.label,
                              name: e.key,
                              autoComplete: "off",
                              required: E(e),
                              value: Array.isArray(a) ? a.join(", ") : null == a ? "" : String(a),
                              onChange: (e) => en(t, e),
                              disabled: F,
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
    function eP(e) {
        let l = e.def?.label ?? e.name;
        if (ef)
            return (0, n.jsx)(
                b.A,
                {
                    fieldId: `${Y}-${e.name}`,
                    name: e.name,
                    label: l,
                    help: e.def?.hint,
                    hosts: e.def?.hosts,
                    stored: e.set,
                    replacing: !0 === U[e.name],
                    onReplace: () => z((l) => ({ ...l, [e.name]: !0 })),
                    required: e.def?.required === !0,
                    value: $.secrets[e.name] ?? "",
                    onChange: (l) => ea(e.name, l),
                    disabled: F,
                },
                e.name,
            );
        let t = ew(e.def);
        return e.set && !0 !== U[e.name]
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: G.tx,
                      children: [
                          (0, n.jsxs)("div", {
                              className: G.DE,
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
                              text: T.intl.string(I.default.RsvBGf),
                              "aria-label": T.intl.formatToPlainString(I.default.WjoM7z, { label: l }),
                              disabled: F,
                              onClick: () => z((l) => ({ ...l, [e.name]: !0 })),
                          }),
                      ],
                  },
                  e.name,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: G._6,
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
                              value: $.secrets[e.name] ?? "",
                              onChange: (l) => ea(e.name, l),
                              disabled: F,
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
    function eN(e) {
        let l = ed.get(e);
        if (null != l) return eP(l);
        let t = eo.find((l) => l.key === e);
        return null == t ? null : eC(t);
    }
    let eI = H
            ? (0, n.jsx)(c.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  role: "alert",
                  children: T.intl.string(I.default["A5TC+K"]),
              })
            : null,
        eT = eo.find((e) => e.key === Q),
        eM = null == eT ? void 0 : eg(eT),
        e_ = null != eT && null != eM ? (0, M.hI)(eT.label, eM) : null == ep ? null : (0, M.xM)(ep),
        eL = (0, n.jsxs)("div", {
            className: ef ? G.kP : G.Ek,
            children: [
                null != p && "" !== p
                    ? (0, n.jsx)(k.A, { text: p, variant: "body-sm/normal", color: "text-default", shortLinks: ef })
                    : null,
                null == q
                    ? (0, n.jsx)("div", { className: G.kZ, children: (0, n.jsx)(m.y, {}) })
                    : 0 === eo.length && 0 === eu.length
                      ? (0, n.jsx)(c.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: T.intl.string(I.default.lJJayk),
                        })
                      : null,
                null == em
                    ? null
                    : ef
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                em.secretKeys.length > 0
                                    ? (0, n.jsx)(j.A, {
                                          title: T.intl.string(I.default["xEfQj/"]),
                                          children: em.secretKeys.map(eN),
                                      })
                                    : null,
                                em.sectioned
                                    ? (0, n.jsxs)("section", {
                                          className: G.$w,
                                          "aria-labelledby": V,
                                          children: [
                                              (0, n.jsxs)("div", {
                                                  className: G.uT,
                                                  children: [
                                                      (0, n.jsx)(h.D, {
                                                          variant: "heading-sm/semibold",
                                                          id: V,
                                                          children: T.intl.string(I.default["I+6HlE"]),
                                                      }),
                                                      (0, n.jsx)(c.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          children: T.intl.string(I.default.ZyFI3A),
                                                      }),
                                                  ],
                                              }),
                                              em.valueKeys.map(eN),
                                          ],
                                      })
                                    : em.valueKeys.length > 0
                                      ? (0, n.jsx)("div", { className: G.$w, children: em.valueKeys.map(eN) })
                                      : null,
                            ],
                        })
                      : eo.map(eC),
                eI,
            ],
        }),
        eq = (0, n.jsxs)("div", {
            className: G.Ek,
            children: [
                (0, n.jsx)(c.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    selectable: !0,
                    children: T.intl.string(I.default.jgDBJZ),
                }),
                eu.map(eP),
                eI,
            ],
        });
    return (0, n.jsx)(n.Fragment, {
        children: L({
            fields: eL,
            secretFields: eq,
            loaded: null != q,
            valueCount: eo.length,
            secretCount: eu.length,
            canSave: ek,
            invalid: ey,
            saving: F,
            isScoped: ef,
            progress: null == ep ? null : { filled: ep.filter((e) => e.filled).length, total: ep.length },
            status: e_,
            statusIsError: null != eM,
            submit: eA,
        }),
    });
}
function W(e) {
    let {
            def: l,
            heading: t,
            hint: a,
            value: i,
            disabled: r,
            onChange: s,
            options: u,
            placeholder: o,
            onQueryChange: d,
            matchSorterOptions: c,
        } = e,
        f = (0, _.TN)(i),
        m = (0, _.Sj)(u, i, (e) => ({ id: e, value: e, label: e })),
        h = {
            label: l.label,
            hideLabel: null != t,
            options: !0 === l.multiple ? (0, _.U5)(m, f) : m,
            placeholder: o,
            onQueryChange: d,
            matchSorterOptions: c,
            disabled: r,
            fullWidth: !0,
            clearable: !0,
        };
    return (0, n.jsxs)("div", {
        className: null == t ? G._6 : G.qs,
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
            null != a ? (0, n.jsx)(k.A, { text: a, variant: "body-xs/normal", color: "text-muted" }) : null,
        ],
    });
}
function B(e) {
    let { guildId: l, fallback: t, ...a } = e,
        i = (0, v.A)(l, a.def.channel_filter);
    return null == i ? t : (0, n.jsx)(W, { ...a, options: i, placeholder: T.intl.string(I.default.iZIF9m) });
}
function Q(e) {
    let { guildId: l, ...t } = e;
    return (0, n.jsx)(W, { ...t, options: (0, x.A)(l) });
}
function X(e) {
    let { guildId: l, ...t } = e,
        { options: a, onQueryChange: i, matchSorterOptions: r } = (0, g.A)(l, (0, _.TN)(t.value));
    return (0, n.jsx)(W, { ...t, options: a, onQueryChange: i, matchSorterOptions: r });
}
function J(e) {
    let { guildId: l, fallback: t, ...a } = e;
    if (null == l) return t;
    switch (a.def.type) {
        case "channel":
            return (0, n.jsx)(B, { ...a, guildId: l, fallback: t });
        case "role":
            return (0, n.jsx)(Q, { ...a, guildId: l });
        default:
            return (0, n.jsx)(X, { ...a, guildId: l });
    }
}
