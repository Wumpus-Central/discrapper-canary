n.d(t, { A: () => _ });
var r = n(582128),
    a = n(949757),
    l = n(858899),
    s = n(381991),
    i = n(447590),
    o = n(347111),
    c = n(120234),
    u = n(596556),
    d = n(233470),
    m = n(639519),
    h = n(63248),
    f = n(215380),
    g = n(146587);
class x extends Error {}
var v = n(560652),
    p = n(16619);
let b = "conjure-home";
var j = n(89310),
    y = n(855986),
    N = n(89222),
    w = n(73153);
(n(323874), n(14289), n(35956));
var A = n(839214),
    C = n(666476),
    E = n(287111),
    S = n(989145),
    R = n(466280);
let I = 1;
function k(e) {
    let t = (0, R.Ft)(e),
        n = { localId: I++, name: e.name, contentType: t };
    if ("too-large" === (0, R.R9)(e, t)) return { file: e, draft: { ...n, status: "error", errorText: (0, E.iW)(t) } };
    let r = C.XB.has(t) ? URL.createObjectURL(e) : void 0;
    return { file: e, draft: { ...n, status: "ready", previewUrl: r } };
}
function O(e) {
    null != e.draft.previewUrl && URL.revokeObjectURL(e.draft.previewUrl);
}
let L = (0, A.D)(() => ({ attachments: [] }));
function T(e) {
    L.setState({ attachments: e });
}
function F(e) {
    0 !== e.length && T([...L.getState().attachments, ...e.map(k)]);
}
function G(e) {
    let { attachments: t } = L.getState(),
        n = t.find((t) => t.draft.localId === e);
    null != n && (O(n), T(t.filter((e) => e !== n)));
}
function M(e) {
    e.forEach(O);
}
w.h.subscribe("LOGOUT", function () {
    (L.getState().attachments.forEach(O), T([]));
});
let P = 0;
function _(e, t, n) {
    let w,
        A,
        C,
        E = (0, y.bG)([N.A], () => N.A.getDraft(b));
    (0, c.N$)(E);
    let [I, k] = r.useState(!1),
        [O, _] = r.useState(null),
        [D, U] = r.useState(null),
        [H, z] = r.useState(null),
        q = r.useRef(null),
        B = r.useRef(!0);
    r.useEffect(
        () => (
            (B.current = !0),
            () => {
                B.current = !1;
            }
        ),
        [],
    );
    let X =
            ((w = L.useField("attachments")),
            (A = (0, R.sm)(F)),
            {
                attachments: (C = r.useMemo(
                    () =>
                        (function (e) {
                            if (e.length <= 10) return e;
                            let t = (0, R.XV)();
                            return e.map((e, n) =>
                                n < 10 || "error" === e.draft.status
                                    ? e
                                    : { ...e, draft: { ...e.draft, status: "error", errorText: t } },
                            );
                        })(w),
                    [w],
                )),
                addFiles: F,
                pasteFiles: A,
                removeAttachment: G,
                hasErrors: C.some((e) => "error" === e.draft.status),
            }),
        { attachments: K, addFiles: W } = X,
        J = (0, p.z9)("ConjureHomePage"),
        V = null == e || J.some((t) => t.id === e),
        Y = (function (e) {
            let { guildId: t, modelSettings: n, onOpenProject: o } = e,
                [c, u] = r.useState(!1),
                d = r.useRef(!1);
            return {
                importing: c,
                importArchive: r.useCallback(
                    async (e) => {
                        if (d.current) return;
                        let r = (0, a.vt)(e);
                        if (null != r) return void (0, l.P0)({ text: r, variant: "critical" });
                        ((d.current = !0), u(!0));
                        try {
                            let r = await (0, i.A)({ guildId: t, modelSettings: n, archive: e, fileName: e.name });
                            (o?.(), (0, s.A)(r, "create"));
                        } catch (e) {
                            (0, l.P0)({ text: (0, i.y)(e), variant: "critical" });
                        } finally {
                            ((d.current = !1), u(!1));
                        }
                    },
                    [t, n, o],
                ),
            };
        })({ guildId: e, modelSettings: H, onOpenProject: t }),
        Q = I || Y.importing,
        $ = I && null != O ? O : E,
        Z = "" !== E.trim() || K.length > 0,
        ee = Q || !Z || X.hasErrors,
        et = (0, a.yN)(Y.importArchive),
        en = r.useCallback((e) => W(Array.from(e)), [W]);
    (0, j.p)(q);
    let er = r.useCallback((e) => {
            ((0, o.I)(b, e), U(null));
        }, []),
        ea = r.useCallback(
            (e, t) => {
                er(e);
                let n = q.current;
                null != n && (n.focus(t), n.setSelectionRange(e.length, e.length));
            },
            [er],
        ),
        el = r.useRef(!1);
    return {
        canCreate: V,
        busy: Q,
        promptBoxProps: {
            idea: $,
            inputRef: q,
            onIdeaChange: er,
            onSubmit: r.useCallback(async () => {
                let r = E.trim();
                if (("" === r && 0 === K.length) || el.current) return;
                let a = n?.(r) ?? r,
                    l = Date.now();
                ((el.current = !0), k(!0), _(E), U(null));
                try {
                    let n = await (async function (e, t) {
                        let n = (function () {
                            let { attachments: e } = L.getState();
                            return (T([]), e);
                        })();
                        (0, o.I)(b, "");
                        let r = P;
                        try {
                            let e = await t(n);
                            return (M(n), e);
                        } catch (t) {
                            throw (
                                P !== r
                                    ? M(n)
                                    : ("" === N.A.getDraft(b) && (0, o.I)(b, e),
                                      T([...n, ...L.getState().attachments])),
                                t
                            );
                        }
                    })(E, (t) =>
                        (function (e) {
                            let {
                                guildId: t,
                                modelSettings: n,
                                prompt: r,
                                upload: a,
                                startedAt: l,
                                optimisticNonce: s,
                            } = e;
                            return (0, h.A)({
                                guildId: t,
                                modelSettings: n,
                                start: async (e) => {
                                    let t = [];
                                    if (null != a)
                                        try {
                                            t = await a(e);
                                        } catch {
                                            try {
                                                await (0, d.xx)(e);
                                            } catch {}
                                            throw new x();
                                        }
                                    (0, u.dv)(
                                        e,
                                        r,
                                        t,
                                        null != l || null != s ? { startedAt: l, optimisticNonce: s } : void 0,
                                    );
                                },
                            });
                        })({
                            guildId: e,
                            modelSettings: H,
                            prompt: a,
                            startedAt: l,
                            upload:
                                t.length > 0
                                    ? (e) =>
                                          Promise.all(
                                              t.map((t) => {
                                                  let { file: n } = t;
                                                  return (async function (e, t) {
                                                      if ("fits" === (0, R.R9)(t, (0, R.Ft)(t))) return (0, S.vX)(e, t);
                                                      let n = await (0, R.th)(t);
                                                      if (null == n) throw Error("attachment over its size limit");
                                                      return (0, S.vX)(e, n);
                                                  })(e, n);
                                              }),
                                          )
                                    : void 0,
                        }),
                    );
                    if (!B.current) return;
                    ((0, v.ld)(n), (el.current = !1), k(!1), _(null), t?.(), (0, s.A)(n, "create"));
                } catch (e) {
                    if (!B.current) return;
                    (U(e instanceof x ? g.intl.string(f.default["903H7m"]) : (0, m.mG)(e)),
                        (el.current = !1),
                        k(!1),
                        _(null));
                }
            }, [E, H, e, K, t, n]),
            submitting: Q,
            submitDisabled: ee,
            error: D,
            modelSettings: H,
            onModelSettingsChange: z,
            attachments: X,
            onImport: et.open,
        },
        importInput: et.input,
        addDroppedFiles: en,
        copyPrompt: ea,
    };
}
w.h.subscribe("LOGOUT", () => {
    P += 1;
});
