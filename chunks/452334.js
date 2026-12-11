r.d(e, { A: () => M });
var a = r(582128),
    n = r(949757),
    s = r(858899),
    l = r(639519),
    i = r(596556),
    o = r(233470),
    c = r(391712);
async function d(t) {
    let { start: e, ...r } = t,
        a = await (async function (t) {
            let { guildId: e, modelSettings: r, templateId: a } = t,
                n = await (0, o.gA)(null != e ? { guild_id: e } : {});
            return ((0, i.ensureConnection)(n, { templateId: a }), (0, i.r2)(n, r ?? c.A4), n);
        })(r);
    return (await e(a), a);
}
var u = r(381991),
    m = r(716594);
class h extends Error {
    importError;
    constructor(t) {
        (super("import failed"), (this.importError = t));
    }
}
var f = r(347111),
    g = r(120234),
    p = r(16619);
let v = "conjure-home";
var x = r(89310),
    y = r(855986),
    b = r(89222),
    j = r(73153);
(r(323874), r(14289), r(35956));
var w = r(839214),
    N = r(666476),
    S = r(287111),
    A = r(989145),
    I = r(466280);
let C = 1;
function E(t) {
    let e = (0, I.Ft)(t),
        r = { localId: C++, name: t.name, contentType: e };
    if ("too-large" === (0, I.R9)(t, e)) return { file: t, draft: { ...r, status: "error", errorText: (0, S.iW)(e) } };
    let a = N.XB.has(e) ? URL.createObjectURL(t) : void 0;
    return { file: t, draft: { ...r, status: "ready", previewUrl: a } };
}
function P(t) {
    null != t.draft.previewUrl && URL.revokeObjectURL(t.draft.previewUrl);
}
let k = (0, w.D)(() => ({ attachments: [] }));
function R(t) {
    k.setState({ attachments: t });
}
function T(t) {
    0 !== t.length && R([...k.getState().attachments, ...t.map(E)]);
}
function O(t) {
    let { attachments: e } = k.getState(),
        r = e.find((e) => e.draft.localId === t);
    null != r && (P(r), R(e.filter((t) => t !== r)));
}
function _(t) {
    t.forEach(P);
}
j.h.subscribe("LOGOUT", function () {
    (k.getState().attachments.forEach(P), R([]));
});
let D = 0;
j.h.subscribe("LOGOUT", () => {
    D += 1;
});
var H = r(258576),
    z = r(146587);
class F extends Error {}
function M(t) {
    let e,
        r,
        c,
        j = (0, y.bG)([b.A], () => b.A.getDraft(v));
    (0, g.N$)(j);
    let [w, N] = a.useState(!1),
        [S, C] = a.useState(null),
        [E, P] = a.useState(null),
        M = a.useRef(null),
        G =
            ((e = k.useField("attachments")),
            (r = (0, I.sm)(T)),
            {
                attachments: (c = a.useMemo(
                    () =>
                        (function (t) {
                            if (t.length <= 10) return t;
                            let e = (0, I.XV)();
                            return t.map((t, r) =>
                                r < 10 || "error" === t.draft.status
                                    ? t
                                    : { ...t, draft: { ...t.draft, status: "error", errorText: e } },
                            );
                        })(e),
                    [e],
                )),
                addFiles: T,
                pasteFiles: r,
                removeAttachment: O,
                hasErrors: c.some((t) => "error" === t.draft.status),
            }),
        { attachments: L, addFiles: U } = G,
        X = (0, p.z9)("ConjureHomePage"),
        q = null == t || X.some((e) => e.id === t),
        B = (function (t) {
            let { guildId: e, modelSettings: r } = t,
                [i, c] = a.useState(!1),
                f = a.useRef(!1);
            return {
                importing: i,
                importArchive: a.useCallback(
                    async (t) => {
                        if (f.current) return;
                        let a = (0, n.vt)(t);
                        if (null != a) return void (0, s.P0)({ text: a, variant: "critical" });
                        ((f.current = !0), c(!0));
                        try {
                            let a = await d({
                                guildId: e,
                                modelSettings: r,
                                start: async (e) => {
                                    try {
                                        await (0, m.hs)(e, t, t.name);
                                    } catch (t) {
                                        try {
                                            await (0, o.xx)(e);
                                        } catch {}
                                        throw new h(t);
                                    }
                                },
                            });
                            (0, u.A)(a, "create");
                        } catch (t) {
                            (0, s.P0)({
                                text: t instanceof h ? (0, m.TX)(t.importError) : (0, l.mG)(t),
                                variant: "critical",
                            });
                        } finally {
                            ((f.current = !1), c(!1));
                        }
                    },
                    [e, r],
                ),
            };
        })({ guildId: t, modelSettings: E }),
        K = w || B.importing,
        Z = "" !== j.trim() || L.length > 0,
        J = K || !Z || G.hasErrors,
        $ = (0, n.yN)(B.importArchive),
        Q = a.useCallback((t) => U(Array.from(t)), [U]);
    (0, x.p)(M);
    let V = a.useCallback((t) => {
            ((0, f.I)(v, t), C(null));
        }, []),
        Y = a.useCallback(
            (t, e) => {
                V(t);
                let r = M.current;
                null != r && (r.focus(e), r.setSelectionRange(t.length, t.length));
            },
            [V],
        ),
        W = a.useRef(!1),
        tt = a.useCallback(async () => {
            let e = j.trim();
            if (("" !== e || 0 !== L.length) && !W.current) {
                ((W.current = !0), N(!0), C(null));
                try {
                    let r = await (async function (t, e) {
                        let r = (function () {
                            let { attachments: t } = k.getState();
                            return (R([]), t);
                        })();
                        (0, f.I)(v, "");
                        let a = D;
                        try {
                            let t = await e(r);
                            return (_(r), t);
                        } catch (e) {
                            throw (
                                D !== a
                                    ? _(r)
                                    : ("" === b.A.getDraft(v) && (0, f.I)(v, t),
                                      R([...r, ...k.getState().attachments])),
                                e
                            );
                        }
                    })(j, (r) =>
                        d({
                            guildId: t,
                            modelSettings: E,
                            start: async (t) => {
                                let a = [];
                                if (r.length > 0)
                                    try {
                                        a = await Promise.all(
                                            r.map((e) => {
                                                let { file: r } = e;
                                                return (async function (t, e) {
                                                    if ("fits" === (0, I.R9)(e, (0, I.Ft)(e))) return (0, A.vX)(t, e);
                                                    let r = await (0, I.th)(e);
                                                    if (null == r) throw Error("attachment over its size limit");
                                                    return (0, A.vX)(t, r);
                                                })(t, r);
                                            }),
                                        );
                                    } catch {
                                        try {
                                            await (0, o.xx)(t);
                                        } catch {}
                                        throw new F();
                                    }
                                (0, i.dv)(t, e, a);
                            },
                        }),
                    );
                    ((W.current = !1), N(!1), (0, u.A)(r, "create"));
                } catch (t) {
                    (C(t instanceof F ? z.intl.string(H.default["903H7m"]) : (0, l.mG)(t)), (W.current = !1), N(!1));
                }
            }
        }, [j, E, t, L]);
    return {
        canCreate: q,
        busy: K,
        promptBoxProps: {
            idea: j,
            inputRef: M,
            onIdeaChange: V,
            onSubmit: tt,
            submitting: K,
            submitDisabled: J,
            error: S,
            modelSettings: E,
            onModelSettingsChange: P,
            attachments: G,
            onImport: $.open,
        },
        importInput: $.input,
        addDroppedFiles: Q,
        copyPrompt: Y,
    };
}
