n.d(e, { A: () => q });
var r = n(582128),
    a = n(858899),
    l = n(949757),
    i = n(381991),
    s = n(639519),
    u = n(596556),
    o = n(233470),
    c = n(391712);
async function d(t) {
    let { start: e, ...n } = t,
        r = await (async function (t) {
            let { guildId: e, modelSettings: n } = t,
                r = await (0, o.gA)(null != e ? { guild_id: e } : {});
            return ((0, u.ensureConnection)(r), (0, u.r2)(r, n ?? c.A4), r);
        })(n);
    return (await e(r), r);
}
var h = n(716594);
class m extends Error {
    importError;
    constructor(t) {
        (super("import failed"), (this.importError = t));
    }
}
var f = n(347111),
    g = n(120234),
    p = n(869812),
    v = n(215380),
    x = n(146587);
class y extends Error {}
var b = n(560652),
    j = n(16619);
let A = "conjure-home";
var w = n(89310),
    S = n(855986),
    E = n(89222),
    C = n(73153);
(n(323874), n(14289), n(35956));
var P = n(839214),
    N = n(666476),
    k = n(287111),
    R = n(989145),
    I = n(466280);
let O = 1;
function F(t) {
    let e = (0, I.Ft)(t),
        n = { localId: O++, name: t.name, contentType: e };
    if ("too-large" === (0, I.R9)(t, e)) return { file: t, draft: { ...n, status: "error", errorText: (0, k.iW)(e) } };
    let r = N.XB.has(e) ? URL.createObjectURL(t) : void 0;
    return { file: t, draft: { ...n, status: "ready", previewUrl: r } };
}
function L(t) {
    null != t.draft.previewUrl && URL.revokeObjectURL(t.draft.previewUrl);
}
let T = (0, P.D)(() => ({ attachments: [] }));
function M(t) {
    T.setState({ attachments: t });
}
function G(t) {
    0 !== t.length && M([...T.getState().attachments, ...t.map(F)]);
}
function _(t) {
    let { attachments: e } = T.getState(),
        n = e.find((e) => e.draft.localId === t);
    null != n && (L(n), M(e.filter((t) => t !== n)));
}
function U(t) {
    t.forEach(L);
}
C.h.subscribe("LOGOUT", function () {
    (T.getState().attachments.forEach(L), M([]));
});
let X = 0;
function q(t, e, n) {
    let c,
        C,
        P,
        N = n?.initialPrompt,
        k = (0, S.bG)([E.A], () => E.A.getDraft(A)),
        [O, F] = r.useState(null),
        L = "" === k && null != N && "" !== N && O !== N,
        q = L ? N : k;
    (0, g.N$)(q);
    let [D, H] = r.useState(!1),
        [z, B] = r.useState(null),
        [K, Z] = r.useState(null),
        [J, Q] = r.useState(null),
        W = r.useRef(null),
        Y = r.useRef(!0);
    (r.useEffect(
        () => (
            (Y.current = !0),
            () => {
                Y.current = !1;
            }
        ),
        [],
    ),
        r.useEffect(() => {
            if (!L || null == N) return;
            let t = requestAnimationFrame(() => {
                let t = W.current;
                null != t && t.value === N && t.setSelectionRange(N.length, N.length);
            });
            return () => cancelAnimationFrame(t);
        }, [L, N]));
    let V =
            ((c = T.useField("attachments")),
            (C = (0, I.sm)(G)),
            {
                attachments: (P = r.useMemo(
                    () =>
                        (function (t) {
                            if (t.length <= 10) return t;
                            let e = (0, I.XV)();
                            return t.map((t, n) =>
                                n < 10 || "error" === t.draft.status
                                    ? t
                                    : { ...t, draft: { ...t.draft, status: "error", errorText: e } },
                            );
                        })(c),
                    [c],
                )),
                addFiles: G,
                pasteFiles: C,
                removeAttachment: _,
                hasErrors: P.some((t) => "error" === t.draft.status),
            }),
        { attachments: $, addFiles: tt, removeAttachment: te } = V,
        tn = (0, j.z9)("ConjureHomePage"),
        tr = null == t || (0, p.l)(tn, t),
        ta = (function (t) {
            let { guildId: e, modelSettings: n, onOpenProject: u } = t,
                [c, f] = r.useState(!1),
                g = r.useRef(!1),
                p = r.useRef(!0);
            return (
                r.useEffect(
                    () => (
                        (p.current = !0),
                        () => {
                            p.current = !1;
                        }
                    ),
                    [],
                ),
                {
                    importing: c,
                    importArchive: r.useCallback(
                        async (t) => {
                            if (g.current) return !1;
                            let r = (0, l.vt)(t);
                            if (null != r) return ((0, a.P0)({ text: r, variant: "critical" }), !1);
                            ((g.current = !0), f(!0));
                            try {
                                let r = await (function (t) {
                                    let { guildId: e, modelSettings: n, archive: r, fileName: a } = t;
                                    return d({
                                        guildId: e,
                                        modelSettings: n,
                                        start: async (t) => {
                                            try {
                                                await (0, h.hs)(t, r, a);
                                            } catch (e) {
                                                try {
                                                    await (0, o.xx)(t);
                                                } catch {}
                                                throw new m(e);
                                            }
                                        },
                                    });
                                })({ guildId: e, modelSettings: n, archive: t, fileName: t.name });
                                return (p.current && (u?.(), (0, i.A)(r, "create")), !0);
                            } catch (t) {
                                return (
                                    (0, a.P0)({
                                        text: t instanceof m ? (0, h.TX)(t.importError) : (0, s.mG)(t),
                                        variant: "critical",
                                    }),
                                    !1
                                );
                            } finally {
                                ((g.current = !1), p.current && f(!1));
                            }
                        },
                        [e, n, u],
                    ),
                }
            );
        })({ guildId: t, modelSettings: J, onOpenProject: e }),
        tl = D || ta.importing,
        ti = D && null != z ? z : q,
        ts = q.trim(),
        tu = L || (null != N && ts === N.trim()),
        to = ("" !== ts && !tu) || $.length > 0,
        tc = tl || !to || V.hasErrors,
        td = (0, l.yN)(ta.importArchive),
        th = r.useCallback((t) => tt(Array.from(t)), [tt]),
        tm = r.useCallback(
            async (t, e) => {
                try {
                    (await ta.importArchive(e)) && te(t);
                } catch {}
            },
            [ta, te],
        );
    (0, w.p)(W, n?.listenToFocusRequest ?? !0);
    let tf = r.useCallback(
            (t) => {
                (F("" === t ? (N ?? null) : null), (0, f.I)(A, t), Z(null));
            },
            [N],
        ),
        tg = r.useCallback(
            (t, e) => {
                tf(t);
                let n = W.current;
                null != n && (n.focus(e), n.setSelectionRange(t.length, t.length));
            },
            [tf],
        ),
        tp = r.useRef(!1);
    return {
        canCreate: tr,
        busy: tl,
        promptBoxProps: {
            idea: ti,
            inputRef: W,
            onIdeaChange: tf,
            onSubmit: r.useCallback(async () => {
                let n = q.trim(),
                    r = L || (null != N && n === N.trim());
                if ((("" === n || r) && 0 === $.length) || tp.current) return;
                let l = r ? "" : n,
                    c = r ? "" : q,
                    h = Date.now();
                ((tp.current = !0), H(!0), F(N ?? null), B(c), Z(null));
                try {
                    let n = await (async function (t, e) {
                        let n = (function () {
                            let { attachments: t } = T.getState();
                            return (M([]), t);
                        })();
                        (0, f.I)(A, "");
                        let r = X;
                        try {
                            let t = await e(n);
                            return (U(n), t);
                        } catch (e) {
                            throw (
                                X !== r
                                    ? U(n)
                                    : ("" === E.A.getDraft(A) && (0, f.I)(A, t),
                                      M([...n, ...T.getState().attachments])),
                                e
                            );
                        }
                    })(c, (e) =>
                        (function (t) {
                            let {
                                guildId: e,
                                modelSettings: n,
                                prompt: r,
                                upload: a,
                                startedAt: l,
                                optimisticNonce: i,
                            } = t;
                            return d({
                                guildId: e,
                                modelSettings: n,
                                start: async (t) => {
                                    let e = [];
                                    if (null != a)
                                        try {
                                            e = await a(t);
                                        } catch {
                                            try {
                                                await (0, o.xx)(t);
                                            } catch {}
                                            throw new y();
                                        }
                                    (0, u.dv)(
                                        t,
                                        r,
                                        e,
                                        null != l || null != i ? { startedAt: l, optimisticNonce: i } : void 0,
                                    );
                                },
                            });
                        })({
                            guildId: t,
                            modelSettings: J,
                            prompt: l,
                            startedAt: h,
                            upload:
                                e.length > 0
                                    ? (t) =>
                                          Promise.all(
                                              e.map((e) => {
                                                  let { file: n } = e;
                                                  return (async function (t, e) {
                                                      if ("fits" === (0, I.R9)(e, (0, I.Ft)(e))) return (0, R.vX)(t, e);
                                                      let n = await (0, I.th)(e);
                                                      if (null == n) throw Error("attachment over its size limit");
                                                      return (0, R.vX)(t, n);
                                                  })(t, n);
                                              }),
                                          )
                                    : void 0,
                        }),
                    );
                    if (!Y.current) return;
                    ((0, b.ld)(n), (tp.current = !1), H(!1), B(null), e?.(), (0, i.A)(n, "create"));
                } catch (e) {
                    let t = e instanceof y ? x.intl.string(v.default["903H7m"]) : (0, s.mG)(e);
                    if (!Y.current) return void (0, a.P0)({ text: t, variant: "critical" });
                    (Z(t), (tp.current = !1), H(!1), B(null));
                }
            }, [q, L, N, J, t, $, e]),
            submitting: tl,
            submitDisabled: tc,
            error: K,
            modelSettings: J,
            onModelSettingsChange: Q,
            attachments: V,
            onImport: td.open,
            onImportFile: tm,
        },
        importInput: td.input,
        addDroppedFiles: th,
        copyPrompt: tg,
    };
}
C.h.subscribe("LOGOUT", () => {
    X += 1;
});
