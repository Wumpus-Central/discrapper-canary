r.d(t, { A: () => U });
var n = r(582128),
    a = r(949757),
    l = r(858899),
    i = r(381991),
    s = r(447590),
    o = r(347111),
    c = r(120234),
    u = r(596556),
    d = r(233470),
    m = r(639519),
    h = r(63248),
    f = r(215380),
    g = r(146587);
class v extends Error {}
var p = r(16619);
let x = "conjure-home";
var b = r(89310),
    y = r(855986),
    j = r(89222),
    N = r(73153);
(r(323874), r(14289), r(35956));
var w = r(839214),
    A = r(666476),
    C = r(287111),
    S = r(989145),
    R = r(466280);
let E = 1;
function I(e) {
    let t = (0, R.Ft)(e),
        r = { localId: E++, name: e.name, contentType: t };
    if ("too-large" === (0, R.R9)(e, t)) return { file: e, draft: { ...r, status: "error", errorText: (0, C.iW)(t) } };
    let n = A.XB.has(t) ? URL.createObjectURL(e) : void 0;
    return { file: e, draft: { ...r, status: "ready", previewUrl: n } };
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
        r = t.find((t) => t.draft.localId === e);
    null != r && (k(r), T(t.filter((e) => e !== r)));
}
function G(e) {
    e.forEach(k);
}
N.h.subscribe("LOGOUT", function () {
    (O.getState().attachments.forEach(k), T([]));
});
let P = 0;
function U(e, t) {
    let r,
        N,
        w,
        A = (0, y.bG)([j.A], () => j.A.getDraft(x));
    (0, c.N$)(A);
    let [C, E] = n.useState(!1),
        [I, k] = n.useState(null),
        [U, _] = n.useState(null),
        M = n.useRef(null),
        H =
            ((r = O.useField("attachments")),
            (N = (0, R.sm)(L)),
            {
                attachments: (w = n.useMemo(
                    () =>
                        (function (e) {
                            if (e.length <= 10) return e;
                            let t = (0, R.XV)();
                            return e.map((e, r) =>
                                r < 10 || "error" === e.draft.status
                                    ? e
                                    : { ...e, draft: { ...e.draft, status: "error", errorText: t } },
                            );
                        })(r),
                    [r],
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
            let { guildId: t, modelSettings: r, onOpenProject: o } = e,
                [c, u] = n.useState(!1),
                d = n.useRef(!1);
            return {
                importing: c,
                importArchive: n.useCallback(
                    async (e) => {
                        if (d.current) return;
                        let n = (0, a.vt)(e);
                        if (null != n) return void (0, l.P0)({ text: n, variant: "critical" });
                        ((d.current = !0), u(!0));
                        try {
                            let n = await (0, s.A)({ guildId: t, modelSettings: r, archive: e, fileName: e.name });
                            (o?.(), (0, i.A)(n, "create"));
                        } catch (e) {
                            (0, l.P0)({ text: (0, s.y)(e), variant: "critical" });
                        } finally {
                            ((d.current = !1), u(!1));
                        }
                    },
                    [t, r, o],
                ),
            };
        })({ guildId: e, modelSettings: U, onOpenProject: t }),
        K = C || X.importing,
        J = "" !== A.trim() || D.length > 0,
        V = K || !J || H.hasErrors,
        W = (0, a.yN)(X.importArchive),
        Q = n.useCallback((e) => z(Array.from(e)), [z]);
    (0, b.p)(M);
    let Y = n.useCallback((e) => {
            ((0, o.I)(x, e), k(null));
        }, []),
        $ = n.useCallback(
            (e, t) => {
                Y(e);
                let r = M.current;
                null != r && (r.focus(t), r.setSelectionRange(e.length, e.length));
            },
            [Y],
        ),
        Z = n.useRef(!1),
        ee = n.useCallback(async () => {
            let r = A.trim();
            if (("" !== r || 0 !== D.length) && !Z.current) {
                ((Z.current = !0), E(!0), k(null));
                try {
                    let n = await (async function (e, t) {
                        let r = (function () {
                            let { attachments: e } = O.getState();
                            return (T([]), e);
                        })();
                        (0, o.I)(x, "");
                        let n = P;
                        try {
                            let e = await t(r);
                            return (G(r), e);
                        } catch (t) {
                            throw (
                                P !== n
                                    ? G(r)
                                    : ("" === j.A.getDraft(x) && (0, o.I)(x, e),
                                      T([...r, ...O.getState().attachments])),
                                t
                            );
                        }
                    })(A, (t) =>
                        (function (e) {
                            let { guildId: t, modelSettings: r, prompt: n, upload: a } = e;
                            return (0, h.A)({
                                guildId: t,
                                modelSettings: r,
                                start: async (e) => {
                                    let t = [];
                                    if (null != a)
                                        try {
                                            t = await a(e);
                                        } catch {
                                            try {
                                                await (0, d.xx)(e);
                                            } catch {}
                                            throw new v();
                                        }
                                    (0, u.dv)(e, n, t);
                                },
                            });
                        })({
                            guildId: e,
                            modelSettings: U,
                            prompt: r,
                            upload:
                                t.length > 0
                                    ? (e) =>
                                          Promise.all(
                                              t.map((t) => {
                                                  let { file: r } = t;
                                                  return (async function (e, t) {
                                                      if ("fits" === (0, R.R9)(t, (0, R.Ft)(t))) return (0, S.vX)(e, t);
                                                      let r = await (0, R.th)(t);
                                                      if (null == r) throw Error("attachment over its size limit");
                                                      return (0, S.vX)(e, r);
                                                  })(e, r);
                                              }),
                                          )
                                    : void 0,
                        }),
                    );
                    ((Z.current = !1), E(!1), t?.(), (0, i.A)(n, "create"));
                } catch (e) {
                    (k(e instanceof v ? g.intl.string(f.default["903H7m"]) : (0, m.mG)(e)), (Z.current = !1), E(!1));
                }
            }
        }, [A, U, e, D, t]);
    return {
        canCreate: B,
        busy: K,
        promptBoxProps: {
            idea: A,
            inputRef: M,
            onIdeaChange: Y,
            onSubmit: ee,
            submitting: K,
            submitDisabled: V,
            error: I,
            modelSettings: U,
            onModelSettingsChange: _,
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
