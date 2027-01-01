r.d(e, { A: () => X });
var n = r(582128),
    a = r(858899),
    l = r(949757),
    i = r(381991),
    s = r(639519),
    u = r(596556),
    o = r(233470),
    c = r(391712);
async function d(t) {
    let { start: e, ...r } = t,
        n = await (async function (t) {
            let { guildId: e, modelSettings: r } = t,
                n = await (0, o.gA)(null != e ? { guild_id: e } : {});
            return ((0, u.ensureConnection)(n), (0, u.r2)(n, r ?? c.A4), n);
        })(r);
    return (await e(n), n);
}
var h = r(716594);
class m extends Error {
    importError;
    constructor(t) {
        (super("import failed"), (this.importError = t));
    }
}
var f = r(347111),
    g = r(120234),
    p = r(869812),
    v = r(215380),
    x = r(146587);
class y extends Error {}
var b = r(560652),
    j = r(16619);
let A = "conjure-home";
var w = r(89310),
    E = r(855986),
    S = r(89222),
    C = r(73153);
(r(323874), r(14289), r(35956));
var P = r(839214),
    N = r(666476),
    k = r(287111),
    R = r(989145),
    O = r(466280);
let I = 1;
function L(t) {
    let e = (0, O.Ft)(t),
        r = { localId: I++, name: t.name, contentType: e };
    if ("too-large" === (0, O.R9)(t, e)) return { file: t, draft: { ...r, status: "error", errorText: (0, k.iW)(e) } };
    let n = N.XB.has(e) ? URL.createObjectURL(t) : void 0;
    return { file: t, draft: { ...r, status: "ready", previewUrl: n } };
}
function F(t) {
    null != t.draft.previewUrl && URL.revokeObjectURL(t.draft.previewUrl);
}
let T = (0, P.D)(() => ({ attachments: [] }));
function M(t) {
    T.setState({ attachments: t });
}
function G(t) {
    0 !== t.length && M([...T.getState().attachments, ...t.map(L)]);
}
function _(t) {
    let { attachments: e } = T.getState(),
        r = e.find((e) => e.draft.localId === t);
    null != r && (F(r), M(e.filter((t) => t !== r)));
}
function U(t) {
    t.forEach(F);
}
C.h.subscribe("LOGOUT", function () {
    (T.getState().attachments.forEach(F), M([]));
});
let H = 0;
function X(t, e, r, c) {
    let C,
        P,
        N,
        k = (0, E.bG)([S.A], () => S.A.getDraft(A));
    (0, g.N$)(k);
    let [I, L] = n.useState(!1),
        [F, X] = n.useState(null),
        [q, B] = n.useState(null),
        [D, z] = n.useState(null),
        K = n.useRef(null),
        Z = n.useRef(!0);
    n.useEffect(
        () => (
            (Z.current = !0),
            () => {
                Z.current = !1;
            }
        ),
        [],
    );
    let J =
            ((C = T.useField("attachments")),
            (P = (0, O.sm)(G)),
            {
                attachments: (N = n.useMemo(
                    () =>
                        (function (t) {
                            if (t.length <= 10) return t;
                            let e = (0, O.XV)();
                            return t.map((t, r) =>
                                r < 10 || "error" === t.draft.status
                                    ? t
                                    : { ...t, draft: { ...t.draft, status: "error", errorText: e } },
                            );
                        })(C),
                    [C],
                )),
                addFiles: G,
                pasteFiles: P,
                removeAttachment: _,
                hasErrors: N.some((t) => "error" === t.draft.status),
            }),
        { attachments: Y, addFiles: Q, removeAttachment: V } = J,
        W = (0, j.z9)("ConjureHomePage"),
        $ = null == t || (0, p.l)(W, t),
        tt = (function (t) {
            let { guildId: e, modelSettings: r, onOpenProject: u } = t,
                [c, f] = n.useState(!1),
                g = n.useRef(!1),
                p = n.useRef(!0);
            return (
                n.useEffect(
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
                    importArchive: n.useCallback(
                        async (t) => {
                            if (g.current) return !1;
                            let n = (0, l.vt)(t);
                            if (null != n) return ((0, a.P0)({ text: n, variant: "critical" }), !1);
                            ((g.current = !0), f(!0));
                            try {
                                let n = await (function (t) {
                                    let { guildId: e, modelSettings: r, archive: n, fileName: a } = t;
                                    return d({
                                        guildId: e,
                                        modelSettings: r,
                                        start: async (t) => {
                                            try {
                                                await (0, h.hs)(t, n, a);
                                            } catch (e) {
                                                try {
                                                    await (0, o.xx)(t);
                                                } catch {}
                                                throw new m(e);
                                            }
                                        },
                                    });
                                })({ guildId: e, modelSettings: r, archive: t, fileName: t.name });
                                return (p.current && (u?.(), (0, i.A)(n, "create")), !0);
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
                        [e, r, u],
                    ),
                }
            );
        })({ guildId: t, modelSettings: D, onOpenProject: e }),
        te = I || tt.importing,
        tr = I && null != F ? F : k,
        tn = "" !== k.trim() || Y.length > 0,
        ta = te || !tn || J.hasErrors,
        tl = (0, l.yN)(tt.importArchive),
        ti = n.useCallback((t) => Q(Array.from(t)), [Q]),
        ts = n.useCallback(
            async (t, e) => {
                try {
                    (await tt.importArchive(e)) && V(t);
                } catch {}
            },
            [tt, V],
        );
    (0, w.p)(K, c?.listenToFocusRequest ?? !0);
    let tu = n.useCallback((t) => {
            ((0, f.I)(A, t), B(null));
        }, []),
        to = n.useCallback(
            (t, e) => {
                tu(t);
                let r = K.current;
                null != r && (r.focus(e), r.setSelectionRange(t.length, t.length));
            },
            [tu],
        ),
        tc = n.useRef(!1);
    return {
        canCreate: $,
        busy: te,
        promptBoxProps: {
            idea: tr,
            inputRef: K,
            onIdeaChange: tu,
            onSubmit: n.useCallback(async () => {
                let n = k.trim();
                if (("" === n && 0 === Y.length) || tc.current) return;
                let l = r?.(n) ?? n,
                    c = Date.now();
                ((tc.current = !0), L(!0), X(k), B(null));
                try {
                    let r = await (async function (t, e) {
                        let r = (function () {
                            let { attachments: t } = T.getState();
                            return (M([]), t);
                        })();
                        (0, f.I)(A, "");
                        let n = H;
                        try {
                            let t = await e(r);
                            return (U(r), t);
                        } catch (e) {
                            throw (
                                H !== n
                                    ? U(r)
                                    : ("" === S.A.getDraft(A) && (0, f.I)(A, t),
                                      M([...r, ...T.getState().attachments])),
                                e
                            );
                        }
                    })(k, (e) =>
                        (function (t) {
                            let {
                                guildId: e,
                                modelSettings: r,
                                prompt: n,
                                upload: a,
                                startedAt: l,
                                optimisticNonce: i,
                            } = t;
                            return d({
                                guildId: e,
                                modelSettings: r,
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
                                        n,
                                        e,
                                        null != l || null != i ? { startedAt: l, optimisticNonce: i } : void 0,
                                    );
                                },
                            });
                        })({
                            guildId: t,
                            modelSettings: D,
                            prompt: l,
                            startedAt: c,
                            upload:
                                e.length > 0
                                    ? (t) =>
                                          Promise.all(
                                              e.map((e) => {
                                                  let { file: r } = e;
                                                  return (async function (t, e) {
                                                      if ("fits" === (0, O.R9)(e, (0, O.Ft)(e))) return (0, R.vX)(t, e);
                                                      let r = await (0, O.th)(e);
                                                      if (null == r) throw Error("attachment over its size limit");
                                                      return (0, R.vX)(t, r);
                                                  })(t, r);
                                              }),
                                          )
                                    : void 0,
                        }),
                    );
                    if (!Z.current) return;
                    ((0, b.ld)(r), (tc.current = !1), L(!1), X(null), e?.(), (0, i.A)(r, "create"));
                } catch (e) {
                    let t = e instanceof y ? x.intl.string(v.default["903H7m"]) : (0, s.mG)(e);
                    if (!Z.current) return void (0, a.P0)({ text: t, variant: "critical" });
                    (B(t), (tc.current = !1), L(!1), X(null));
                }
            }, [k, D, t, Y, e, r]),
            submitting: te,
            submitDisabled: ta,
            error: q,
            modelSettings: D,
            onModelSettingsChange: z,
            attachments: J,
            onImport: tl.open,
            onImportFile: ts,
        },
        importInput: tl.input,
        addDroppedFiles: ti,
        copyPrompt: to,
    };
}
C.h.subscribe("LOGOUT", () => {
    H += 1;
});
