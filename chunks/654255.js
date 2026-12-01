n.d(t, { A: () => A });
var l = n(477900),
    s = n(582128),
    a = n(192308),
    i = n(866665),
    r = n(442433),
    o = n(152465),
    u = n(442247),
    c = n(60465),
    d = n(409626),
    m = n(106191),
    x = n(332173),
    h = n(936755),
    p = n(827669);
let j = 0,
    g = "data-mention-game-id",
    v = new Set([
        "DIV",
        "P",
        "LI",
        "BLOCKQUOTE",
        "PRE",
        "H1",
        "H2",
        "H3",
        "H4",
        "H5",
        "H6",
        "OL",
        "UL",
        "TABLE",
        "TR",
        "ARTICLE",
        "SECTION",
    ]);
function f(e) {
    let t = e.nodeType === Node.ELEMENT_NODE ? e : e.parentElement;
    return t?.closest('[contenteditable="true"]') != null;
}
function N(e) {
    let t = e.nodeType === Node.ELEMENT_NODE ? e : e.parentElement;
    return t?.closest(`[${g}]`) ?? null;
}
function I(e) {
    let t;
    if (null == e.clipboardData) return;
    let n = window.getSelection();
    if (null == n || 0 === n.rangeCount) return;
    try {
        t = n.getRangeAt(0);
    } catch {
        return;
    }
    if (t.collapsed || f(t.startContainer) || f(t.endContainer)) return;
    let l = t.cloneContents(),
        s = null != l.querySelector(`[${g}]`),
        a = N(t.startContainer),
        i = N(t.endContainer),
        r = !s && null != a && a === i;
    if (s || r) {
        let t, n;
        if (r) {
            let t = a.getAttribute(g);
            if (null == t || "" === t) return;
            (e.preventDefault(), e.clipboardData.setData("text/plain", (0, p.KW)(t)));
            return;
        }
        (e.preventDefault(),
            e.clipboardData.setData(
                "text/plain",
                (function (e) {
                    let t = "";
                    for (let n = 0; n < e.childNodes.length; n++)
                        t += (function e(t) {
                            let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                            if (n > 200) return "";
                            if (t.nodeType === Node.TEXT_NODE) return t.textContent ?? "";
                            if (t.nodeType !== Node.ELEMENT_NODE) return "";
                            let l = t.getAttribute(g);
                            if (null != l) return (0, p.KW)(l);
                            let s = t.tagName.toUpperCase();
                            if ("IMG" === s) {
                                let e = t.getAttribute("alt");
                                return null != e && "" !== e ? e : "";
                            }
                            if (("string" == typeof t.className ? t.className : "").includes("hiddenVisually"))
                                return "";
                            if ("BR" === s) return "\n";
                            let a = "";
                            for (let l = 0; l < t.childNodes.length; l++) a += e(t.childNodes[l], n + 1);
                            return (v.has(s) && "" !== a && !a.endsWith("\n") && (a += "\n"), a);
                        })(e.childNodes[n]);
                    return t.endsWith("\n") ? t.slice(0, -1) : t;
                })(l),
            ),
            e.clipboardData.setData(
                "text/html",
                ((t = l.cloneNode(!0)).querySelectorAll(`[${g}]`).forEach((e) => {
                    let t = e.getAttribute(g);
                    if (null == t || "" === t) return;
                    let n = e.ownerDocument ?? document;
                    e.parentNode?.replaceChild(n.createTextNode((0, p.KW)(t)), e);
                }),
                (n = document.createElement("div")).appendChild(t),
                n.innerHTML),
            ));
    }
}
var b = n(792996),
    E = n(379961);
let A = function (e) {
    let { gameId: t, authorId: p, onKeyDown: g } = e,
        v = (0, o.I)(),
        f = (0, u.K)(t),
        N = null != f,
        A = f?.gameName ?? b.intl.string(b.t["11pdXZ"]),
        C = f?.gameIcon;
    s.useEffect(
        () => (
            1 === (j += 1) && document.addEventListener("copy", I),
            () => {
                0 == (j -= 1) && document.removeEventListener("copy", I);
            }
        ),
        [],
    );
    let T = s.useCallback(
            (e) => {
                let s = (0, u.v)(t);
                null != s &&
                    (0, r.L3)(e, async () => {
                        let { default: e } = await Promise.all([
                            n.e(926132),
                            n.e(146652),
                            n.e(638221),
                            n.e(302008),
                            n.e(951811),
                            n.e(482861),
                            n.e(851515),
                            n.e(518103),
                        ]).then(n.bind(n, 368970));
                        return (n) =>
                            (0, l.jsx)(e, { composerChannelId: v, ...n, gameId: t, gameName: s.gameName, authorId: p });
                    });
            },
            [t, p, v],
        ),
        y = s.useCallback(() => {
            (0, a.mM)(async () => {
                let { default: e } = await n.e(256466).then(n.bind(n, 188841));
                return (t) => (0, l.jsx)(e, { ...t });
            });
        }, []),
        _ = s.useCallback(
            (e) => {
                (e.stopPropagation(), e.preventDefault(), N)
                    ? c.default.openGameProfileModal({
                          gameId: t,
                          gameProfileModalChecks: { shouldOpenGameProfile: !0, gameId: t },
                          source: d.GameProfileSources.GameMention,
                          sourceUserId: p,
                      })
                    : y();
            },
            [t, N, y, p],
        ),
        S = N ? `@game ${A}` : void 0;
    return (0, l.jsx)(i.m, {
        asContainer: !0,
        tag: "span",
        text: S,
        "aria-label": S,
        delay: 750,
        children: (0, l.jsxs)(x.A, {
            "data-mention-game-id": t,
            onContextMenu: T,
            onClick: _,
            onKeyDown: g,
            children: [
                (0, l.jsx)(h.A, {
                    children: (0, l.jsx)("span", {
                        "aria-hidden": "true",
                        className: E.P0,
                        children: (0, l.jsx)(m.A, { game: { id: t, icon: C }, iconClassName: E.Kk, allowFetch: !1 }),
                    }),
                }),
                (0, l.jsx)("span", { className: E.UU, children: A }),
            ],
        }),
    });
};
