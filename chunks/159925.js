r.d(e, { A: () => U });
var a = r(582128),
    n = r(858899),
    l = r(949757),
    i = r(381991),
    s = r(447590),
    o = r(347111),
    u = r(120234),
    c = r(869812),
    d = r(596556),
    h = r(233470),
    m = r(639519),
    f = r(63248),
    g = r(215380),
    p = r(146587);
class v extends Error {}
var y = r(560652),
    x = r(16619);
let b = "conjure-home";
var j = r(89310),
    A = r(855986),
    S = r(89222),
    w = r(73153);
(r(323874), r(14289), r(35956));
var E = r(839214),
    P = r(666476),
    N = r(287111),
    C = r(989145),
    R = r(466280);
let k = 1;
function L(t) {
    let e = (0, R.Ft)(t),
        r = { localId: k++, name: t.name, contentType: e };
    if ("too-large" === (0, R.R9)(t, e)) return { file: t, draft: { ...r, status: "error", errorText: (0, N.iW)(e) } };
    let a = P.XB.has(e) ? URL.createObjectURL(t) : void 0;
    return { file: t, draft: { ...r, status: "ready", previewUrl: a } };
}
function O(t) {
    null != t.draft.previewUrl && URL.revokeObjectURL(t.draft.previewUrl);
}
let I = (0, E.D)(() => ({ attachments: [] }));
function F(t) {
    I.setState({ attachments: t });
}
function T(t) {
    0 !== t.length && F([...I.getState().attachments, ...t.map(L)]);
}
function G(t) {
    let { attachments: e } = I.getState(),
        r = e.find((e) => e.draft.localId === t);
    null != r && (O(r), F(e.filter((t) => t !== r)));
}
function M(t) {
    t.forEach(O);
}
w.h.subscribe("LOGOUT", function () {
    (I.getState().attachments.forEach(O), F([]));
});
let _ = 0;
function U(t, e, r, w) {
    let E,
        P,
        N,
        k = (0, A.bG)([S.A], () => S.A.getDraft(b));
    (0, u.N$)(k);
    let [L, O] = a.useState(!1),
        [U, H] = a.useState(null),
        [q, B] = a.useState(null),
        [D, X] = a.useState(null),
        z = a.useRef(null),
        K = a.useRef(!0);
    a.useEffect(
        () => (
            (K.current = !0),
            () => {
                K.current = !1;
            }
        ),
        [],
    );
    let Z =
            ((E = I.useField("attachments")),
            (P = (0, R.sm)(T)),
            {
                attachments: (N = a.useMemo(
                    () =>
                        (function (t) {
                            if (t.length <= 10) return t;
                            let e = (0, R.XV)();
                            return t.map((t, r) =>
                                r < 10 || "error" === t.draft.status
                                    ? t
                                    : { ...t, draft: { ...t.draft, status: "error", errorText: e } },
                            );
                        })(E),
                    [E],
                )),
                addFiles: T,
                pasteFiles: P,
                removeAttachment: G,
                hasErrors: N.some((t) => "error" === t.draft.status),
            }),
        { attachments: J, addFiles: Y } = Z,
        Q = (0, x.z9)("ConjureHomePage"),
        V = null == t || (0, c.l)(Q, t),
        W = (function (t) {
            let { guildId: e, modelSettings: r, onOpenProject: o } = t,
                [u, c] = a.useState(!1),
                d = a.useRef(!1);
            return {
                importing: u,
                importArchive: a.useCallback(
                    async (t) => {
                        if (d.current) return;
                        let a = (0, l.vt)(t);
                        if (null != a) return void (0, n.P0)({ text: a, variant: "critical" });
                        ((d.current = !0), c(!0));
                        try {
                            let a = await (0, s.A)({ guildId: e, modelSettings: r, archive: t, fileName: t.name });
                            (o?.(), (0, i.A)(a, "create"));
                        } catch (t) {
                            (0, n.P0)({ text: (0, s.y)(t), variant: "critical" });
                        } finally {
                            ((d.current = !1), c(!1));
                        }
                    },
                    [e, r, o],
                ),
            };
        })({ guildId: t, modelSettings: D, onOpenProject: e }),
        $ = L || W.importing,
        tt = L && null != U ? U : k,
        te = "" !== k.trim() || J.length > 0,
        tr = $ || !te || Z.hasErrors,
        ta = (0, l.yN)(W.importArchive),
        tn = a.useCallback((t) => Y(Array.from(t)), [Y]);
    (0, j.p)(z, w?.listenToFocusRequest ?? !0);
    let tl = a.useCallback((t) => {
            ((0, o.I)(b, t), B(null));
        }, []),
        ti = a.useCallback(
            (t, e) => {
                tl(t);
                let r = z.current;
                null != r && (r.focus(e), r.setSelectionRange(t.length, t.length));
            },
            [tl],
        ),
        ts = a.useRef(!1);
    return {
        canCreate: V,
        busy: $,
        promptBoxProps: {
            idea: tt,
            inputRef: z,
            onIdeaChange: tl,
            onSubmit: a.useCallback(async () => {
                let a = k.trim();
                if (("" === a && 0 === J.length) || ts.current) return;
                let l = r?.(a) ?? a,
                    s = Date.now();
                ((ts.current = !0), O(!0), H(k), B(null));
                try {
                    let r = await (async function (t, e) {
                        let r = (function () {
                            let { attachments: t } = I.getState();
                            return (F([]), t);
                        })();
                        (0, o.I)(b, "");
                        let a = _;
                        try {
                            let t = await e(r);
                            return (M(r), t);
                        } catch (e) {
                            throw (
                                _ !== a
                                    ? M(r)
                                    : ("" === S.A.getDraft(b) && (0, o.I)(b, t),
                                      F([...r, ...I.getState().attachments])),
                                e
                            );
                        }
                    })(k, (e) =>
                        (function (t) {
                            let {
                                guildId: e,
                                modelSettings: r,
                                prompt: a,
                                upload: n,
                                startedAt: l,
                                optimisticNonce: i,
                            } = t;
                            return (0, f.A)({
                                guildId: e,
                                modelSettings: r,
                                start: async (t) => {
                                    let e = [];
                                    if (null != n)
                                        try {
                                            e = await n(t);
                                        } catch {
                                            try {
                                                await (0, h.xx)(t);
                                            } catch {}
                                            throw new v();
                                        }
                                    (0, d.dv)(
                                        t,
                                        a,
                                        e,
                                        null != l || null != i ? { startedAt: l, optimisticNonce: i } : void 0,
                                    );
                                },
                            });
                        })({
                            guildId: t,
                            modelSettings: D,
                            prompt: l,
                            startedAt: s,
                            upload:
                                e.length > 0
                                    ? (t) =>
                                          Promise.all(
                                              e.map((e) => {
                                                  let { file: r } = e;
                                                  return (async function (t, e) {
                                                      if ("fits" === (0, R.R9)(e, (0, R.Ft)(e))) return (0, C.vX)(t, e);
                                                      let r = await (0, R.th)(e);
                                                      if (null == r) throw Error("attachment over its size limit");
                                                      return (0, C.vX)(t, r);
                                                  })(t, r);
                                              }),
                                          )
                                    : void 0,
                        }),
                    );
                    if (!K.current) return;
                    ((0, y.ld)(r), (ts.current = !1), O(!1), H(null), e?.(), (0, i.A)(r, "create"));
                } catch (e) {
                    let t = e instanceof v ? p.intl.string(g.default["903H7m"]) : (0, m.mG)(e);
                    if (!K.current) return void (0, n.P0)({ text: t, variant: "critical" });
                    (B(t), (ts.current = !1), O(!1), H(null));
                }
            }, [k, D, t, J, e, r]),
            submitting: $,
            submitDisabled: tr,
            error: q,
            modelSettings: D,
            onModelSettingsChange: X,
            attachments: Z,
            onImport: ta.open,
        },
        importInput: ta.input,
        addDroppedFiles: tn,
        copyPrompt: ti,
    };
}
w.h.subscribe("LOGOUT", () => {
    _ += 1;
});
