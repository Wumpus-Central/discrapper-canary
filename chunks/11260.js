a.d(e, { A: () => H });
var r = a(582128),
    n = a(949757),
    l = a(858899),
    s = a(381991),
    i = a(447590),
    o = a(347111),
    c = a(120234),
    d = a(596556),
    u = a(233470),
    m = a(639519),
    h = a(63248),
    f = a(258576),
    g = a(146587);
class p extends Error {}
var v = a(16619);
let x = "conjure-home";
var y = a(89310),
    b = a(855986),
    j = a(89222),
    N = a(73153);
(a(323874), a(14289), a(35956));
var S = a(839214),
    w = a(666476),
    A = a(287111),
    I = a(989145),
    C = a(466280);
let E = 1;
function P(t) {
    let e = (0, C.Ft)(t),
        a = { localId: E++, name: t.name, contentType: e };
    if ("too-large" === (0, C.R9)(t, e)) return { file: t, draft: { ...a, status: "error", errorText: (0, A.iW)(e) } };
    let r = w.XB.has(e) ? URL.createObjectURL(t) : void 0;
    return { file: t, draft: { ...a, status: "ready", previewUrl: r } };
}
function k(t) {
    null != t.draft.previewUrl && URL.revokeObjectURL(t.draft.previewUrl);
}
let R = (0, S.D)(() => ({ attachments: [] }));
function T(t) {
    R.setState({ attachments: t });
}
function O(t) {
    0 !== t.length && T([...R.getState().attachments, ...t.map(P)]);
}
function _(t) {
    let { attachments: e } = R.getState(),
        a = e.find((e) => e.draft.localId === t);
    null != a && (k(a), T(e.filter((t) => t !== a)));
}
function D(t) {
    t.forEach(k);
}
N.h.subscribe("LOGOUT", function () {
    (R.getState().attachments.forEach(k), T([]));
});
let F = 0;
function H(t) {
    let e,
        a,
        N,
        S = (0, b.bG)([j.A], () => j.A.getDraft(x));
    (0, c.N$)(S);
    let [w, A] = r.useState(!1),
        [E, P] = r.useState(null),
        [k, H] = r.useState(null),
        z = r.useRef(null),
        L =
            ((e = R.useField("attachments")),
            (a = (0, C.sm)(O)),
            {
                attachments: (N = r.useMemo(
                    () =>
                        (function (t) {
                            if (t.length <= 10) return t;
                            let e = (0, C.XV)();
                            return t.map((t, a) =>
                                a < 10 || "error" === t.draft.status
                                    ? t
                                    : { ...t, draft: { ...t.draft, status: "error", errorText: e } },
                            );
                        })(e),
                    [e],
                )),
                addFiles: O,
                pasteFiles: a,
                removeAttachment: _,
                hasErrors: N.some((t) => "error" === t.draft.status),
            }),
        { attachments: M, addFiles: G } = L,
        U = (0, v.z9)("ConjureHomePage"),
        X = null == t || U.some((e) => e.id === t),
        q = (function (t) {
            let { guildId: e, modelSettings: a } = t,
                [o, c] = r.useState(!1),
                d = r.useRef(!1);
            return {
                importing: o,
                importArchive: r.useCallback(
                    async (t) => {
                        if (d.current) return;
                        let r = (0, n.vt)(t);
                        if (null != r) return void (0, l.P0)({ text: r, variant: "critical" });
                        ((d.current = !0), c(!0));
                        try {
                            let r = await (0, i.A)({ guildId: e, modelSettings: a, archive: t, fileName: t.name });
                            (0, s.A)(r, "create");
                        } catch (t) {
                            (0, l.P0)({ text: (0, i.y)(t), variant: "critical" });
                        } finally {
                            ((d.current = !1), c(!1));
                        }
                    },
                    [e, a],
                ),
            };
        })({ guildId: t, modelSettings: k }),
        B = w || q.importing,
        K = "" !== S.trim() || M.length > 0,
        Z = B || !K || L.hasErrors,
        J = (0, n.yN)(q.importArchive),
        Q = r.useCallback((t) => G(Array.from(t)), [G]);
    (0, y.p)(z);
    let $ = r.useCallback((t) => {
            ((0, o.I)(x, t), P(null));
        }, []),
        V = r.useCallback(
            (t, e) => {
                $(t);
                let a = z.current;
                null != a && (a.focus(e), a.setSelectionRange(t.length, t.length));
            },
            [$],
        ),
        Y = r.useRef(!1),
        W = r.useCallback(async () => {
            let e = S.trim();
            if (("" !== e || 0 !== M.length) && !Y.current) {
                ((Y.current = !0), A(!0), P(null));
                try {
                    let a = await (async function (t, e) {
                        let a = (function () {
                            let { attachments: t } = R.getState();
                            return (T([]), t);
                        })();
                        (0, o.I)(x, "");
                        let r = F;
                        try {
                            let t = await e(a);
                            return (D(a), t);
                        } catch (e) {
                            throw (
                                F !== r
                                    ? D(a)
                                    : ("" === j.A.getDraft(x) && (0, o.I)(x, t),
                                      T([...a, ...R.getState().attachments])),
                                e
                            );
                        }
                    })(S, (a) =>
                        (function (t) {
                            let { guildId: e, modelSettings: a, prompt: r, upload: n } = t;
                            return (0, h.A)({
                                guildId: e,
                                modelSettings: a,
                                start: async (t) => {
                                    let e = [];
                                    if (null != n)
                                        try {
                                            e = await n(t);
                                        } catch {
                                            try {
                                                await (0, u.xx)(t);
                                            } catch {}
                                            throw new p();
                                        }
                                    (0, d.dv)(t, r, e);
                                },
                            });
                        })({
                            guildId: t,
                            modelSettings: k,
                            prompt: e,
                            upload:
                                a.length > 0
                                    ? (t) =>
                                          Promise.all(
                                              a.map((e) => {
                                                  let { file: a } = e;
                                                  return (async function (t, e) {
                                                      if ("fits" === (0, C.R9)(e, (0, C.Ft)(e))) return (0, I.vX)(t, e);
                                                      let a = await (0, C.th)(e);
                                                      if (null == a) throw Error("attachment over its size limit");
                                                      return (0, I.vX)(t, a);
                                                  })(t, a);
                                              }),
                                          )
                                    : void 0,
                        }),
                    );
                    ((Y.current = !1), A(!1), (0, s.A)(a, "create"));
                } catch (t) {
                    (P(t instanceof p ? g.intl.string(f.default["903H7m"]) : (0, m.mG)(t)), (Y.current = !1), A(!1));
                }
            }
        }, [S, k, t, M]);
    return {
        canCreate: X,
        busy: B,
        promptBoxProps: {
            idea: S,
            inputRef: z,
            onIdeaChange: $,
            onSubmit: W,
            submitting: B,
            submitDisabled: Z,
            error: E,
            modelSettings: k,
            onModelSettingsChange: H,
            attachments: L,
            onImport: J.open,
        },
        importInput: J.input,
        addDroppedFiles: Q,
        copyPrompt: V,
    };
}
N.h.subscribe("LOGOUT", () => {
    F += 1;
});
