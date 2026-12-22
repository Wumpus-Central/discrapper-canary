n.d(t, { A: () => M });
var r = n(582128),
    l = n(949757),
    a = n(858899),
    i = n(381991),
    s = n(447590),
    o = n(347111),
    c = n(120234),
    u = n(596556),
    d = n(233470),
    m = n(639519),
    h = n(63248),
    f = n(215380),
    g = n(146587);
class v extends Error {}
var p = n(16619);
let x = "conjure-home";
var b = n(89310),
    y = n(855986),
    j = n(89222),
    N = n(73153);
(n(323874), n(14289), n(35956));
var w = n(839214),
    A = n(666476),
    C = n(287111),
    S = n(989145),
    R = n(466280);
let E = 1;
function I(e) {
    let t = (0, R.Ft)(e),
        n = { localId: E++, name: e.name, contentType: t };
    if ("too-large" === (0, R.R9)(e, t)) return { file: e, draft: { ...n, status: "error", errorText: (0, C.iW)(t) } };
    let r = A.XB.has(t) ? URL.createObjectURL(e) : void 0;
    return { file: e, draft: { ...n, status: "ready", previewUrl: r } };
}
function k(e) {
    null != e.draft.previewUrl && URL.revokeObjectURL(e.draft.previewUrl);
}
let O = (0, w.D)(() => ({ attachments: [] }));
function T(e) {
    O.setState({ attachments: e });
}
function L(e) {
    0 !== e.length && T([...O.getState().attachments, ...e.map(I)]);
}
function F(e) {
    let { attachments: t } = O.getState(),
        n = t.find((t) => t.draft.localId === e);
    null != n && (k(n), T(t.filter((e) => e !== n)));
}
function G(e) {
    e.forEach(k);
}
N.h.subscribe("LOGOUT", function () {
    (O.getState().attachments.forEach(k), T([]));
});
let P = 0;
function M(e, t) {
    let n,
        N,
        w,
        A = (0, y.bG)([j.A], () => j.A.getDraft(x));
    (0, c.N$)(A);
    let [C, E] = r.useState(!1),
        [I, k] = r.useState(null),
        [M, U] = r.useState(null),
        _ = r.useRef(null),
        H =
            ((n = O.useField("attachments")),
            (N = (0, R.sm)(L)),
            {
                attachments: (w = r.useMemo(
                    () =>
                        (function (e) {
                            if (e.length <= 10) return e;
                            let t = (0, R.XV)();
                            return e.map((e, n) =>
                                n < 10 || "error" === e.draft.status
                                    ? e
                                    : { ...e, draft: { ...e.draft, status: "error", errorText: t } },
                            );
                        })(n),
                    [n],
                )),
                addFiles: L,
                pasteFiles: N,
                removeAttachment: F,
                hasErrors: w.some((e) => "error" === e.draft.status),
            }),
        { attachments: D, addFiles: z } = H,
        q = (0, p.z9)("ConjureHomePage"),
        B = null == e || q.some((t) => t.id === e),
        X = (function (e) {
            let { guildId: t, modelSettings: n, onOpenProject: o } = e,
                [c, u] = r.useState(!1),
                d = r.useRef(!1);
            return {
                importing: c,
                importArchive: r.useCallback(
                    async (e) => {
                        if (d.current) return;
                        let r = (0, l.vt)(e);
                        if (null != r) return void (0, a.P0)({ text: r, variant: "critical" });
                        ((d.current = !0), u(!0));
                        try {
                            let r = await (0, s.A)({ guildId: t, modelSettings: n, archive: e, fileName: e.name });
                            (o?.(), (0, i.A)(r, "create"));
                        } catch (e) {
                            (0, a.P0)({ text: (0, s.y)(e), variant: "critical" });
                        } finally {
                            ((d.current = !1), u(!1));
                        }
                    },
                    [t, n, o],
                ),
            };
        })({ guildId: e, modelSettings: M, onOpenProject: t }),
        K = C || X.importing,
        J = "" !== A.trim() || D.length > 0,
        V = K || !J || H.hasErrors,
        W = (0, l.yN)(X.importArchive),
        Q = r.useCallback((e) => z(Array.from(e)), [z]);
    (0, b.p)(_);
    let Y = r.useCallback((e) => {
            ((0, o.I)(x, e), k(null));
        }, []),
        $ = r.useCallback(
            (e, t) => {
                Y(e);
                let n = _.current;
                null != n && (n.focus(t), n.setSelectionRange(e.length, e.length));
            },
            [Y],
        ),
        Z = r.useRef(!1),
        ee = r.useCallback(async () => {
            let n = A.trim();
            if (("" !== n || 0 !== D.length) && !Z.current) {
                ((Z.current = !0), E(!0), k(null));
                try {
                    let r = await (async function (e, t) {
                        let n = (function () {
                            let { attachments: e } = O.getState();
                            return (T([]), e);
                        })();
                        (0, o.I)(x, "");
                        let r = P;
                        try {
                            let e = await t(n);
                            return (G(n), e);
                        } catch (t) {
                            throw (
                                P !== r
                                    ? G(n)
                                    : ("" === j.A.getDraft(x) && (0, o.I)(x, e),
                                      T([...n, ...O.getState().attachments])),
                                t
                            );
                        }
                    })(A, (t) =>
                        (function (e) {
                            let { guildId: t, modelSettings: n, prompt: r, upload: l } = e;
                            return (0, h.A)({
                                guildId: t,
                                modelSettings: n,
                                start: async (e) => {
                                    let t = [];
                                    if (null != l)
                                        try {
                                            t = await l(e);
                                        } catch {
                                            try {
                                                await (0, d.xx)(e);
                                            } catch {}
                                            throw new v();
                                        }
                                    (0, u.dv)(e, r, t);
                                },
                            });
                        })({
                            guildId: e,
                            modelSettings: M,
                            prompt: n,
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
                    ((Z.current = !1), E(!1), t?.(), (0, i.A)(r, "create"));
                } catch (e) {
                    (k(e instanceof v ? g.intl.string(f.default["903H7m"]) : (0, m.mG)(e)), (Z.current = !1), E(!1));
                }
            }
        }, [A, M, e, D, t]);
    return {
        canCreate: B,
        busy: K,
        promptBoxProps: {
            idea: A,
            inputRef: _,
            onIdeaChange: Y,
            onSubmit: ee,
            submitting: K,
            submitDisabled: V,
            error: I,
            modelSettings: M,
            onModelSettingsChange: U,
            attachments: H,
            onImport: W.open,
        },
        importInput: W.input,
        addDroppedFiles: Q,
        copyPrompt: $,
    };
}
N.h.subscribe("LOGOUT", () => {
    P += 1;
});
