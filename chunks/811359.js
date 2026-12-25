t.d(l, { A: () => Y });
var n = t(477900),
    r = t(582128),
    a = t(855986),
    i = t(858899),
    s = t(691885),
    u = t(150934),
    o = t(103557),
    d = t(95477),
    c = t(834730),
    f = t(628284),
    m = t(646514),
    g = t(43990),
    h = t(765178),
    v = t(289873),
    p = t(534514),
    b = t(954040),
    x = t(165862),
    y = t(477782),
    j = t(866665),
    k = t(408278),
    w = t(365199),
    S = t(890497),
    C = t(300344),
    A = t(614733),
    E = t(904363),
    T = t(347941),
    P = t(225446),
    L = t(536593),
    I = t(633636),
    N = t(383668),
    D = t(442331),
    $ = t(661095),
    _ = t(743082),
    O = t(512976);
function M(e) {
    let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return e?.required === !0 && ("secret" !== e.type || !l);
}
var q = t(934375),
    F = t(513425),
    K = t(596556),
    R = t(215380),
    Z = t(146587),
    H = t(44252),
    U = t(950902),
    W = t(657217),
    z = t(183265);
let B = { values: {}, secrets: {} };
function Y(e) {
    let {
            projectId: l,
            scopeKeys: t,
            note: b,
            notifyAgent: x = !1,
            isPreview: y = !1,
            onSaved: j,
            locked: k = !1,
            saveTimeoutMs: w,
            children: S,
        } = e,
        C = (0, a.bG)([D.A], () => D.A.getSettings(l)),
        [A, E] = r.useState(B),
        Y = JSON.stringify(C?.values ?? null),
        [G, V] = r.useState({ storedKey: Y, settings: C });
    if (G.storedKey !== Y) {
        V({ storedKey: Y, settings: C });
        let e = G.settings,
            l = null != e && null != C ? { ...e, schema: C.schema } : e,
            t = Object.entries(A.values).filter((e) => {
                let [t, n] = e;
                return !(0, $.L8)(l, t, n);
            });
        t.length !== Object.keys(A.values).length && E({ ...A, values: Object.fromEntries(t) });
    }
    let [J, Q] = r.useState({}),
        [el, et] = r.useState({}),
        [en, er] = r.useState(null),
        [ea, ei] = r.useState(!1),
        es = ea || k,
        [eu, eo] = r.useState(null),
        ed = r.useRef(0),
        [ec, ef] = r.useState(!1),
        [em, eg] = r.useState(null),
        eh = r.useId();
    r.useEffect(() => {
        null != en && (document.getElementById(`${eh}-secret-${en.name}-${en.action}`)?.focus(), er(null));
    }, [en, eh]);
    let ev = r.useId(),
        [ep, eb] = r.useState({}),
        ex = r.useCallback((e, l) => {
            eb((t) => (t[e] === l ? t : { ...t, [e]: l }));
        }, []),
        ey = r.useCallback(
            (e, l) => {
                (eo(null),
                    eg((l) => (l === e ? null : l)),
                    E((t) => {
                        if (!(0, $.OD)(C, e, l)) return { ...t, values: { ...t.values, [e]: l } };
                        let { [e]: n, ...r } = t.values;
                        return { ...t, values: r };
                    }));
            },
            [C],
        ),
        ej = r.useCallback((e, l) => {
            (eo(null), E((t) => ({ ...t, secrets: { ...t.secrets, [e]: l } })));
        }, []),
        ek = r.useMemo(() => C?.schema ?? [], [C]),
        ew = (0, U.Tj)(l, y);
    function eS(e) {
        return A.values[e.key] ?? C?.values[e.key];
    }
    let eC = r.useMemo(
            () =>
                (C?.secrets ?? []).map((e) => ({ ...e, def: ek.find((l) => l.key === e.name && "secret" === l.type) })),
            [ek, C],
        ),
        eA = ek.filter((e) => "secret" !== e.type),
        eE = r.useMemo(() => new Map(eC.map((e) => [e.name, e])), [eC]),
        eT = (0, O.CK)(t).filter((e) => eA.some((l) => l.key === e) || eE.has(e)),
        eP = eT.length > 0,
        eL = null == C ? null : (0, O.Nx)(eT, C),
        eI = r.useMemo(() => {
            let e = {};
            for (let [l, t] of Object.entries(A.secrets)) "" !== t.trim() && (e[l] = t.trim());
            for (let l of Object.keys(el)) el[l] && eE.get(l)?.set === !0 && (e[l] = null);
            return { ...(0, $.DG)(C, A.values), ...(0, $.mU)(ek, e) };
        }, [A, el, ek, eE, C]),
        eN = eP && null != C ? (0, H.ue)(eT, C, { values: A.values, secrets: A.secrets }) : null,
        eD = (0, H.eX)((eN ?? []).filter((e) => e.needed).map((e) => e.label));
    function e$(e) {
        let l = eP ? (0, H.q9)(e, A.values[e.key]) : null;
        if (null != l)
            return "min" === l.kind
                ? Z.intl.formatToPlainString(R.default.kDApFd, { min: l.min })
                : "max" === l.kind
                  ? Z.intl.formatToPlainString(R.default["5ft/Ii"], { max: l.max })
                  : Z.intl.string(R.default["0A2STI"]);
    }
    let e_ = (eL?.valueKeys ?? []).map((e) => eA.find((l) => l.key === e)).find((e) => null != e && null != e$(e)),
        eO = null == e_ ? null : e_.key,
        eM = null != eO,
        eq = ek.some((e) => "game" === e.type && !0 === ep[e.key]),
        eF = (null != eI.values || null != eI.secrets || eM) && !eq,
        eK = r.useCallback(async () => {
            if (eq) return !1;
            if (null != eO) return (ef(!0), eg(eO), document.getElementById(`${eh}-${eO}`)?.focus(), !1);
            if (!eF || ea) return !0;
            (ei(!0), eo(null));
            let e = ++ed.current,
                t = "" !== eD;
            function n(e) {
                (!(function (e, l) {
                    let { rebuildRequired: t, notifyAgent: n, incomplete: r = !1 } = l;
                    n || F.A.hasPendingSettingsRequest(e)
                        ? r || (0, K.dv)(e, Z.intl.string(R.default["08bsJL"]), void 0, { queueBehindTurn: !0 })
                        : t && (0, _.ss)(e);
                })(l, { rebuildRequired: e, notifyAgent: x, incomplete: t }),
                    t
                        ? (0, i.P0)({
                              text: Z.intl.formatToPlainString(R.default["xfz7+k"], { items: eD }),
                              variant: "success",
                          })
                        : j?.());
            }
            let r = (0, _.nU)(l, eI);
            try {
                let l = await (0, L.W)(r, w ?? null);
                if (!l.answered)
                    return (
                        (0, L.a)(r, (l) => {
                            let { rebuildRequired: t } = l;
                            ed.current === e &&
                                (n(t),
                                E((e) =>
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
                                    })(e, A),
                                ),
                                Q((e) =>
                                    Object.fromEntries(
                                        Object.entries(e).filter((e) => {
                                            let [l] = e;
                                            return !(l in A.secrets);
                                        }),
                                    ),
                                ),
                                et((e) =>
                                    Object.fromEntries(
                                        Object.entries(e).filter((e) => {
                                            let [l] = e;
                                            return !el[l];
                                        }),
                                    ),
                                ),
                                eo(null));
                        }),
                        eo({ message: Z.intl.string(R.default["A5TC+K"]), fieldKey: null }),
                        !1
                    );
                return (n(l.value.rebuildRequired), E(B), Q({}), et({}), er(null), ef(!1), !0);
            } catch (e) {
                return (eo((0, q.qr)(e, ek)), !1);
            } finally {
                ei(!1);
            }
        }, [eF, eO, A, eh, eq, x, j, l, el, w, ea, ek, eD, eI]);
    function eR(e) {
        let l = [
            e?.hint != null && "" !== e.hint ? e.hint : void 0,
            e?.requires_rebuild === !0 ? Z.intl.string(R.default["4kCM6H"]) : void 0,
            e?.type === "secret" && null != e.hosts && e.hosts.length > 0
                ? Z.intl.formatToPlainString(R.default.Ww9HFO, { hosts: e.hosts.join(", ") })
                : void 0,
        ].filter((e) => null != e);
        return 0 === l.length ? void 0 : l.join(" ");
    }
    function eZ(e) {
        return !0 === e.requires_rebuild ? Z.intl.string(R.default["4kCM6H"]) : void 0;
    }
    function eH(e) {
        let t = (function (e) {
                if (eP)
                    return (0, n.jsx)(I.A, {
                        fieldId: `${eh}-${e.key}`,
                        label: e.label,
                        help: e.hint,
                        labelsInput: !1,
                        optional: !M(e),
                    });
            })(e),
            r = eR(e),
            a = null == t ? r : eZ(e),
            i = e.key;
        if ("select" === e.type) {
            let l = eS(e),
                r = (e.options ?? []).map((e) => ({ id: e.value, label: e.label, value: e.value }));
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
                                  options: r,
                                  value: Array.isArray(l) ? l : [],
                                  onSelectionChange: (e) => ey(i, e),
                                  selectionMode: "multiple",
                                  wrapTags: !0,
                                  disabled: es,
                                  fullWidth: !0,
                              })
                            : (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != t,
                                  options: r,
                                  value: "string" == typeof l ? l : void 0,
                                  onSelectionChange: (e) => ey(i, e),
                                  selectionMode: "single",
                                  disabled: es,
                                  fullWidth: !0,
                              }),
                        null != a ? (0, n.jsx)(N.A, { text: a, variant: "body-xs/normal", color: "text-muted" }) : null,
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
                              ? (0, n.jsx)(N.A, {
                                    text: r,
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    shortLinks: eP,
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
                        heading: t,
                        hint: a,
                        value: eS(e),
                        pickingEmpty: !0 === ep[e.key],
                        disabled: es,
                        onChange: (l) => ey(e.key, l),
                        onPickingEmptyChange: (l) => ex(e.key, l),
                    },
                    e.key,
                )
              : "channel" === e.type || "role" === e.type || "user" === e.type
                ? (0, n.jsx)(
                      ee,
                      {
                          projectId: l,
                          isPreview: y,
                          guildId: ew,
                          def: e,
                          heading: t,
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
    function eU(e) {
        return eu?.fieldKey === e ? eu.message : void 0;
    }
    function eW(e, l) {
        let t = e.key,
            r = eS(e),
            a = "text" === e.type ? 32768 : void 0,
            i = eU(t);
        if (eP) {
            let l = `${eh}-${t}`,
                s = M(e),
                u = null != e.hint && "" !== e.hint,
                { markId: c, helpId: f } = (0, I.x)(l),
                m = [s ? null : c, u ? f : null].filter((e) => null != e).join(" "),
                g = {
                    id: l,
                    name: e.key,
                    required: s,
                    "aria-describedby": "" === m ? void 0 : m,
                    helperText: eZ(e),
                    maxLength: a,
                    onChange: (e) => ey(t, e),
                    disabled: es,
                };
            return (0, n.jsxs)(
                "div",
                {
                    className: z.qs,
                    children: [
                        (0, n.jsx)(I.A, { fieldId: l, label: e.label, help: e.hint, optional: !s }),
                        !0 === e.multiline
                            ? (0, n.jsx)(o.f, {
                                  ...g,
                                  error: i,
                                  value: "string" == typeof r ? r : "",
                                  rows: 6,
                                  maxRows: 15,
                                  autosize: !0,
                                  showCharacterCount: !0,
                              })
                            : (0, n.jsx)(d.k, {
                                  ...g,
                                  autoComplete: "off",
                                  error: (ec ? e$(e) : void 0) ?? i,
                                  value: Array.isArray(r) ? r.join(", ") : null == r ? "" : String(r),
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
                      error: i,
                      maxLength: a,
                      showCharacterCount: !0,
                      required: M(e),
                      value: "string" == typeof r ? r : "",
                      onChange: (e) => ey(t, e),
                      disabled: es,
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
                              error: i,
                              maxLength: a,
                              required: M(e),
                              value: Array.isArray(r) ? r.join(", ") : null == r ? "" : String(r),
                              onChange: (e) => ey(t, e),
                              disabled: es,
                              fullWidth: !0,
                              ...("number" === e.type ? { type: "number", min: e.min, max: e.max, step: e.step } : {}),
                          }),
                          null != l
                              ? (0, n.jsx)(N.A, { text: l, variant: "body-xs/normal", color: "text-muted" })
                              : null,
                      ],
                  },
                  t,
              );
    }
    function ez(e) {
        let l = e.def?.label ?? e.name,
            t = eU(e.name);
        if (eP)
            return (0, n.jsx)(
                T.A,
                {
                    fieldId: `${eh}-${e.name}`,
                    name: e.name,
                    label: l,
                    help: e.def?.hint,
                    hosts: e.def?.hosts,
                    stored: e.set,
                    replacing: !0 === J[e.name],
                    onReplace: () => Q((l) => ({ ...l, [e.name]: !0 })),
                    required: e.def?.required === !0,
                    value: A.secrets[e.name] ?? "",
                    error: t,
                    onChange: (l) => ej(e.name, l),
                    disabled: es,
                },
                e.name,
            );
        let r = eR(e.def);
        if (e.set && !0 !== J[e.name]) {
            let t = !0 === el[e.name],
                a = `${eh}-secret-${e.name}-label`;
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
                                    children: l,
                                }),
                                t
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
                                                  children: Z.intl.string(R.default["6KzZZY"]),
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
                                    disabled: t || es,
                                    value: t
                                        ? ""
                                        : "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                                    fullWidth: !0,
                                }),
                                t
                                    ? (0, n.jsx)(g.$, {
                                          id: `${eh}-secret-${e.name}-undo`,
                                          variant: "secondary",
                                          size: "md",
                                          text: Z.intl.string(Z.t.KyUKhT),
                                          "aria-label": Z.intl.formatToPlainString(R.default.bj3iqT, { label: l }),
                                          disabled: es,
                                          onClick: () => {
                                              (eo(null),
                                                  et((l) => {
                                                      let { [e.name]: t, ...n } = l;
                                                      return n;
                                                  }),
                                                  er({ name: e.name, action: "menu" }));
                                          },
                                      })
                                    : (0, n.jsx)(X, {
                                          buttonId: `${eh}-secret-${e.name}-menu`,
                                          navId: `conjure-secret-menu-${e.name}`,
                                          label: l,
                                          disabled: es,
                                          onChange: () => Q((l) => ({ ...l, [e.name]: !0 })),
                                          onRemove: () => {
                                              (eo(null),
                                                  et((l) => ({ ...l, [e.name]: !0 })),
                                                  er({ name: e.name, action: "undo" }),
                                                  h.O.announce(Z.intl.string(R.default.XEVR69), "polite"));
                                          },
                                      }),
                            ],
                        }),
                        t
                            ? (0, n.jsx)(c.E, {
                                  variant: "body-xs/normal",
                                  color: "text-feedback-critical",
                                  children: Z.intl.string(R.default.XEVR69),
                              })
                            : null,
                        null != r ? (0, n.jsx)(N.A, { text: r, variant: "body-xs/normal", color: "text-muted" }) : null,
                    ],
                },
                e.name,
            );
        }
        let a =
            Object.entries(el).some((l) => {
                let [t, n] = l;
                return n && t !== e.name;
            }) ||
            Object.entries(A.secrets).some((l) => {
                let [t, n] = l;
                return t !== e.name && "" !== n.trim();
            });
        return (0, n.jsxs)(
            "div",
            {
                className: z._6,
                children: [
                    (0, n.jsx)(d.k, {
                        label: l,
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
                        error: t,
                        onChange: (l) => ej(e.name, l),
                        disabled: es,
                        fullWidth: !0,
                    }),
                    null != r ? (0, n.jsx)(N.A, { text: r, variant: "body-xs/normal", color: "text-muted" }) : null,
                ],
            },
            e.name,
        );
    }
    function eB(e) {
        let l = eE.get(e);
        if (null != l) return ez(l);
        let t = eA.find((l) => l.key === e);
        return null == t ? null : eH(t);
    }
    let eY = eA.find((e) => e.key === em),
        eX = null == eY ? void 0 : e$(eY),
        eG = null != eY && null != eX ? (0, H.hI)(eY.label, eX) : null == eN ? null : (0, H.xM)(eN),
        eV = (0, n.jsxs)("div", {
            className: eP ? z.kP : z.Ek,
            children: [
                null != b && "" !== b
                    ? (0, n.jsx)(N.A, { text: b, variant: "body-sm/normal", color: "text-default", shortLinks: eP })
                    : null,
                null == C
                    ? (0, n.jsx)("div", { className: z.kZ, children: (0, n.jsx)(v.y, {}) })
                    : 0 === eA.length && 0 === eC.length
                      ? (0, n.jsx)(c.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: Z.intl.string(R.default.lJJayk),
                        })
                      : null,
                null == eL
                    ? null
                    : eP
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                eL.secretKeys.length > 0
                                    ? (0, n.jsx)(P.A, {
                                          title: Z.intl.string(R.default["xEfQj/"]),
                                          children: eL.secretKeys.map(eB),
                                      })
                                    : null,
                                eL.sectioned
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
                                                          children: Z.intl.string(R.default["I+6HlE"]),
                                                      }),
                                                      (0, n.jsx)(c.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          children: Z.intl.string(R.default.ZyFI3A),
                                                      }),
                                                  ],
                                              }),
                                              eL.valueKeys.map(eB),
                                          ],
                                      })
                                    : eL.valueKeys.length > 0
                                      ? (0, n.jsx)("div", { className: z.$w, children: eL.valueKeys.map(eB) })
                                      : null,
                            ],
                        })
                      : eA.map(eH),
            ],
        }),
        eJ = (0, n.jsxs)("div", {
            className: z.Ek,
            children: [
                (0, n.jsx)(c.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    selectable: !0,
                    children: Z.intl.string(R.default.jgDBJZ),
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
            canSave: eF,
            invalid: eq,
            saving: ea,
            isScoped: eP,
            progress: null == eN ? null : { filled: eN.filter((e) => e.filled).length, total: eN.length },
            status: eG,
            statusIsError: null != eX,
            saveError: eu?.message ?? null,
            submit: eK,
        }),
    });
}
function X(e) {
    let { buttonId: l, navId: t, label: a, disabled: i, onChange: s, onRemove: u } = e,
        o = r.useRef(null),
        d = Z.intl.formatToPlainString(R.default.aMAdSg, { label: a });
    return (0, n.jsx)(b.Y, {
        targetElementRef: o,
        position: "bottom",
        align: "right",
        animation: b.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, n.jsx)(x.W, {
                "data-menu-migrated": !0,
                navId: t,
                "aria-label": d,
                onClose: l,
                onSelect: l,
                children: (0, n.jsxs)(y.rX, {
                    children: [
                        (0, n.jsx)(y.Dr, { id: "change", label: Z.intl.string(R.default.RsvBGf), action: s }),
                        (0, n.jsx)(y.Dr, {
                            id: "remove",
                            color: "danger",
                            label: Z.intl.string(R.default.hEo6kV),
                            action: u,
                        }),
                    ],
                }),
            });
        },
        children: (e, t) => {
            let { onClick: r } = e,
                { isShown: a } = t;
            return (0, n.jsx)("div", {
                ref: o,
                className: z.Qi,
                children: (0, n.jsx)(j.m, {
                    text: d,
                    children: (0, n.jsx)(k.K, {
                        id: l,
                        icon: w.MoreHorizontalIcon,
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
            def: l,
            heading: t,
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
        g = (0, U.TN)(a),
        h = (0, U.Sj)(u, a, (e) => ({ id: e, value: e, label: e })),
        v = {
            label: l.label,
            hideLabel: null != t,
            options: !0 === l.multiple ? (0, U.U5)(h, g) : h,
            placeholder: o,
            onQueryChange: f,
            matchSorterOptions: m,
            disabled: i,
            fullWidth: !0,
            clearable: !0,
        };
    return (0, n.jsxs)("div", {
        className: null == t ? z._6 : z.qs,
        children: [
            t,
            !0 === l.multiple
                ? (0, n.jsx)(S.Z, {
                      ...v,
                      selectionMode: "multiple",
                      wrapTags: !0,
                      value: g,
                      onSelectionChange: (e) => s(e ?? []),
                  })
                : (0, n.jsx)(S.Z, { ...v, selectionMode: "single", value: g[0], onSelectionChange: (e) => s(e ?? "") }),
            null != d
                ? (0, n.jsx)(c.E, { variant: "body-xs/normal", color: "text-feedback-warning", children: d })
                : null,
            null != r ? (0, n.jsx)(N.A, { text: r, variant: "body-xs/normal", color: "text-muted" }) : null,
        ],
    });
}
function V(e) {
    let { projectId: l, isPreview: t, guildId: a, fallback: i, ...s } = e,
        u = (0, C.A)(a, s.def.channel_filter),
        o = r.useMemo(() => (0, U.TN)(s.value), [s.value]),
        d = (0, U.Q_)(l, a, t, o);
    return null == u
        ? i
        : (0, n.jsx)(G, {
              ...s,
              options: u,
              placeholder: Z.intl.string("category" === s.def.channel_filter ? R.default.ZrW1En : R.default.iZIF9m),
              warning: d,
          });
}
function J(e) {
    let { guildId: l, ...t } = e;
    return (0, n.jsx)(G, { ...t, options: (0, E.A)(l) });
}
function Q(e) {
    let { guildId: l, ...t } = e,
        { options: r, onQueryChange: a, matchSorterOptions: i } = (0, A.A)(l, (0, U.TN)(t.value));
    return (0, n.jsx)(G, { ...t, options: r, onQueryChange: a, matchSorterOptions: i });
}
function ee(e) {
    let { projectId: l, isPreview: t, guildId: r, fallback: a, ...i } = e;
    if (null == r) return a;
    switch (i.def.type) {
        case "channel":
            return (0, n.jsx)(V, { ...i, projectId: l, isPreview: t, guildId: r, fallback: a });
        case "role":
            return (0, n.jsx)(J, { ...i, guildId: r });
        default:
            return (0, n.jsx)(Q, { ...i, guildId: r });
    }
}
