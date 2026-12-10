a.d(e, { A: () => F });
var r = a(582128),
    n = a(949757),
    l = a(858899),
    s = a(989145),
    i = a(596556),
    o = a(639519),
    c = a(233470),
    d = a(391712);
async function u(t) {
    let { start: e, ...a } = t,
        r = await (async function (t) {
            let { guildId: e, modelSettings: a, templateId: r } = t,
                n = await (0, c.gA)(null != e ? { guild_id: e } : {});
            return ((0, i.ensureConnection)(n, { templateId: r }), (0, i.r2)(n, a ?? d.A4), n);
        })(a);
    return (await e(r), r);
}
var m = a(381991),
    h = a(258576),
    f = a(792996);
class g extends Error {}
var v = a(347111),
    p = a(120234),
    x = a(16619);
let y = "conjure-home";
var b = a(89310),
    j = a(855986),
    w = a(89222),
    N = a(73153);
(a(323874), a(14289), a(35956));
var S = a(839214),
    A = a(666476),
    I = a(287111),
    C = a(466280);
let E = 1;
function P(t) {
    let e = (0, C.Ft)(t),
        a = { localId: E++, name: t.name, contentType: e };
    if ("too-large" === (0, C.R9)(t, e)) return { file: t, draft: { ...a, status: "error", errorText: (0, I.iW)(e) } };
    let r = A.XB.has(e) ? URL.createObjectURL(t) : void 0;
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
function H(t) {
    t.forEach(k);
}
N.h.subscribe("LOGOUT", function () {
    (R.getState().attachments.forEach(k), T([]));
});
let D = 0;
N.h.subscribe("LOGOUT", () => {
    D += 1;
});
class z extends Error {}
function F(t) {
    let e,
        a,
        d,
        N = (0, j.bG)([w.A], () => w.A.getDraft(y));
    (0, p.N$)(N);
    let [S, A] = r.useState(!1),
        [I, E] = r.useState(null),
        [P, k] = r.useState(null),
        F = r.useRef(null),
        L =
            ((e = R.useField("attachments")),
            (a = (0, C.sm)(O)),
            {
                attachments: (d = r.useMemo(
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
                hasErrors: d.some((t) => "error" === t.draft.status),
            }),
        { attachments: M, addFiles: G } = L,
        U = (0, x.z9)("ConjureHomePage"),
        X = null == t || U.some((e) => e.id === t),
        q = (function (t) {
            let { guildId: e, modelSettings: a } = t,
                [d, v] = r.useState(!1),
                p = r.useRef(!1);
            return {
                importing: d,
                importArchive: r.useCallback(
                    async (t) => {
                        if (p.current) return;
                        let r = (0, n.vt)(t);
                        if (null != r) return void (0, l.P0)({ text: r, variant: "critical" });
                        ((p.current = !0), v(!0));
                        try {
                            let r = await u({
                                guildId: e,
                                modelSettings: a,
                                start: async (e) => {
                                    try {
                                        let a = await (0, s.vX)(e, t);
                                        (0, i.dv)(e, f.intl.string(h.default["LUc7/5"]), [a]);
                                    } catch {
                                        try {
                                            await (0, c.xx)(e);
                                        } catch {}
                                        throw new g();
                                    }
                                },
                            });
                            (0, m.A)(r, "create");
                        } catch (t) {
                            (0, l.P0)({
                                text: t instanceof g ? f.intl.string(h.default["Q+l4Hv"]) : (0, o.mG)(t),
                                variant: "critical",
                            });
                        } finally {
                            ((p.current = !1), v(!1));
                        }
                    },
                    [e, a],
                ),
            };
        })({ guildId: t, modelSettings: P }),
        B = S || q.importing,
        K = "" !== N.trim() || M.length > 0,
        Z = B || !K || L.hasErrors,
        J = (0, n.yN)(q.importArchive),
        Q = r.useCallback((t) => G(Array.from(t)), [G]);
    (0, b.p)(F);
    let $ = r.useCallback((t) => {
            ((0, v.I)(y, t), E(null));
        }, []),
        V = r.useCallback(
            (t, e) => {
                $(t);
                let a = F.current;
                null != a && (a.focus(e), a.setSelectionRange(t.length, t.length));
            },
            [$],
        ),
        Y = r.useRef(!1),
        W = r.useCallback(async () => {
            let e = N.trim();
            if (("" !== e || 0 !== M.length) && !Y.current) {
                ((Y.current = !0), A(!0), E(null));
                try {
                    let a = await (async function (t, e) {
                        let a = (function () {
                            let { attachments: t } = R.getState();
                            return (T([]), t);
                        })();
                        (0, v.I)(y, "");
                        let r = D;
                        try {
                            let t = await e(a);
                            return (H(a), t);
                        } catch (e) {
                            throw (
                                D !== r
                                    ? H(a)
                                    : ("" === w.A.getDraft(y) && (0, v.I)(y, t),
                                      T([...a, ...R.getState().attachments])),
                                e
                            );
                        }
                    })(N, (a) =>
                        u({
                            guildId: t,
                            modelSettings: P,
                            start: async (t) => {
                                let r = [];
                                if (a.length > 0)
                                    try {
                                        r = await Promise.all(
                                            a.map((e) => {
                                                let { file: a } = e;
                                                return (async function (t, e) {
                                                    if ("fits" === (0, C.R9)(e, (0, C.Ft)(e))) return (0, s.vX)(t, e);
                                                    let a = await (0, C.th)(e);
                                                    if (null == a) throw Error("attachment over its size limit");
                                                    return (0, s.vX)(t, a);
                                                })(t, a);
                                            }),
                                        );
                                    } catch {
                                        try {
                                            await (0, c.xx)(t);
                                        } catch {}
                                        throw new z();
                                    }
                                (0, i.dv)(t, e, r);
                            },
                        }),
                    );
                    ((Y.current = !1), A(!1), (0, m.A)(a, "create"));
                } catch (t) {
                    (E(t instanceof z ? f.intl.string(h.default["903H7m"]) : (0, o.mG)(t)), (Y.current = !1), A(!1));
                }
            }
        }, [N, P, t, M]);
    return {
        canCreate: X,
        busy: B,
        promptBoxProps: {
            idea: N,
            inputRef: F,
            onIdeaChange: $,
            onSubmit: W,
            submitting: B,
            submitDisabled: Z,
            error: I,
            modelSettings: P,
            onModelSettingsChange: k,
            attachments: L,
            onImport: J.open,
        },
        importInput: J.input,
        addDroppedFiles: Q,
        copyPrompt: V,
    };
}
