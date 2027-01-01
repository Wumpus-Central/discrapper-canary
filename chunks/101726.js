(l.r(e), l.d(e, { default: () => N }));
var t = l(477900),
    d = l(582128),
    i = l(503698),
    r = l.n(i),
    a = l(806163),
    o = l(152367),
    s = l(442433),
    u = l(636449),
    c = l(263715),
    f = l(283001),
    j = l(751841),
    p = l(381991),
    x = l(855986),
    h = l(165862),
    g = l(477782),
    C = l(972013),
    b = l(927731),
    k = l(215380),
    m = l(146587);
function _() {
    let n = (0, x.bG)([C.A], () => C.A.isPinned());
    return (0, t.jsxs)(h.W, {
        navId: "conjure-rail",
        onClose: s.Z_,
        onSelect: s.Z_,
        "aria-label": m.intl.string(k.default.uk6jhJ),
        children: [
            (0, t.jsx)(g.rX, {
                children: (0, t.jsx)(g.Dr, {
                    id: "new-project",
                    label: m.intl.string(k.default["34+ZcS"]),
                    action: p.o,
                }),
            }),
            (0, t.jsx)(g.rX, {
                children: n
                    ? (0, t.jsx)(g.Dr, { id: "unpin", label: m.intl.string(k.default.dFMslg), action: b.l })
                    : (0, t.jsx)(g.Dr, { id: "pin", label: m.intl.string(k.default["DE7U+m"]), action: b._ }),
            }),
        ],
    });
}
var v = l(652215),
    A = l(840091);
function D() {
    (0, p.A)(null);
}
function E() {
    return null;
}
function N() {
    let n = (0, j.tb)((0, a.zy)().pathname),
        e = d.useMemo(
            () =>
                (0, c.xW)({
                    folderId: u.U.CONJURE_FOLDER,
                    folderName: m.intl.string(k.default.uk6jhJ),
                    expanded: !1,
                    guildIds: [],
                }),
            [],
        ),
        l = d.useCallback((n) => (0, s.jA)(n, () => (0, t.jsx)(_, {})), []);
    return (0, t.jsx)(f.A, {
        folderNode: e,
        selected: n,
        expanded: !1,
        draggable: !1,
        sorting: !1,
        onExpandCollapse: v.tEg,
        onHeaderClick: D,
        onContextMenu: l,
        folderButtonSize: "icon",
        folderButtonContent: (0, t.jsx)("div", {
            className: r()(A.RB, { [A.mv]: n }),
            children: (0, t.jsx)(o.MagicWandIcon, { size: "md", color: "currentColor" }),
        }),
        renderChildNode: E,
    });
}
