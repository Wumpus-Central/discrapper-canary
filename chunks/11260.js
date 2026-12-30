n.d(t, { A: () => D });
var r = n(582128),
    a = n(858899),
    l = n(949757),
    s = n(381991),
    i = n(447590),
    u = n(347111),
    o = n(120234),
    c = n(596556),
    d = n(233470),
    h = n(639519),
    m = n(63248),
    f = n(215380),
    g = n(146587);
class p extends Error {}
var v = n(560652),
    x = n(16619);
let b = "conjure-home";
var j = n(89310),
    y = n(855986),
    A = n(89222),
    w = n(73153);
(n(323874), n(14289), n(35956));
var E = n(839214),
    N = n(666476),
    C = n(287111),
    S = n(989145),
    R = n(466280);
let L = 1;
function O(e) {
    let t = (0, R.Ft)(e),
        n = { localId: L++, name: e.name, contentType: t };
    if ("too-large" === (0, R.R9)(e, t)) return { file: e, draft: { ...n, status: "error", errorText: (0, C.iW)(t) } };
    let r = N.XB.has(t) ? URL.createObjectURL(e) : void 0;
    return { file: e, draft: { ...n, status: "ready", previewUrl: r } };
}
function F(e) {
    null != e.draft.previewUrl && URL.revokeObjectURL(e.draft.previewUrl);
}
let k = (0, E.D)(() => ({ attachments: [] }));
function I(e) {
    k.setState({ attachments: e });
}
function T(e) {
    0 !== e.length && I([...k.getState().attachments, ...e.map(O)]);
}
function G(e) {
    let { attachments: t } = k.getState(),
        n = t.find((t) => t.draft.localId === e);
    null != n && (F(n), I(t.filter((e) => e !== n)));
}
function M(e) {
    e.forEach(F);
}
w.h.subscribe("LOGOUT", function () {
    (k.getState().attachments.forEach(F), I([]));
});
let U = 0;
function D(e, t, n, w) {
    let E,
        N,
        C,
        L = (0, y.bG)([A.A], () => A.A.getDraft(b));
    (0, o.N$)(L);
    let [O, F] = r.useState(!1),
        [D, P] = r.useState(null),
        [_, H] = r.useState(null),
        [q, z] = r.useState(null),
        X = r.useRef(null),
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
    let K =
            ((E = k.useField("attachments")),
            (N = (0, R.sm)(T)),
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
                        })(E),
                    [E],
                )),
                addFiles: T,
                pasteFiles: N,
                removeAttachment: G,
                hasErrors: C.some((e) => "error" === e.draft.status),
            }),
        { attachments: W, addFiles: J } = K,
        $ = (0, x.z9)("ConjureHomePage"),
        V = null == e || $.some((t) => t.id === e),
        Y = (function (e) {
            let { guildId: t, modelSettings: n, onOpenProject: u } = e,
                [o, c] = r.useState(!1),
                d = r.useRef(!1);
            return {
                importing: o,
                importArchive: r.useCallback(
                    async (e) => {
                        if (d.current) return;
                        let r = (0, l.vt)(e);
                        if (null != r) return void (0, a.P0)({ text: r, variant: "critical" });
                        ((d.current = !0), c(!0));
                        try {
                            let r = await (0, i.A)({ guildId: t, modelSettings: n, archive: e, fileName: e.name });
                            (u?.(), (0, s.A)(r, "create"));
                        } catch (e) {
                            (0, a.P0)({ text: (0, i.y)(e), variant: "critical" });
                        } finally {
                            ((d.current = !1), c(!1));
                        }
                    },
                    [t, n, u],
                ),
            };
        })({ guildId: e, modelSettings: q, onOpenProject: t }),
        Z = O || Y.importing,
        Q = O && null != D ? D : L,
        ee = "" !== L.trim() || W.length > 0,
        et = Z || !ee || K.hasErrors,
        en = (0, l.yN)(Y.importArchive),
        er = r.useCallback((e) => J(Array.from(e)), [J]);
    (0, j.p)(X, w?.listenToFocusRequest ?? !0);
    let ea = r.useCallback((e) => {
            ((0, u.I)(b, e), H(null));
        }, []),
        el = r.useCallback(
            (e, t) => {
                ea(e);
                let n = X.current;
                null != n && (n.focus(t), n.setSelectionRange(e.length, e.length));
            },
            [ea],
        ),
        es = r.useRef(!1);
    return {
        canCreate: V,
        busy: Z,
        promptBoxProps: {
            idea: Q,
            inputRef: X,
            onIdeaChange: ea,
            onSubmit: r.useCallback(async () => {
                let r = L.trim();
                if (("" === r && 0 === W.length) || es.current) return;
                let l = n?.(r) ?? r,
                    i = Date.now();
                ((es.current = !0), F(!0), P(L), H(null));
                try {
                    let n = await (async function (e, t) {
                        let n = (function () {
                            let { attachments: e } = k.getState();
                            return (I([]), e);
                        })();
                        (0, u.I)(b, "");
                        let r = U;
                        try {
                            let e = await t(n);
                            return (M(n), e);
                        } catch (t) {
                            throw (
                                U !== r
                                    ? M(n)
                                    : ("" === A.A.getDraft(b) && (0, u.I)(b, e),
                                      I([...n, ...k.getState().attachments])),
                                t
                            );
                        }
                    })(L, (t) =>
                        (function (e) {
                            let {
                                guildId: t,
                                modelSettings: n,
                                prompt: r,
                                upload: a,
                                startedAt: l,
                                optimisticNonce: s,
                            } = e;
                            return (0, m.A)({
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
                                            throw new p();
                                        }
                                    (0, c.dv)(
                                        e,
                                        r,
                                        t,
                                        null != l || null != s ? { startedAt: l, optimisticNonce: s } : void 0,
                                    );
                                },
                            });
                        })({
                            guildId: e,
                            modelSettings: q,
                            prompt: l,
                            startedAt: i,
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
                    ((0, v.ld)(n), (es.current = !1), F(!1), P(null), t?.(), (0, s.A)(n, "create"));
                } catch (t) {
                    let e = t instanceof p ? g.intl.string(f.default["903H7m"]) : (0, h.mG)(t);
                    if (!B.current) return void (0, a.P0)({ text: e, variant: "critical" });
                    (H(e), (es.current = !1), F(!1), P(null));
                }
            }, [L, q, e, W, t, n]),
            submitting: Z,
            submitDisabled: et,
            error: _,
            modelSettings: q,
            onModelSettingsChange: z,
            attachments: K,
            onImport: en.open,
        },
        importInput: en.input,
        addDroppedFiles: er,
        copyPrompt: el,
    };
}
w.h.subscribe("LOGOUT", () => {
    U += 1;
});
