l.d(t, { A: () => Y });
var n = l(477900),
    r = l(582128),
    a = l(855986),
    i = l(858899),
    s = l(691885),
    u = l(150934),
    o = l(103557),
    d = l(95477),
    c = l(834730),
    f = l(628284),
    m = l(646514),
    h = l(43990),
    g = l(765178),
    v = l(289873),
    p = l(534514),
    b = l(954040),
    x = l(165862),
    y = l(477782),
    j = l(866665),
    w = l(408278),
    k = l(365199),
    S = l(890497),
    C = l(300344),
    A = l(614733),
    E = l(904363),
    P = l(347941),
    T = l(225446),
    $ = l(536593),
    I = l(633636),
    L = l(383668),
    D = l(442331),
    N = l(661095),
    _ = l(743082),
    O = l(512976);
function M(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return e?.required === !0 && ("secret" !== e.type || !t);
}
var q = l(934375),
    R = l(179509),
    F = l(596556),
    K = l(215380),
    Z = l(146587),
    U = l(44252),
    H = l(950902),
    W = l(657217),
    z = l(183265);
let B = { values: {}, secrets: {} };
function Y(e) {
    let {
            projectId: t,
            scopeKeys: l,
            note: b,
            notifyAgent: x = !1,
            isPreview: y = !1,
            onSaved: j,
            locked: w = !1,
            saveTimeoutMs: k,
            children: S,
        } = e,
        C = (0, a.bG)([D.A], () => D.A.getSettings(t)),
        [A, E] = r.useState(B),
        Y = JSON.stringify(C?.values ?? null),
        [G, V] = r.useState({ storedKey: Y, settings: C });
    if (G.storedKey !== Y) {
        V({ storedKey: Y, settings: C });
        let e = G.settings,
            t = null != e && null != C ? { ...e, schema: C.schema } : e,
            l = Object.entries(A.values).filter((e) => {
                let [l, n] = e;
                return !(0, N.L8)(t, l, n);
            });
        l.length !== Object.keys(A.values).length && E({ ...A, values: Object.fromEntries(l) });
    }
    let [J, Q] = r.useState({}),
        [et, el] = r.useState({}),
        [en, er] = r.useState(null),
        [ea, ei] = r.useState(!1),
        es = ea || w,
        [eu, eo] = r.useState(null),
        ed = r.useRef(0),
        [ec, ef] = r.useState(!1),
        [em, eh] = r.useState(null),
        eg = r.useId();
    r.useEffect(() => {
        null != en && (document.getElementById(`${eg}-secret-${en.name}-${en.action}`)?.focus(), er(null));
    }, [en, eg]);
    let ev = r.useId(),
        [ep, eb] = r.useState({}),
        ex = r.useCallback((e, t) => {
            eb((l) => (l[e] === t ? l : { ...l, [e]: t }));
        }, []),
        ey = r.useCallback(
            (e, t) => {
                (eo(null),
                    eh((t) => (t === e ? null : t)),
                    E((l) => {
                        if (!(0, N.OD)(C, e, t)) return { ...l, values: { ...l.values, [e]: t } };
                        let { [e]: n, ...r } = l.values;
                        return { ...l, values: r };
                    }));
            },
            [C],
        ),
        ej = r.useCallback((e, t) => {
            (eo(null), E((l) => ({ ...l, secrets: { ...l.secrets, [e]: t } })));
        }, []),
        ew = r.useMemo(() => C?.schema ?? [], [C]),
        ek = (0, H.Tj)(t, y);
    function eS(e) {
        return A.values[e.key] ?? C?.values[e.key];
    }
    let eC = r.useMemo(
            () =>
                (C?.secrets ?? []).map((e) => ({ ...e, def: ew.find((t) => t.key === e.name && "secret" === t.type) })),
            [ew, C],
        ),
        eA = ew.filter((e) => "secret" !== e.type),
        eE = r.useMemo(() => new Map(eC.map((e) => [e.name, e])), [eC]),
        eP = (0, O.CK)(l).filter((e) => eA.some((t) => t.key === e) || eE.has(e)),
        eT = eP.length > 0,
        e$ = null == C ? null : (0, O.Nx)(eP, C),
        eI = r.useMemo(() => {
            let e = {};
            for (let [t, l] of Object.entries(A.secrets)) "" !== l.trim() && (e[t] = l.trim());
            for (let t of Object.keys(et)) et[t] && eE.get(t)?.set === !0 && (e[t] = null);
            return { ...(0, N.DG)(C, A.values), ...(0, N.mU)(ew, e) };
        }, [A, et, ew, eE, C]),
        eL = eT && null != C ? (0, U.ue)(eP, C, { values: A.values, secrets: A.secrets }) : null,
        eD = (0, U.eX)((eL ?? []).filter((e) => e.needed).map((e) => e.label));
    function eN(e) {
        let t = eT ? (0, U.q9)(e, A.values[e.key]) : null;
        if (null != t)
            return "min" === t.kind
                ? Z.intl.formatToPlainString(K.default.kDApFd, { min: t.min })
                : "max" === t.kind
                  ? Z.intl.formatToPlainString(K.default["5ft/Ii"], { max: t.max })
                  : Z.intl.string(K.default["0A2STI"]);
    }
    let e_ = (e$?.valueKeys ?? []).map((e) => eA.find((t) => t.key === e)).find((e) => null != e && null != eN(e)),
        eO = null == e_ ? null : e_.key,
        eM = null != eO,
        eq = ew.some((e) => "game" === e.type && !0 === ep[e.key]),
        eR = (null != eI.values || null != eI.secrets || eM) && !eq,
        eF = r.useCallback(async () => {
            if (eq) return !1;
            if (null != eO) return (ef(!0), eh(eO), document.getElementById(`${eg}-${eO}`)?.focus(), !1);
            if (!eR || ea) return !0;
            (ei(!0), eo(null));
            let e = ++ed.current,
                l = "" !== eD;
            function n(e) {
                (!(function (e, t) {
                    let { rebuildRequired: l, notifyAgent: n, incomplete: r = !1 } = t;
                    n || R.A.hasPendingSettingsRequest(e)
                        ? r || (0, F.dv)(e, Z.intl.string(K.default["08bsJL"]), void 0, { queueBehindTurn: !0 })
                        : l && (0, _.ss)(e);
                })(t, { rebuildRequired: e, notifyAgent: x, incomplete: l }),
                    l
                        ? (0, i.P0)({
                              text: Z.intl.formatToPlainString(K.default["xfz7+k"], { items: eD }),
                              variant: "success",
                          })
                        : j?.());
            }
            let r = (0, _.nU)(t, eI);
            try {
                let t = await (0, $.W)(r, k ?? null);
                if (!t.answered)
                    return (
                        (0, $.a)(r, (t) => {
                            let { rebuildRequired: l } = t;
                            ed.current === e &&
                                (n(l),
                                E((e) =>
                                    (function (e, t) {
                                        function l(e, t) {
                                            return Object.fromEntries(
                                                Object.entries(e).filter((e) => {
                                                    let [l, n] = e;
                                                    return !(l in t) || t[l] !== n;
                                                }),
                                            );
                                        }
                                        return { values: l(e.values, t.values), secrets: l(e.secrets, t.secrets) };
                                    })(e, A),
                                ),
                                Q((e) =>
                                    Object.fromEntries(
                                        Object.entries(e).filter((e) => {
                                            let [t] = e;
                                            return !(t in A.secrets);
                                        }),
                                    ),
                                ),
                                el((e) =>
                                    Object.fromEntries(
                                        Object.entries(e).filter((e) => {
                                            let [t] = e;
                                            return !et[t];
                                        }),
                                    ),
                                ),
                                eo(null));
                        }),
                        eo({ message: Z.intl.string(K.default["A5TC+K"]), fieldKey: null }),
                        !1
                    );
                return (n(t.value.rebuildRequired), E(B), Q({}), el({}), er(null), ef(!1), !0);
            } catch (e) {
                return (eo((0, q.qr)(e, ew)), !1);
            } finally {
                ei(!1);
            }
        }, [eR, eO, A, eg, eq, x, j, t, et, k, ea, ew, eD, eI]);
    function eK(e) {
        let t = [
            e?.hint != null && "" !== e.hint ? e.hint : void 0,
            e?.requires_rebuild === !0 ? Z.intl.string(K.default["4kCM6H"]) : void 0,
            e?.type === "secret" && null != e.hosts && e.hosts.length > 0
                ? Z.intl.formatToPlainString(K.default.Ww9HFO, { hosts: e.hosts.join(", ") })
                : void 0,
        ].filter((e) => null != e);
        return 0 === t.length ? void 0 : t.join(" ");
    }
    function eZ(e) {
        return !0 === e.requires_rebuild ? Z.intl.string(K.default["4kCM6H"]) : void 0;
    }
    function eU(e) {
        let l = (function (e) {
                if (eT)
                    return (0, n.jsx)(I.A, {
                        fieldId: `${eg}-${e.key}`,
                        label: e.label,
                        help: e.hint,
                        labelsInput: !1,
                        optional: !M(e),
                    });
            })(e),
            r = eK(e),
            a = null == l ? r : eZ(e),
            i = e.key;
        if ("select" === e.type) {
            let t = eS(e),
                r = (e.options ?? []).map((e) => ({ id: e.value, label: e.label, value: e.value }));
            return (0, n.jsxs)(
                "div",
                {
                    className: null == l ? z._6 : z.qs,
                    children: [
                        l,
                        !0 === e.multiple
                            ? (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: r,
                                  value: Array.isArray(t) ? t : [],
                                  onSelectionChange: (e) => ey(i, e),
                                  selectionMode: "multiple",
                                  wrapTags: !0,
                                  disabled: es,
                                  fullWidth: !0,
                              })
                            : (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: r,
                                  value: "string" == typeof t ? t : void 0,
                                  onSelectionChange: (e) => ey(i, e),
                                  selectionMode: "single",
                                  disabled: es,
                                  fullWidth: !0,
                              }),
                        null != a ? (0, n.jsx)(L.A, { text: a, variant: "body-xs/normal", color: "text-muted" }) : null,
                    ],
                },
                i,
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
                              checked: !0 === eS(e),
                              onChange: (e) => ey(i, e),
                              disabled: es,
                          }),
                          null != r
                              ? (0, n.jsx)(L.A, {
                                    text: r,
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    shortLinks: eT,
                                })
                              : null,
                      ],
                  },
                  i,
              )
            : "game" === e.type
              ? (0, n.jsx)(
                    W.A,
                    {
                        def: e,
                        heading: l,
                        hint: a,
                        value: eS(e),
                        pickingEmpty: !0 === ep[e.key],
                        disabled: es,
                        onChange: (t) => ey(e.key, t),
                        onPickingEmptyChange: (t) => ex(e.key, t),
                    },
                    e.key,
                )
              : "channel" === e.type || "role" === e.type || "user" === e.type
                ? (0, n.jsx)(
                      ee,
                      {
                          projectId: t,
                          isPreview: y,
                          guildId: ek,
                          def: e,
                          heading: l,
                          hint: a,
                          value: eS(e),
                          disabled: es,
                          onChange: (e) => ey(i, e),
                          fallback: eW(e, r),
                      },
                      i,
                  )
                : eW(e, r);
    }
    function eH(e) {
        return eu?.fieldKey === e ? eu.message : void 0;
    }
    function eW(e, t) {
        let l = e.key,
            r = eS(e),
            a = "text" === e.type ? 32768 : void 0,
            i = eH(l);
        if (eT) {
            let t = `${eg}-${l}`,
                s = M(e),
                u = null != e.hint && "" !== e.hint,
                { markId: c, helpId: f } = (0, I.x)(t),
                m = [s ? null : c, u ? f : null].filter((e) => null != e).join(" "),
                h = {
                    id: t,
                    name: e.key,
                    required: s,
                    "aria-describedby": "" === m ? void 0 : m,
                    helperText: eZ(e),
                    maxLength: a,
                    onChange: (e) => ey(l, e),
                    disabled: es,
                };
            return (0, n.jsxs)(
                "div",
                {
                    className: z.qs,
                    children: [
                        (0, n.jsx)(I.A, { fieldId: t, label: e.label, help: e.hint, optional: !s }),
                        !0 === e.multiline
                            ? (0, n.jsx)(o.f, {
                                  ...h,
                                  error: i,
                                  value: "string" == typeof r ? r : "",
                                  rows: 6,
                                  maxRows: 15,
                                  autosize: !0,
                                  showCharacterCount: !0,
                              })
                            : (0, n.jsx)(d.k, {
                                  ...h,
                                  autoComplete: "off",
                                  error: (ec ? eN(e) : void 0) ?? i,
                                  value: Array.isArray(r) ? r.join(", ") : null == r ? "" : String(r),
                                  fullWidth: !0,
                                  ...("number" === e.type
                                      ? { type: "number", min: e.min, max: e.max, step: e.step }
                                      : {}),
                              }),
                    ],
                },
                l,
            );
        }
        return !0 === e.multiline
            ? (0, n.jsx)(
                  o.f,
                  {
                      label: e.label,
                      helperText: t,
                      error: i,
                      maxLength: a,
                      showCharacterCount: !0,
                      required: M(e),
                      value: "string" == typeof r ? r : "",
                      onChange: (e) => ey(l, e),
                      disabled: es,
                      rows: 6,
                      maxRows: 15,
                      autosize: !0,
                  },
                  l,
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
                              error: i,
                              maxLength: a,
                              required: M(e),
                              value: Array.isArray(r) ? r.join(", ") : null == r ? "" : String(r),
                              onChange: (e) => ey(l, e),
                              disabled: es,
                              fullWidth: !0,
                              ...("number" === e.type ? { type: "number", min: e.min, max: e.max, step: e.step } : {}),
                          }),
                          null != t
                              ? (0, n.jsx)(L.A, { text: t, variant: "body-xs/normal", color: "text-muted" })
                              : null,
                      ],
                  },
                  l,
              );
    }
    function ez(e) {
        let t = e.def?.label ?? e.name,
            l = eH(e.name);
        if (eT)
            return (0, n.jsx)(
                P.A,
                {
                    fieldId: `${eg}-${e.name}`,
                    name: e.name,
                    label: t,
                    help: e.def?.hint,
                    hosts: e.def?.hosts,
                    stored: e.set,
                    replacing: !0 === J[e.name],
                    onReplace: () => Q((t) => ({ ...t, [e.name]: !0 })),
                    required: e.def?.required === !0,
                    value: A.secrets[e.name] ?? "",
                    error: l,
                    onChange: (t) => ej(e.name, t),
                    disabled: es,
                },
                e.name,
            );
        let r = eK(e.def);
        if (e.set && !0 !== J[e.name]) {
            let l = !0 === et[e.name],
                a = `${eg}-secret-${e.name}-label`;
            return (0, n.jsxs)(
                "div",
                {
                    className: z.T2,
                    role: "group",
                    "aria-labelledby": a,
                    children: [
                        (0, n.jsxs)("div", {
                            className: z.KC,
                            children: [
                                (0, n.jsx)(c.E, {
                                    id: a,
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    children: t,
                                }),
                                l
                                    ? null
                                    : (0, n.jsxs)("span", {
                                          className: z.KY,
                                          children: [
                                              (0, n.jsx)(f.CircleCheckIcon, {
                                                  size: "xs",
                                                  color: m.A.colors.ICON_FEEDBACK_POSITIVE,
                                                  "aria-hidden": !0,
                                              }),
                                              (0, n.jsx)(c.E, {
                                                  variant: "body-xs/semibold",
                                                  color: "text-feedback-positive",
                                                  tag: "span",
                                                  children: Z.intl.string(K.default["6KzZZY"]),
                                              }),
                                          ],
                                      }),
                            ],
                        }),
                        (0, n.jsxs)("div", {
                            className: z.TB,
                            children: [
                                (0, n.jsx)(d.k, {
                                    "aria-labelledby": a,
                                    type: "password",
                                    autoComplete: "off",
                                    readOnly: !0,
                                    disabled: l || es,
                                    value: l
                                        ? ""
                                        : "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                                    fullWidth: !0,
                                }),
                                l
                                    ? (0, n.jsx)(h.$, {
                                          id: `${eg}-secret-${e.name}-undo`,
                                          variant: "secondary",
                                          size: "md",
                                          text: Z.intl.string(Z.t.KyUKhT),
                                          "aria-label": Z.intl.formatToPlainString(K.default.bj3iqT, { label: t }),
                                          disabled: es,
                                          onClick: () => {
                                              (eo(null),
                                                  el((t) => {
                                                      let { [e.name]: l, ...n } = t;
                                                      return n;
                                                  }),
                                                  er({ name: e.name, action: "menu" }));
                                          },
                                      })
                                    : (0, n.jsx)(X, {
                                          buttonId: `${eg}-secret-${e.name}-menu`,
                                          navId: `conjure-secret-menu-${e.name}`,
                                          label: t,
                                          disabled: es,
                                          onChange: () => Q((t) => ({ ...t, [e.name]: !0 })),
                                          onRemove: () => {
                                              (eo(null),
                                                  el((t) => ({ ...t, [e.name]: !0 })),
                                                  er({ name: e.name, action: "undo" }),
                                                  g.O.announce(Z.intl.string(K.default.XEVR69), "polite"));
                                          },
                                      }),
                            ],
                        }),
                        l
                            ? (0, n.jsx)(c.E, {
                                  variant: "body-xs/normal",
                                  color: "text-feedback-critical",
                                  children: Z.intl.string(K.default.XEVR69),
                              })
                            : null,
                        null != r ? (0, n.jsx)(L.A, { text: r, variant: "body-xs/normal", color: "text-muted" }) : null,
                    ],
                },
                e.name,
            );
        }
        let a =
            Object.entries(et).some((t) => {
                let [l, n] = t;
                return n && l !== e.name;
            }) ||
            Object.entries(A.secrets).some((t) => {
                let [l, n] = t;
                return l !== e.name && "" !== n.trim();
            });
        return (0, n.jsxs)(
            "div",
            {
                className: z._6,
                children: [
                    (0, n.jsx)(d.k, {
                        label: t,
                        name: e.name,
                        type: "password",
                        revealable: !0,
                        autoComplete: "off",
                        autoFocus: !0 === J[e.name],
                        placeholder: e.set
                            ? "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                            : void 0,
                        required: M(e.def, e.set) && !a,
                        value: A.secrets[e.name] ?? "",
                        error: l,
                        onChange: (t) => ej(e.name, t),
                        disabled: es,
                        fullWidth: !0,
                    }),
                    null != r ? (0, n.jsx)(L.A, { text: r, variant: "body-xs/normal", color: "text-muted" }) : null,
                ],
            },
            e.name,
        );
    }
    function eB(e) {
        let t = eE.get(e);
        if (null != t) return ez(t);
        let l = eA.find((t) => t.key === e);
        return null == l ? null : eU(l);
    }
    let eY = eA.find((e) => e.key === em),
        eX = null == eY ? void 0 : eN(eY),
        eG = null != eY && null != eX ? (0, U.hI)(eY.label, eX) : null == eL ? null : (0, U.xM)(eL),
        eV = (0, n.jsxs)("div", {
            className: eT ? z.kP : z.Ek,
            children: [
                null != b && "" !== b
                    ? (0, n.jsx)(L.A, { text: b, variant: "body-sm/normal", color: "text-default", shortLinks: eT })
                    : null,
                null == C
                    ? (0, n.jsx)("div", { className: z.kZ, children: (0, n.jsx)(v.y, {}) })
                    : 0 === eA.length && 0 === eC.length
                      ? (0, n.jsx)(c.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: Z.intl.string(K.default.lJJayk),
                        })
                      : null,
                null == e$
                    ? null
                    : eT
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                e$.secretKeys.length > 0
                                    ? (0, n.jsx)(T.A, {
                                          title: Z.intl.string(K.default["xEfQj/"]),
                                          children: e$.secretKeys.map(eB),
                                      })
                                    : null,
                                e$.sectioned
                                    ? (0, n.jsxs)("section", {
                                          className: z.$w,
                                          "aria-labelledby": ev,
                                          children: [
                                              (0, n.jsxs)("div", {
                                                  className: z.uT,
                                                  children: [
                                                      (0, n.jsx)(p.D, {
                                                          variant: "heading-sm/semibold",
                                                          id: ev,
                                                          children: Z.intl.string(K.default["I+6HlE"]),
                                                      }),
                                                      (0, n.jsx)(c.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          children: Z.intl.string(K.default.ZyFI3A),
                                                      }),
                                                  ],
                                              }),
                                              e$.valueKeys.map(eB),
                                          ],
                                      })
                                    : e$.valueKeys.length > 0
                                      ? (0, n.jsx)("div", { className: z.$w, children: e$.valueKeys.map(eB) })
                                      : null,
                            ],
                        })
                      : eA.map(eU),
            ],
        }),
        eJ = (0, n.jsxs)("div", {
            className: z.Ek,
            children: [
                (0, n.jsx)(c.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    selectable: !0,
                    children: Z.intl.string(K.default.jgDBJZ),
                }),
                eC.map(ez),
            ],
        });
    return (0, n.jsx)(n.Fragment, {
        children: S({
            fields: eV,
            secretFields: eJ,
            loaded: null != C,
            valueCount: eA.length,
            secretCount: eC.length,
            canSave: eR,
            invalid: eq,
            saving: ea,
            isScoped: eT,
            progress: null == eL ? null : { filled: eL.filter((e) => e.filled).length, total: eL.length },
            status: eG,
            statusIsError: null != eX,
            saveError: eu?.message ?? null,
            submit: eF,
        }),
    });
}
function X(e) {
    let { buttonId: t, navId: l, label: a, disabled: i, onChange: s, onRemove: u } = e,
        o = r.useRef(null),
        d = Z.intl.formatToPlainString(K.default.aMAdSg, { label: a });
    return (0, n.jsx)(b.Y, {
        targetElementRef: o,
        position: "bottom",
        align: "right",
        animation: b.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, n.jsx)(x.W, {
                "data-menu-migrated": !0,
                navId: l,
                "aria-label": d,
                onClose: t,
                onSelect: t,
                children: (0, n.jsxs)(y.rX, {
                    children: [
                        (0, n.jsx)(y.Dr, { id: "change", label: Z.intl.string(K.default.RsvBGf), action: s }),
                        (0, n.jsx)(y.Dr, {
                            id: "remove",
                            color: "danger",
                            label: Z.intl.string(K.default.hEo6kV),
                            action: u,
                        }),
                    ],
                }),
            });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, n.jsx)("div", {
                ref: o,
                className: z.Qi,
                children: (0, n.jsx)(j.m, {
                    text: d,
                    children: (0, n.jsx)(w.K, {
                        id: t,
                        icon: k.MoreHorizontalIcon,
                        size: "md",
                        variant: "secondary",
                        "aria-label": d,
                        "aria-haspopup": "menu",
                        "aria-expanded": a,
                        disabled: i,
                        onClick: r,
                    }),
                }),
            });
        },
    });
}
function G(e) {
    let {
            def: t,
            heading: l,
            hint: r,
            value: a,
            disabled: i,
            onChange: s,
            options: u,
            placeholder: o,
            warning: d,
            onQueryChange: f,
            matchSorterOptions: m,
        } = e,
        h = (0, H.TN)(a),
        g = (0, H.Sj)(u, a, (e) => ({ id: e, value: e, label: e })),
        v = {
            label: t.label,
            hideLabel: null != l,
            options: !0 === t.multiple ? (0, H.U5)(g, h) : g,
            placeholder: o,
            onQueryChange: f,
            matchSorterOptions: m,
            disabled: i,
            fullWidth: !0,
            clearable: !0,
        };
    return (0, n.jsxs)("div", {
        className: null == l ? z._6 : z.qs,
        children: [
            l,
            !0 === t.multiple
                ? (0, n.jsx)(S.Z, {
                      ...v,
                      selectionMode: "multiple",
                      wrapTags: !0,
                      value: h,
                      onSelectionChange: (e) => s(e ?? []),
                  })
                : (0, n.jsx)(S.Z, { ...v, selectionMode: "single", value: h[0], onSelectionChange: (e) => s(e ?? "") }),
            null != d
                ? (0, n.jsx)(c.E, { variant: "body-xs/normal", color: "text-feedback-warning", children: d })
                : null,
            null != r ? (0, n.jsx)(L.A, { text: r, variant: "body-xs/normal", color: "text-muted" }) : null,
        ],
    });
}
function V(e) {
    let { projectId: t, isPreview: l, guildId: a, fallback: i, ...s } = e,
        u = (0, C.A)(a, s.def.channel_filter),
        o = r.useMemo(() => (0, H.TN)(s.value), [s.value]),
        d = (0, H.Q_)(t, a, l, o, s.def.channel_access);
    return null == u
        ? i
        : (0, n.jsx)(G, {
              ...s,
              options: u,
              placeholder: Z.intl.string("category" === s.def.channel_filter ? K.default.ZrW1En : K.default.iZIF9m),
              warning: d,
          });
}
function J(e) {
    let { guildId: t, ...l } = e;
    return (0, n.jsx)(G, { ...l, options: (0, E.A)(t) });
}
function Q(e) {
    let { guildId: t, ...l } = e,
        { options: r, onQueryChange: a, matchSorterOptions: i } = (0, A.A)(t, (0, H.TN)(l.value));
    return (0, n.jsx)(G, { ...l, options: r, onQueryChange: a, matchSorterOptions: i });
}
function ee(e) {
    let { projectId: t, isPreview: l, guildId: r, fallback: a, ...i } = e;
    if (null == r) return a;
    switch (i.def.type) {
        case "channel":
            return (0, n.jsx)(V, { ...i, projectId: t, isPreview: l, guildId: r, fallback: a });
        case "role":
            return (0, n.jsx)(J, { ...i, guildId: r });
        default:
            return (0, n.jsx)(Q, { ...i, guildId: r });
    }
}
