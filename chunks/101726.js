(l.r(e), l.d(e, { default: () => z }));
var t = l(477900),
    i = l(582128),
    r = l(503698),
    d = l.n(r),
    a = l(806163),
    o = l(152367),
    s = l(442433),
    c = l(636449),
    u = l(263715),
    x = l(283001),
    p = l(751841),
    f = l(381991),
    j = l(111582),
    g = l(16619),
    b = l(855986),
    m = l(165862),
    h = l(477782),
    C = l(972013),
    A = l(927731),
    D = l(258576),
    k = l(792996);
function F(n) {
    let { onImport: e, importDisabled: l } = n,
        i = (0, b.bG)([C.A], () => C.A.isPinned());
    return (0, t.jsxs)(m.W, {
        navId: "conjure-rail",
        onClose: s.Z_,
        onSelect: s.Z_,
        "aria-label": k.intl.string(D.default.FVmAxT),
        children: [
            (0, t.jsxs)(h.rX, {
                children: [
                    (0, t.jsx)(h.Dr, { id: "new-project", label: k.intl.string(D.default["34+ZcS"]), action: f.o }),
                    (0, t.jsx)(h.Dr, { id: "import", label: k.intl.string(D.default.tx8Azx), disabled: l, action: e }),
                ],
            }),
            (0, t.jsx)(h.rX, {
                children: i
                    ? (0, t.jsx)(h.Dr, { id: "unpin", label: k.intl.string(D.default.dFMslg), action: A.l })
                    : (0, t.jsx)(h.Dr, { id: "pin", label: k.intl.string(D.default["DE7U+m"]), action: A._ }),
            }),
        ],
    });
}
var _ = l(652215),
    v = l(840091);
function E() {
    (0, f.A)(null);
}
function I(n) {
    (0, f.A)(n, "create");
}
function N() {
    return null;
}
function z() {
    let n = (0, p.tb)((0, a.zy)().pathname),
        e = (0, g.rX)("ConjureRailFolder"),
        l = (0, j.A)(I),
        { open: r } = l,
        f = i.useMemo(
            () =>
                (0, u.xW)({
                    folderId: c.U.CONJURE_FOLDER,
                    folderName: k.intl.string(D.default.FVmAxT),
                    expanded: !1,
                    guildIds: [],
                }),
            [],
        ),
        b = i.useCallback((n) => (0, s.jA)(n, () => (0, t.jsx)(F, { onImport: r, importDisabled: null == e })), [r, e]);
    return (0, t.jsxs)(t.Fragment, {
        children: [
            (0, t.jsx)(x.A, {
                folderNode: f,
                selected: n,
                expanded: !1,
                draggable: !1,
                sorting: !1,
                onExpandCollapse: _.tEg,
                onHeaderClick: E,
                onContextMenu: b,
                folderButtonSize: "icon",
                folderButtonContent: (0, t.jsx)("div", {
                    className: d()(v.RB, { [v.mv]: n }),
                    children: (0, t.jsx)(o.MagicWandIcon, { size: "md", color: "currentColor" }),
                }),
                renderChildNode: N,
            }),
            l.input,
        ],
    });
}
