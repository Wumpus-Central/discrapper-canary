r.d(e, { A: () => T });
var a = r(582128),
    n = r(949757),
    l = r(858899),
    s = r(989145),
    i = r(540665),
    o = r(639519),
    c = r(233470),
    u = r(391712);
async function d(t) {
    let { start: e, ...r } = t,
        a = await (async function (t) {
            let { guildId: e, modelSettings: r, templateId: a } = t,
                n = await (0, c.gA)(null != e ? { guild_id: e } : {});
            return ((0, i.ensureConnection)(n, { templateId: a }), (0, i.r2)(n, r ?? u.A4), n);
        })(r);
    return (await e(a), a);
}
var f = r(381991),
    h = r(258576),
    m = r(792996);
class g extends Error {}
var p = r(347111),
    v = r(120234),
    y = r(16619);
let b = "conjure-home";
var w = r(89310),
    x = r(855986),
    A = r(89222),
    S = r(73153);
(r(323874), r(14289), r(35956));
var j = r(839214),
    I = r(666476),
    k = r(287111),
    C = r(466280);
let E = 1;
function P(t) {
    let e = (0, C.Ft)(t),
        r = { localId: E++, name: t.name, contentType: e };
    if ("too-large" === (0, C.R9)(t, e)) return { file: t, draft: { ...r, status: "error", errorText: (0, k.iW)(e) } };
    let a = I.XB.has(e) ? URL.createObjectURL(t) : void 0;
    return { file: t, draft: { ...r, status: "ready", previewUrl: a } };
}
function R(t) {
    null != t.draft.previewUrl && URL.revokeObjectURL(t.draft.previewUrl);
}
let N = (0, j.D)(() => ({ attachments: [] }));
function H(t) {
    N.setState({ attachments: t });
}
function O(t) {
    0 !== t.length && H([...N.getState().attachments, ...t.map(P)]);
}
function F(t) {
    let { attachments: e } = N.getState(),
        r = e.find((e) => e.draft.localId === t);
    null != r && (R(r), H(e.filter((t) => t !== r)));
}
function L(t) {
    t.forEach(R);
}
S.h.subscribe("LOGOUT", function () {
    (N.getState().attachments.forEach(R), H([]));
});
let _ = 0;
S.h.subscribe("LOGOUT", () => {
    _ += 1;
});
class G extends Error {}
function T(t) {
    let e,
        r,
        u,
        S = (0, x.bG)([A.A], () => A.A.getDraft(b));
    (0, v.N$)(S);
    let [j, I] = a.useState(!1),
        [k, E] = a.useState(null),
        [P, R] = a.useState(null),
        T = a.useRef(null),
        U =
            ((e = N.useField("attachments")),
            (r = (0, C.sm)(O)),
            {
                attachments: (u = a.useMemo(
                    () =>
                        (function (t) {
                            if (t.length <= 10) return t;
                            let e = (0, C.XV)();
                            return t.map((t, r) =>
                                r < 10 || "error" === t.draft.status
                                    ? t
                                    : { ...t, draft: { ...t.draft, status: "error", errorText: e } },
                            );
                        })(e),
                    [e],
                )),
                addFiles: O,
                pasteFiles: r,
                removeAttachment: F,
                hasErrors: u.some((t) => "error" === t.draft.status),
            }),
        { attachments: z, addFiles: M } = U,
        X = (0, y.z9)("ConjureHomePage"),
        B = null == t || X.some((e) => e.id === t),
        K = (function (t) {
            let { guildId: e, modelSettings: r } = t,
                [u, p] = a.useState(!1),
                v = a.useRef(!1);
            return {
                importing: u,
                importArchive: a.useCallback(
                    async (t) => {
                        if (v.current) return;
                        let a = (0, n.vt)(t);
                        if (null != a) return void (0, l.P0)({ text: a, variant: "critical" });
                        ((v.current = !0), p(!0));
                        try {
                            let a = await d({
                                guildId: e,
                                modelSettings: r,
                                start: async (e) => {
                                    try {
                                        let r = await (0, s.vX)(e, t);
                                        (0, i.dv)(e, m.intl.string(h.default["LUc7/5"]), [r]);
                                    } catch {
                                        try {
                                            await (0, c.xx)(e);
                                        } catch {}
                                        throw new g();
                                    }
                                },
                            });
                            (0, f.A)(a, "create");
                        } catch (t) {
                            (0, l.P0)({
                                text: t instanceof g ? m.intl.string(h.default["Q+l4Hv"]) : (0, o.mG)(t),
                                variant: "critical",
                            });
                        } finally {
                            ((v.current = !1), p(!1));
                        }
                    },
                    [e, r],
                ),
            };
        })({ guildId: t, modelSettings: P }),
        q = j || K.importing,
        D = "" !== S.trim() || z.length > 0,
        Z = q || !D || U.hasErrors,
        J = (0, n.yN)(K.importArchive),
        Y = a.useCallback((t) => M(Array.from(t)), [M]);
    (0, w.p)(T);
    let $ = a.useCallback((t) => {
            ((0, p.I)(b, t), E(null));
        }, []),
        Q = a.useCallback(
            (t, e) => {
                $(t);
                let r = T.current;
                null != r && (r.focus(e), r.setSelectionRange(t.length, t.length));
            },
            [$],
        ),
        V = a.useRef(!1),
        W = a.useCallback(async () => {
            let e = S.trim();
            if (("" !== e || 0 !== z.length) && !V.current) {
                ((V.current = !0), I(!0), E(null));
                try {
                    let r = await (async function (t, e) {
                        let r = (function () {
                            let { attachments: t } = N.getState();
                            return (H([]), t);
                        })();
                        (0, p.I)(b, "");
                        let a = _;
                        try {
                            let t = await e(r);
                            return (L(r), t);
                        } catch (e) {
                            throw (
                                _ !== a
                                    ? L(r)
                                    : ("" === A.A.getDraft(b) && (0, p.I)(b, t),
                                      H([...r, ...N.getState().attachments])),
                                e
                            );
                        }
                    })(S, (r) =>
                        d({
                            guildId: t,
                            modelSettings: P,
                            start: async (t) => {
                                let a = [];
                                if (r.length > 0)
                                    try {
                                        a = await Promise.all(
                                            r.map((e) => {
                                                let { file: r } = e;
                                                return (async function (t, e) {
                                                    if ("fits" === (0, C.R9)(e, (0, C.Ft)(e))) return (0, s.vX)(t, e);
                                                    let r = await (0, C.th)(e);
                                                    if (null == r) throw Error("attachment over its size limit");
                                                    return (0, s.vX)(t, r);
                                                })(t, r);
                                            }),
                                        );
                                    } catch {
                                        try {
                                            await (0, c.xx)(t);
                                        } catch {}
                                        throw new G();
                                    }
                                (0, i.dv)(t, e, a);
                            },
                        }),
                    );
                    ((V.current = !1), I(!1), (0, f.A)(r, "create"));
                } catch (t) {
                    (E(t instanceof G ? m.intl.string(h.default["903H7m"]) : (0, o.mG)(t)), (V.current = !1), I(!1));
                }
            }
        }, [S, P, t, z]);
    return {
        canCreate: B,
        busy: q,
        promptBoxProps: {
            idea: S,
            inputRef: T,
            onIdeaChange: $,
            onSubmit: W,
            submitting: q,
            submitDisabled: Z,
            error: k,
            modelSettings: P,
            onModelSettingsChange: R,
            attachments: U,
            onImport: J.open,
        },
        importInput: J.input,
        addDroppedFiles: Y,
        copyPrompt: Q,
    };
}
