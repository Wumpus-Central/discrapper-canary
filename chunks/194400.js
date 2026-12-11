n.d(e, { default: () => P });
var a = n(477900),
    r = n(582128),
    l = n(719442),
    i = n(235599),
    s = n(855986),
    o = n(477782),
    c = n(165862),
    u = n(442433),
    d = n(955572),
    m = n(775602),
    g = n(413756),
    f = n(253932),
    b = n(129230),
    p = n(723702),
    T = n(253400),
    x = n(339200),
    y = n(620632),
    h = n(858899),
    S = n(152367),
    A = n(192308),
    j = n(869388),
    C = n(147087),
    _ = n(143133),
    D = n(773669),
    M = n(186306),
    E = n(323350),
    I = n(652215),
    X = n(146587),
    k = n(290782),
    N = n(946190);
function P(t) {
    let { text: e, editor: P, target: O, onHeightUpdate: R, onSelect: v, clipboardHasMixedContent: W } = t,
        U = r.useCallback(
            (t) => {
                (i.rL.focus(P),
                    setTimeout(() => {
                        (t?.(), x.VW.focus(P));
                    }, 0));
            },
            [P],
        ),
        L = r.useCallback(() => {
            (0, u.Z_)(U);
        }, [U]),
        w = r.useCallback(() => {
            let t = T.Ay.readClipboard();
            0 !== t.length &&
                U(() => {
                    l.gB.insertText(P, t);
                });
        }, [U, P]),
        [F, G] = (0, g.A)({ text: e, target: O, onHeightUpdate: R }),
        K = (function (t) {
            let e = (0, C.b)(),
                l = (0, s.bG)([j.A], () => j.A.getTransforms()),
                { selection: c } = t,
                u =
                    null != c
                        ? (0, E.WO)(x.VW.richValue(t), { mode: "plain", range: c, preventEmojiSurrogates: !1 })
                        : "",
                d = r.useCallback(
                    (e) => {
                        (i.rL.focus(t),
                            M.o.withSingleEntry(t, () => {
                                (t.deleteFragment(), t.insertText(e));
                            }));
                    },
                    [t],
                ),
                m = (function (t, e) {
                    let [n, l] = r.useState(!1),
                        i = r.useCallback(async () => {
                            if (!n) {
                                (l(!0),
                                    (0, h.P0)({
                                        text: X.intl.string((0, _.dU)(X.t.p54KYY, k.default.A8fknm)),
                                        icon: S.MagicWandIcon,
                                    }));
                                try {
                                    let n = await y.Bo.post({
                                        url: I.Rsh.AI_FIX_GRAMMAR,
                                        body: { content: t },
                                        rejectWithError: (0, y.fT)(),
                                    });
                                    n.body &&
                                        (e(n.body.content),
                                        (0, h.P0)({ text: X.intl.string(X.t.mxQpUY), variant: "success" }));
                                } finally {
                                    l(!1);
                                }
                            }
                        }, [n, t, e]);
                    return (0, a.jsx)(o.Dr, {
                        id: "fix-grammar",
                        label: n ? X.intl.string(X.t.p54KYY) : X.intl.string(X.t.fCpOHj),
                        icon: S.MagicWandIcon,
                        action: i,
                        disabled: n,
                    });
                })(u, d),
                g = (function (t, e) {
                    let [l, i] = r.useState(!1),
                        c = (0, s.bG)([D.default], () => D.default.locale),
                        u = r.useCallback(
                            async (n, a) => {
                                if (l) return;
                                let r = n ?? c;
                                i(!0);
                                let s = a ?? r;
                                (0, h.P0)({
                                    text: X.intl.formatToPlainString(X.t.Znl8Z8, { targetLanguage: s }),
                                    icon: S.MagicWandIcon,
                                });
                                try {
                                    let n = await y.Bo.post({
                                        url: I.Rsh.AI_TRANSLATE,
                                        body: { content: t, locale: r },
                                        rejectWithError: (0, y.fT)(),
                                    });
                                    n.body &&
                                        (e(n.body.content),
                                        (0, h.P0)({
                                            text: X.intl.formatToPlainString(X.t.FtVUqm, { targetLanguage: s }),
                                            variant: "success",
                                        }));
                                } finally {
                                    i(!1);
                                }
                            },
                            [l, c, t, e],
                        ),
                        d = (0, X.getAvailableLocales)().map((t) => {
                            let e;
                            try {
                                e = n(579832)(`./${t.value}.png`);
                            } catch (t) {
                                e = n(432706);
                            }
                            return (0, a.jsx)(
                                o.Dr,
                                {
                                    id: `translate-${t.value}`,
                                    label: t.name,
                                    icon: () => (0, a.jsx)("img", { alt: "", src: e, className: N.M }),
                                    leadingAccessory: { type: "image", src: e },
                                    action: () => u(t.value, t.name),
                                    disabled: l,
                                },
                                t.value,
                            );
                        });
                    return (0, a.jsx)(o.Dr, {
                        id: "translate",
                        label: l ? X.intl.string(X.t.SVKIdU) : X.intl.string(X.t["6epDlR"]),
                        action: () => u(),
                        disabled: l,
                        children: d,
                    });
                })(u, d),
                f = (function (t, e, n) {
                    let [l, i] = r.useState(null),
                        s = r.useCallback(
                            async (t) => {
                                if (null == l) {
                                    (i(t.id),
                                        (0, h.P0)({
                                            text: X.intl.formatToPlainString(X.t.rrf7Kf, { transformName: t.name }),
                                            icon: S.MagicWandIcon,
                                        }));
                                    try {
                                        let a = await y.Bo.post({
                                            url: I.Rsh.AI_TEXT_TRANSFORM,
                                            body: { content: e, prompt: t.prompt },
                                            rejectWithError: (0, y.fT)(),
                                        });
                                        a.body &&
                                            (n(a.body.content),
                                            (0, h.P0)({
                                                text: X.intl.formatToPlainString(X.t.qe4KvQ, { transformName: t.name }),
                                                variant: "success",
                                            }));
                                    } finally {
                                        i(null);
                                    }
                                }
                            },
                            [l, e, n],
                        );
                    return t.map((t) => {
                        let e = l === t.id;
                        return (0, a.jsx)(
                            o.Dr,
                            {
                                id: `text-transform-${t.id}`,
                                label: e ? X.intl.formatToPlainString(X.t.rrf7Kf, { transformName: t.name }) : t.name,
                                icon: S.MagicWandIcon,
                                action: () => s(t),
                                disabled: null != l,
                            },
                            t.id,
                        );
                    });
                })(l, u, d);
            return "" !== u.trim() && e
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          m,
                          g,
                          (0, a.jsxs)(o.Dr, {
                              id: "text-transforms",
                              label: X.intl.string(X.t["6YZezO"]),
                              icon: S.MagicWandIcon,
                              children: [
                                  f,
                                  f.length > 0 ? (0, a.jsx)(o.bX, {}) : null,
                                  (0, a.jsx)(o.Dr, {
                                      id: "manage-text-transforms",
                                      label: X.intl.string(X.t.IcDoaD),
                                      action: () => {
                                          (0, A.mM)(async () => {
                                              let { default: t } = await Promise.all([n.e(378267), n.e(54191)]).then(
                                                  n.bind(n, 665906),
                                              );
                                              return (e) => (0, a.jsx)(t, { ...e });
                                          });
                                      },
                                  }),
                              ],
                          }),
                      ],
                  })
                : null;
        })(P),
        V = (0, s.bG)([m.Ay], () => m.Ay.isSubmitButtonEnabled),
        Y = f._3.useSetting();
    if (!p.isPlatformEmbedded) return null;
    let B = P.chatInputType?.commands?.enabled ?? !1,
        Z = P.chatInputType?.stickers?.autoSuggest ?? !1,
        z = P.chatInputType?.submit?.button ?? !1,
        H = B || Z,
        Q =
            "" !== e
                ? [
                      (0, a.jsx)(
                          o.Dr,
                          {
                              id: "cut",
                              label: X.intl.string(X.t.pNPVhe),
                              shortcut: (0, p.cX)() ? "\u2318X" : "Ctrl+X",
                              action: () => T.Ay.cut(),
                          },
                          "cut",
                      ),
                      (0, a.jsx)(
                          o.Dr,
                          {
                              id: "copy",
                              label: X.intl.string(X.t.OpuAlK),
                              shortcut: (0, p.cX)() ? "\u2318C" : "Ctrl+C",
                              action: () => T.Ay.copy(),
                          },
                          "copy",
                      ),
                  ]
                : null,
        $ = (0, a.jsx)(o.sL, {
            id: "command-suggestions",
            label: X.intl.string(X.t["9rJKF7"]),
            checked: Y,
            action: () => {
                let t = !Y;
                (f._3.updateSetting(t),
                    b.default.track(I.HAw.SLASH_COMMAND_SUGGESTIONS_TOGGLED, {
                        enabled: t,
                        location: { object: I.ZSU.CONTEXT_MENU },
                    }));
            },
        });
    return (0, a.jsxs)(c.W, {
        "data-menu-migrated": !0,
        navId: "textarea-context",
        onClose: L,
        "aria-label": X.intl.string(X.t.NWlDSI),
        onSelect: v,
        children: [
            H && (0, a.jsx)(o.Dr, { id: "suggestions", label: X.intl.string(X.t.zgxg7v), children: B && $ }),
            z &&
                (0, a.jsx)(o.sL, {
                    id: "submit-button",
                    label: X.intl.string(X.t.G8XDyj),
                    checked: V,
                    action: () => {
                        (0, d.Xt)();
                    },
                }),
            (0, a.jsx)(o.rX, { children: F }),
            (0, a.jsxs)(o.rX, { children: [G, K] }),
            (0, a.jsxs)(o.rX, {
                children: [
                    Q,
                    (0, a.jsx)(o.Dr, {
                        id: "paste",
                        label: X.intl.string(X.t.lMUxVi),
                        shortcut: (0, p.cX)() ? "\u2318V" : "Ctrl+V",
                        action: () => T.Ay.paste(),
                    }),
                    W && (0, a.jsx)(o.Dr, { id: "paste-as-plain-text", label: X.intl.string(X.t.X92Qnr), action: w }),
                ],
            }),
        ],
    });
}
