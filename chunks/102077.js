(n.d(t, { A: () => L }), n(321073));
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
    f = n(775602),
    m = n(260762),
    p = n(861382),
    g = n(522602),
    x = n(234320),
    S = n(198554),
    E = n(834730),
    y = n(939249),
    A = n(307955),
    C = n(424170),
    I = n(274652),
    b = n(31717),
    v = n(914905),
    N = n(650583),
    k = n(146587),
    T = n(40974);
function j(e) {
    let { channelId: t, option: n, keyboardModeEnabled: r } = e,
        a = i.useRef(null),
        [o, u] = i.useState(!1),
        c = g.A.getUpload(t, n.name, b.C.SlashCommand),
        f = i.useRef(null),
        m = n.type === h.n4.ATTACHMENT ? n.fileTypes : void 0,
        {
            allowedExtensions: p,
            typesFormattedString: x,
            validateFilenames: j,
            showInvalidFileTypeAlert: _,
        } = (0, C.M1)(m),
        R = i.useCallback(() => {
            u(!0);
        }, []),
        P = i.useCallback(() => {
            u(!1);
        }, []),
        O = i.useCallback(
            (e, l) => {
                if (p.length > 0 && !j([e.name])) return _();
                let i = { id: n.name, file: e, platform: I.x.WEB, origin: l };
                d.A.setFile({ channelId: t, id: n.name, file: i, draftType: b.C.SlashCommand, allowOptimization: !1 });
            },
            [p.length, j, n.name, t, _],
        ),
        w = i.useCallback(
            (e) => {
                u(!1);
                let t = e.dataTransfer?.files[0];
                null != t && O(t, "drag_drop");
            },
            [O],
        );
    return (i.useEffect(() => {
        let e = f.current;
        return (
            null == c &&
                (e?.addEventListener("dragover", R, !1),
                e?.addEventListener("dragleave", P, !1),
                e?.addEventListener("drop", w, !1)),
            () => {
                (e?.removeEventListener("dragover", R, !1),
                    e?.removeEventListener("dragleave", P, !1),
                    e?.removeEventListener("drop", w, !1));
            }
        );
    }, [c, R, P, w]),
    null != c)
        ? (0, l.jsx)(v.A, {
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
                  e.key === N.dh.ENTER && (e.preventDefault(), a.current?.activateUploadDialogue());
              },
              className: s()(T.xd, { [T.LB]: o }),
              draftType: b.C.SlashCommand,
              ref: f,
              children: [
                  (0, l.jsx)("span", { className: s()(T.fS, { [T.Vg]: o }), children: n.displayName }),
                  (0, l.jsx)(y.D, {
                      className: T.uN,
                      onClick: () => a.current?.activateUploadDialogue(),
                      children: (0, l.jsxs)("div", {
                          className: T.wi,
                          children: [
                              (0, l.jsx)("img", { src: "/assets/27c3681a77f271c6.svg", className: T.H9, alt: "" }),
                              (0, l.jsx)(E.E, {
                                  className: T.L,
                                  variant: "body-sm/normal",
                                  children:
                                      null != x ? k.intl.format(k.t.JJzx48, { types: x }) : k.intl.string(k.t.IJyOUf),
                              }),
                              (0, l.jsx)(A.A, {
                                  ref: a,
                                  onChange: function (e) {
                                      let n = e.currentTarget?.files?.[0];
                                      null != t && null != n && (O(n, "file_picker"), (e.currentTarget.value = ""));
                                  },
                                  multiple: !1,
                                  filters: p.length > 0 ? [{ name: "", extensions: p }] : void 0,
                                  tabIndex: -1,
                                  "aria-hidden": !0,
                                  className: T.Fg,
                              }),
                          ],
                      }),
                  }),
              ],
          });
}
var _ = n(652215),
    R = n(714731),
    P = n(969490);
let O = [];
function w(e) {
    let { channelId: t, type: n, ignoreUploadId: r, smallAttachments: E = !1 } = e,
        y = (0, u.bG)([f.Ay], () => f.Ay.keyboardModeEnabled),
        A = (0, m.A)("attachments", o.Gl.HORIZONTAL),
        C = (0, u.bG)([g.A], () => g.A.getUploads(t, n.drafts.type)),
        {
            isApplicationCommand: I,
            commandOptions: b,
            commandOptionStates: N,
        } = (0, u.cf)([p.A], () => {
            let e = p.A.getActiveCommand(t);
            if (null == e) return { isApplicationCommand: !1, commandOptions: O, commandOptionStates: null };
            let n = p.A.getOptionStates(t);
            return { isApplicationCommand: !0, commandOptions: e.options, commandOptionStates: n };
        }),
        k = i.useMemo(() => b?.filter((e) => e.type === h.n4.ATTACHMENT && N?.[e.name]?.hasValue) ?? [], [b, N]),
        [T, w] = i.useState([]);
    i.useEffect(() => {
        function e() {
            d.A.clearAll(t, n.drafts.type);
        }
        return (
            c.h.subscribe("APPLICATION_COMMAND_SET_ACTIVE_COMMAND", e),
            () => c.h.unsubscribe("APPLICATION_COMMAND_SET_ACTIVE_COMMAND", e)
        );
    }, [t, n]);
    let L = i.useCallback(() => {
        A.focusFirstVisibleItem();
    }, [A]);
    (0, x.Vo)({ event: _.jej.FOCUS_ATTACHMENT_AREA, handler: L });
    let D = { isApplicationCommand: I, previousUploadOptions: T, uploadOptions: k },
        M = i.useRef(D);
    (i.useEffect(() => {
        M.current = D;
    }),
        i.useEffect(() => {
            let { isApplicationCommand: e, previousUploadOptions: l, uploadOptions: i } = M.current;
            if (e) {
                let e = [];
                (l.forEach((t) => {
                    i.some((e) => t.name === e.name) || e.push(t);
                }),
                    e.forEach((e) => {
                        d.A.remove(t, e.name, n.drafts.type);
                    }),
                    w(i));
            }
        }, [t, k.length, n]));
    let U = C.filter((e) => e.id !== r);
    return (!I && 0 === U.length) || (I && 0 === k.length)
        ? null
        : (0, l.jsx)(a.hD, {
              navigator: A,
              children: (0, l.jsx)(a.PR, {
                  children: (e) => {
                      let { ref: i, ...r } = e;
                      return (0, l.jsx)("ul", {
                          ref: i,
                          ...r,
                          className: s()(R.I, P.KK),
                          children: I
                              ? k.map((e) => (0, l.jsx)(j, { channelId: t, keyboardModeEnabled: y, option: e }, e.name))
                              : U.map((e) =>
                                    (0, l.jsx)(
                                        v.A,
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
let L = i.memo(function (e) {
    let { channelId: t, type: n, canAttachFiles: i, ignoreUploadId: r, smallAttachments: s = !1 } = e;
    return i ? (0, l.jsx)(w, { channelId: t, type: n, ignoreUploadId: r, smallAttachments: s }) : null;
});
