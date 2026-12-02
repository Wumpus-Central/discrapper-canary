(n.d(t, { A: () => P }), n(321073));
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(837381),
    o = n(741918),
    u = n(855986),
    c = n(73153),
    d = n(608299),
    h = n(155718),
    m = n(775602),
    f = n(260762),
    p = n(861382),
    g = n(522602),
    x = n(234320),
    S = n(198554),
    E = n(834730),
    y = n(939249),
    C = n(307955),
    A = n(424170),
    I = n(274652),
    b = n(31717),
    N = n(914905),
    v = n(650583),
    T = n(792996),
    k = n(40974);
function _(e) {
    let { channelId: t, option: n, keyboardModeEnabled: r } = e,
        a = i.useRef(null),
        [o, u] = i.useState(!1),
        c = g.A.getUpload(t, n.name, b.C.SlashCommand),
        m = i.useRef(null),
        f = n.type === h.n4.ATTACHMENT ? n.fileTypes : void 0,
        {
            allowedExtensions: p,
            typesFormattedString: x,
            validateFilenames: _,
            showInvalidFileTypeAlert: j,
        } = (0, A.M1)(f),
        R = i.useCallback(() => {
            u(!0);
        }, []),
        w = i.useCallback(() => {
            u(!1);
        }, []),
        O = i.useCallback(
            (e, l) => {
                if (p.length > 0 && !_([e.name])) return j();
                let i = { id: n.name, file: e, platform: I.x.WEB, origin: l };
                d.A.setFile({ channelId: t, id: n.name, file: i, draftType: b.C.SlashCommand, allowOptimization: !1 });
            },
            [p.length, _, n.name, t, j],
        ),
        L = i.useCallback(
            (e) => {
                u(!1);
                let t = e.dataTransfer?.files[0];
                null != t && O(t, "drag_drop");
            },
            [O],
        );
    return (i.useEffect(() => {
        let e = m.current;
        return (
            null == c &&
                (e?.addEventListener("dragover", R, !1),
                e?.addEventListener("dragleave", w, !1),
                e?.addEventListener("drop", L, !1)),
            () => {
                (e?.removeEventListener("dragover", R, !1),
                    e?.removeEventListener("dragleave", w, !1),
                    e?.removeEventListener("drop", L, !1));
            }
        );
    }, [c, R, w, L]),
    null != c)
        ? (0, l.jsx)(N.A, {
              channelId: t,
              upload: c,
              keyboardModeEnabled: r,
              draftType: b.C.SlashCommand,
              label: (0, l.jsxs)(i.Fragment, {
                  children: [
                      (0, l.jsxs)(E.E, { tag: "span", variant: "body-md/normal", children: [n.displayName, ": "] }),
                      (0, l.jsx)(E.E, {
                          tag: "span",
                          variant: "body-md/normal",
                          color: "text-brand",
                          children: c.filename,
                      }),
                  ],
              }),
              canEdit: !1,
          })
        : (0, l.jsxs)(S.A, {
              id: n.name,
              channelId: t,
              keyboardModeEnabled: r,
              onKeyDown: function (e) {
                  e.key === v.dh.ENTER && (e.preventDefault(), a.current?.activateUploadDialogue());
              },
              className: s()(k.xd, { [k.LB]: o }),
              draftType: b.C.SlashCommand,
              ref: m,
              children: [
                  (0, l.jsx)("span", { className: s()(k.fS, { [k.Vg]: o }), children: n.displayName }),
                  (0, l.jsx)(y.D, {
                      className: k.uN,
                      onClick: () => a.current?.activateUploadDialogue(),
                      children: (0, l.jsxs)("div", {
                          className: k.wi,
                          children: [
                              (0, l.jsx)("img", { src: "/assets/27c3681a77f271c6.svg", className: k.H9, alt: "" }),
                              (0, l.jsx)(E.E, {
                                  className: k.L,
                                  variant: "body-sm/normal",
                                  children:
                                      null != x ? T.intl.format(T.t.JJzx48, { types: x }) : T.intl.string(T.t.IJyOUf),
                              }),
                              (0, l.jsx)(C.A, {
                                  ref: a,
                                  onChange: function (e) {
                                      let n = e.currentTarget?.files?.[0];
                                      null != t && null != n && (O(n, "file_picker"), (e.currentTarget.value = ""));
                                  },
                                  multiple: !1,
                                  filters: p.length > 0 ? [{ name: "", extensions: p }] : void 0,
                                  tabIndex: -1,
                                  "aria-hidden": !0,
                                  className: k.Fg,
                              }),
                          ],
                      }),
                  }),
              ],
          });
}
var j = n(652215),
    R = n(714731),
    w = n(969490);
let O = [];
function L(e) {
    let { channelId: t, type: n, ignoreUploadId: r, smallAttachments: E = !1 } = e,
        y = (0, u.bG)([m.Ay], () => m.Ay.keyboardModeEnabled),
        C = (0, f.A)("attachments", o.Gl.HORIZONTAL),
        A = (0, u.bG)([g.A], () => g.A.getUploads(t, n.drafts.type)),
        {
            isApplicationCommand: I,
            commandOptions: b,
            commandOptionStates: v,
        } = (0, u.cf)([p.A], () => {
            let e = p.A.getActiveCommand(t);
            if (null == e) return { isApplicationCommand: !1, commandOptions: O, commandOptionStates: null };
            let n = p.A.getOptionStates(t);
            return { isApplicationCommand: !0, commandOptions: e.options, commandOptionStates: n };
        }),
        T = i.useMemo(() => b?.filter((e) => e.type === h.n4.ATTACHMENT && v?.[e.name]?.hasValue) ?? [], [b, v]),
        [k, L] = i.useState([]);
    i.useEffect(() => {
        function e() {
            d.A.clearAll(t, n.drafts.type);
        }
        return (
            c.h.subscribe("APPLICATION_COMMAND_SET_ACTIVE_COMMAND", e),
            () => c.h.unsubscribe("APPLICATION_COMMAND_SET_ACTIVE_COMMAND", e)
        );
    }, [t, n]);
    let P = i.useCallback(() => {
        C.focusFirstVisibleItem();
    }, [C]);
    (0, x.Vo)({ event: j.jej.FOCUS_ATTACHMENT_AREA, handler: P });
    let M = { isApplicationCommand: I, previousUploadOptions: k, uploadOptions: T },
        D = i.useRef(M);
    (i.useEffect(() => {
        D.current = M;
    }),
        i.useEffect(() => {
            let { isApplicationCommand: e, previousUploadOptions: l, uploadOptions: i } = D.current;
            if (e) {
                let e = [];
                (l.forEach((t) => {
                    i.some((e) => t.name === e.name) || e.push(t);
                }),
                    e.forEach((e) => {
                        d.A.remove(t, e.name, n.drafts.type);
                    }),
                    L(i));
            }
        }, [t, T.length, n]));
    let U = A.filter((e) => e.id !== r);
    return (!I && 0 === U.length) || (I && 0 === T.length)
        ? null
        : (0, l.jsx)(a.hD, {
              navigator: C,
              children: (0, l.jsx)(a.PR, {
                  children: (e) => {
                      let { ref: i, ...r } = e;
                      return (0, l.jsx)("ul", {
                          ref: i,
                          ...r,
                          className: s()(R.I, w.KK),
                          children: I
                              ? T.map((e) => (0, l.jsx)(_, { channelId: t, keyboardModeEnabled: y, option: e }, e.name))
                              : U.map((e) =>
                                    (0, l.jsx)(
                                        N.A,
                                        {
                                            channelId: t,
                                            draftType: n.drafts.type,
                                            upload: e,
                                            keyboardModeEnabled: y,
                                            clip: e.clip,
                                            size: E ? S.L.SMALL : S.L.MEDIUM,
                                        },
                                        e.id,
                                    ),
                                ),
                      });
                  },
              }),
          });
}
let P = i.memo(function (e) {
    let { channelId: t, type: n, canAttachFiles: i, ignoreUploadId: r, smallAttachments: s = !1 } = e;
    return i ? (0, l.jsx)(L, { channelId: t, type: n, ignoreUploadId: r, smallAttachments: s }) : null;
});
