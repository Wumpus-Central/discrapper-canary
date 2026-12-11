n.d(t, { A: () => C });
var i = n(477900),
    r = n(582128),
    a = n(192308),
    s = n(866665),
    l = n(442433),
    o = n(152465),
    d = n(442247),
    c = n(60465),
    u = n(409626),
    _ = n(106191),
    E = n(332173),
    A = n(936755),
    f = n(827669);
let h = 0,
    I = "data-mention-game-id",
    p = new Set([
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
function m(e) {
    let t = e.nodeType === Node.ELEMENT_NODE ? e : e.parentElement;
    return t?.closest('[contenteditable="true"]') != null;
}
function g(e) {
    let t = e.nodeType === Node.ELEMENT_NODE ? e : e.parentElement;
    return t?.closest(`[${I}]`) ?? null;
}
function T(e) {
    let t;
    if (null == e.clipboardData) return;
    let n = window.getSelection();
    if (null == n || 0 === n.rangeCount) return;
    try {
        t = n.getRangeAt(0);
    } catch {
        return;
    }
    if (t.collapsed || m(t.startContainer) || m(t.endContainer)) return;
    let i = t.cloneContents(),
        r = null != i.querySelector(`[${I}]`),
        a = g(t.startContainer),
        s = g(t.endContainer),
        l = !r && null != a && a === s;
    if (r || l) {
        let t, n;
        if (l) {
            let t = a.getAttribute(I);
            if (null == t || "" === t) return;
            (e.preventDefault(), e.clipboardData.setData("text/plain", (0, f.KW)(t)));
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
                            let i = t.getAttribute(I);
                            if (null != i) return (0, f.KW)(i);
                            let r = t.tagName.toUpperCase();
                            if ("IMG" === r) {
                                let e = t.getAttribute("alt");
                                return null != e && "" !== e ? e : "";
                            }
                            if (("string" == typeof t.className ? t.className : "").includes("hiddenVisually"))
                                return "";
                            if ("BR" === r) return "\n";
                            let a = "";
                            for (let i = 0; i < t.childNodes.length; i++) a += e(t.childNodes[i], n + 1);
                            return (p.has(r) && "" !== a && !a.endsWith("\n") && (a += "\n"), a);
                        })(e.childNodes[n]);
                    return t.endsWith("\n") ? t.slice(0, -1) : t;
                })(i),
            ),
            e.clipboardData.setData(
                "text/html",
                ((t = i.cloneNode(!0)).querySelectorAll(`[${I}]`).forEach((e) => {
                    let t = e.getAttribute(I);
                    if (null == t || "" === t) return;
                    let n = e.ownerDocument ?? document;
                    e.parentNode?.replaceChild(n.createTextNode((0, f.KW)(t)), e);
                }),
                (n = document.createElement("div")).appendChild(t),
                n.innerHTML),
            ));
    }
}
var S = n(146587),
    N = n(379961);
let C = function (e) {
    let { gameId: t, authorId: f, onKeyDown: I } = e,
        p = (0, o.I)(),
        m = (0, d.K)(t),
        g = null != m,
        C = m?.gameName ?? S.intl.string(S.t["11pdXZ"]),
        O = m?.gameIcon;
    r.useEffect(
        () => (
            1 === (h += 1) && document.addEventListener("copy", T),
            () => {
                0 == (h -= 1) && document.removeEventListener("copy", T);
            }
        ),
        [],
    );
    let R = r.useCallback(
            (e) => {
                let r = (0, d.v)(t);
                null != r &&
                    (0, l.L3)(e, async () => {
                        let { default: e } = await Promise.all([
                            n.e(926132),
                            n.e(146652),
                            n.e(482861),
                            n.e(851515),
                            n.e(518103),
                        ]).then(n.bind(n, 368970));
                        return (n) =>
                            (0, i.jsx)(e, { composerChannelId: p, ...n, gameId: t, gameName: r.gameName, authorId: f });
                    });
            },
            [t, f, p],
        ),
        y = r.useCallback(() => {
            (0, a.mM)(async () => {
                let { default: e } = await n.e(256466).then(n.bind(n, 188841));
                return (t) => (0, i.jsx)(e, { ...t });
            });
        }, []),
        L = r.useCallback(
            (e) => {
                (e.stopPropagation(), e.preventDefault(), g)
                    ? c.default.openGameProfileModal({
                          gameId: t,
                          gameProfileModalChecks: { shouldOpenGameProfile: !0, gameId: t },
                          source: u.GameProfileSources.GameMention,
                          sourceUserId: f,
                      })
                    : y();
            },
            [t, g, y, f],
        ),
        b = g ? `@game ${C}` : void 0;
    return (0, i.jsx)(s.m, {
        asContainer: !0,
        tag: "span",
        text: b,
        "aria-label": b,
        delay: 750,
        children: (0, i.jsxs)(E.A, {
            "data-mention-game-id": t,
            onContextMenu: R,
            onClick: L,
            onKeyDown: I,
            children: [
                (0, i.jsx)(A.A, {
                    children: (0, i.jsx)("span", {
                        "aria-hidden": "true",
                        className: N.P0,
                        children: (0, i.jsx)(_.A, { game: { id: t, icon: O }, iconClassName: N.Kk, allowFetch: !1 }),
                    }),
                }),
                (0, i.jsx)("span", { className: N.UU, children: C }),
            ],
        }),
    });
};
