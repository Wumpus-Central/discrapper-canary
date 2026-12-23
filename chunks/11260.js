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
function M(e, t, n) {
    let N,
        w,
        A,
        C = (0, y.bG)([j.A], () => j.A.getDraft(x));
    (0, c.N$)(C);
    let [E, I] = r.useState(!1),
        [k, M] = r.useState(null),
        [U, _] = r.useState(null),
        H = r.useRef(null),
        D =
            ((N = O.useField("attachments")),
            (w = (0, R.sm)(L)),
            {
                attachments: (A = r.useMemo(
                    () =>
                        (function (e) {
                            if (e.length <= 10) return e;
                            let t = (0, R.XV)();
                            return e.map((e, n) =>
                                n < 10 || "error" === e.draft.status
                                    ? e
                                    : { ...e, draft: { ...e.draft, status: "error", errorText: t } },
                            );
                        })(N),
                    [N],
                )),
                addFiles: L,
                pasteFiles: w,
                removeAttachment: F,
                hasErrors: A.some((e) => "error" === e.draft.status),
            }),
        { attachments: z, addFiles: q } = D,
        B = (0, p.z9)("ConjureHomePage"),
        X = null == e || B.some((t) => t.id === e),
        K = (function (e) {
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
        })({ guildId: e, modelSettings: U, onOpenProject: t }),
        J = E || K.importing,
        V = "" !== C.trim() || z.length > 0,
        W = J || !V || D.hasErrors,
        Q = (0, l.yN)(K.importArchive),
        Y = r.useCallback((e) => q(Array.from(e)), [q]);
    (0, b.p)(H);
    let $ = r.useCallback((e) => {
            ((0, o.I)(x, e), M(null));
        }, []),
        Z = r.useCallback(
            (e, t) => {
                $(e);
                let n = H.current;
                null != n && (n.focus(t), n.setSelectionRange(e.length, e.length));
            },
            [$],
        ),
        ee = r.useRef(!1),
        et = r.useCallback(async () => {
            let r = C.trim();
            if (("" !== r || 0 !== z.length) && !ee.current) {
                ((ee.current = !0), I(!0), M(null));
                try {
                    let l = await (async function (e, t) {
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
                    })(C, (t) =>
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
                            modelSettings: U,
                            prompt: n?.(r) ?? r,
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
                    ((ee.current = !1), I(!1), t?.(), (0, i.A)(l, "create"));
                } catch (e) {
                    (M(e instanceof v ? g.intl.string(f.default["903H7m"]) : (0, m.mG)(e)), (ee.current = !1), I(!1));
                }
            }
        }, [C, U, e, z, t, n]);
    return {
        canCreate: X,
        busy: J,
        promptBoxProps: {
            idea: C,
            inputRef: H,
            onIdeaChange: $,
            onSubmit: et,
            submitting: J,
            submitDisabled: W,
            error: k,
            modelSettings: U,
            onModelSettingsChange: _,
            attachments: D,
            onImport: Q.open,
        },
        importInput: Q.input,
        addDroppedFiles: Y,
        copyPrompt: Z,
    };
}
N.h.subscribe("LOGOUT", () => {
    P += 1;
});
