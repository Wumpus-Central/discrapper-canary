r.d(t, { A: () => M });
var n = r(582128),
    l = r(949757),
    a = r(858899),
    s = r(381991),
    i = r(447590),
    o = r(347111),
    d = r(120234),
    c = r(596556),
    u = r(233470),
    m = r(639519),
    h = r(63248),
    f = r(258576),
    g = r(146587);
class v extends Error {}
var x = r(16619);
let p = "conjure-home";
var j = r(89310),
    b = r(855986),
    y = r(89222),
    N = r(73153);
(r(323874), r(14289), r(35956));
var w = r(839214),
    A = r(666476),
    S = r(287111),
    C = r(989145),
    I = r(466280);
let k = 1;
function P(e) {
    let t = (0, I.Ft)(e),
        r = { localId: k++, name: e.name, contentType: t };
    if ("too-large" === (0, I.R9)(e, t)) return { file: e, draft: { ...r, status: "error", errorText: (0, S.iW)(t) } };
    let n = A.XB.has(t) ? URL.createObjectURL(e) : void 0;
    return { file: e, draft: { ...r, status: "ready", previewUrl: n } };
}
function R(e) {
    null != e.draft.previewUrl && URL.revokeObjectURL(e.draft.previewUrl);
}
let E = (0, w.D)(() => ({ attachments: [] }));
function O(e) {
    E.setState({ attachments: e });
}
function D(e) {
    0 !== e.length && O([...E.getState().attachments, ...e.map(P)]);
}
function H(e) {
    let { attachments: t } = E.getState(),
        r = t.find((t) => t.draft.localId === e);
    null != r && (R(r), O(t.filter((e) => e !== r)));
}
function L(e) {
    e.forEach(R);
}
N.h.subscribe("LOGOUT", function () {
    (E.getState().attachments.forEach(R), O([]));
});
let _ = 0;
function M(e) {
    let t,
        r,
        N,
        w = (0, b.bG)([y.A], () => y.A.getDraft(p));
    (0, d.N$)(w);
    let [A, S] = n.useState(!1),
        [k, P] = n.useState(null),
        [R, M] = n.useState(null),
        T = n.useRef(null),
        z =
            ((t = E.useField("attachments")),
            (r = (0, I.sm)(D)),
            {
                attachments: (N = n.useMemo(
                    () =>
                        (function (e) {
                            if (e.length <= 10) return e;
                            let t = (0, I.XV)();
                            return e.map((e, r) =>
                                r < 10 || "error" === e.draft.status
                                    ? e
                                    : { ...e, draft: { ...e.draft, status: "error", errorText: t } },
                            );
                        })(t),
                    [t],
                )),
                addFiles: D,
                pasteFiles: r,
                removeAttachment: H,
                hasErrors: N.some((e) => "error" === e.draft.status),
            }),
        { attachments: F, addFiles: q } = z,
        G = (0, x.z9)("ConjureHomePage"),
        U = null == e || G.some((t) => t.id === e),
        B = (function (e) {
            let { guildId: t, modelSettings: r } = e,
                [o, d] = n.useState(!1),
                c = n.useRef(!1);
            return {
                importing: o,
                importArchive: n.useCallback(
                    async (e) => {
                        if (c.current) return;
                        let n = (0, l.vt)(e);
                        if (null != n) return void (0, a.P0)({ text: n, variant: "critical" });
                        ((c.current = !0), d(!0));
                        try {
                            let n = await (0, i.A)({ guildId: t, modelSettings: r, archive: e, fileName: e.name });
                            (0, s.A)(n, "create");
                        } catch (e) {
                            (0, a.P0)({ text: (0, i.y)(e), variant: "critical" });
                        } finally {
                            ((c.current = !1), d(!1));
                        }
                    },
                    [t, r],
                ),
            };
        })({ guildId: e, modelSettings: R }),
        X = A || B.importing,
        K = "" !== w.trim() || F.length > 0,
        Q = X || !K || z.hasErrors,
        V = (0, l.yN)(B.importArchive),
        J = n.useCallback((e) => q(Array.from(e)), [q]);
    (0, j.p)(T);
    let Z = n.useCallback((e) => {
            ((0, o.I)(p, e), P(null));
        }, []),
        W = n.useCallback(
            (e, t) => {
                Z(e);
                let r = T.current;
                null != r && (r.focus(t), r.setSelectionRange(e.length, e.length));
            },
            [Z],
        ),
        $ = n.useRef(!1),
        Y = n.useCallback(async () => {
            let t = w.trim();
            if (("" !== t || 0 !== F.length) && !$.current) {
                (($.current = !0), S(!0), P(null));
                try {
                    let r = await (async function (e, t) {
                        let r = (function () {
                            let { attachments: e } = E.getState();
                            return (O([]), e);
                        })();
                        (0, o.I)(p, "");
                        let n = _;
                        try {
                            let e = await t(r);
                            return (L(r), e);
                        } catch (t) {
                            throw (
                                _ !== n
                                    ? L(r)
                                    : ("" === y.A.getDraft(p) && (0, o.I)(p, e),
                                      O([...r, ...E.getState().attachments])),
                                t
                            );
                        }
                    })(w, (r) =>
                        (function (e) {
                            let { guildId: t, modelSettings: r, prompt: n, upload: l } = e;
                            return (0, h.A)({
                                guildId: t,
                                modelSettings: r,
                                start: async (e) => {
                                    let t = [];
                                    if (null != l)
                                        try {
                                            t = await l(e);
                                        } catch {
                                            try {
                                                await (0, u.xx)(e);
                                            } catch {}
                                            throw new v();
                                        }
                                    (0, c.dv)(e, n, t);
                                },
                            });
                        })({
                            guildId: e,
                            modelSettings: R,
                            prompt: t,
                            upload:
                                r.length > 0
                                    ? (e) =>
                                          Promise.all(
                                              r.map((t) => {
                                                  let { file: r } = t;
                                                  return (async function (e, t) {
                                                      if ("fits" === (0, I.R9)(t, (0, I.Ft)(t))) return (0, C.vX)(e, t);
                                                      let r = await (0, I.th)(t);
                                                      if (null == r) throw Error("attachment over its size limit");
                                                      return (0, C.vX)(e, r);
                                                  })(e, r);
                                              }),
                                          )
                                    : void 0,
                        }),
                    );
                    (($.current = !1), S(!1), (0, s.A)(r, "create"));
                } catch (e) {
                    (P(e instanceof v ? g.intl.string(f.default["903H7m"]) : (0, m.mG)(e)), ($.current = !1), S(!1));
                }
            }
        }, [w, R, e, F]);
    return {
        canCreate: U,
        busy: X,
        promptBoxProps: {
            idea: w,
            inputRef: T,
            onIdeaChange: Z,
            onSubmit: Y,
            submitting: X,
            submitDisabled: Q,
            error: k,
            modelSettings: R,
            onModelSettingsChange: M,
            attachments: z,
            onImport: V.open,
        },
        importInput: V.input,
        addDroppedFiles: J,
        copyPrompt: W,
    };
}
N.h.subscribe("LOGOUT", () => {
    _ += 1;
});
