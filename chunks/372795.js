var l = n(477900),
    r = n(582128),
    i = n(598047),
    a = n(649334),
    s = n(504054);
let o = ["left", "middle", "right"];
function u(e) {
    return !!e.altKey | (2 * !!e.ctrlKey) | (4 * !!e.metaKey) | (8 * !!e.shiftKey);
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    projectId: t,
                    sessionId: n,
                    fps: c,
                    interactive: d = !1,
                    paused: f = !1,
                    drawWidth: m,
                    className: h,
                    "aria-label": p,
                    onStateChange: g,
                } = e,
                x = r.useRef(null),
                v = r.useRef(null),
                j = r.useRef(null),
                [b, y] = r.useState(!1),
                w = (0, i.A)(),
                k = r.useCallback(
                    async (e) => {
                        let l = await createImageBitmap(new Blob([e.jpeg], { type: "image/jpeg" }));
                        try {
                            let r = x.current,
                                i = r?.getContext("2d");
                            if (null == r || null == i || !(0, s.j_)(t, n, e)) return;
                            ((r.width !== l.width || r.height !== l.height) &&
                                ((r.width = l.width), (r.height = l.height)),
                                i.drawImage(l, 0, 0),
                                (v.current = e),
                                y(!0));
                        } finally {
                            l.close();
                        }
                    },
                    [t, n],
                ),
                A = window.devicePixelRatio > 0 ? window.devicePixelRatio : 1,
                I = null == m ? 0 : Math.round(m * Math.min(A, 2)),
                C = (0, s.KK)(t, n, { fps: c, onFrame: k, enabled: !f && w, width: I }),
                S = (0, s.AV)(t, n),
                N = r.useRef(S);
            (r.useEffect(() => {
                if (N.current === S) return;
                ((N.current = S), (v.current = null), y(!1));
                let e = x.current;
                e?.getContext("2d")?.clearRect(0, 0, e.width, e.height);
            }, [S]),
                r.useEffect(() => {
                    g?.(C, b);
                }, [C, b, g]),
                r.useEffect(() => {
                    d && x.current?.focus();
                }, [d]));
            let E = r.useRef(new Map());
            function _(e) {
                let t = e.currentTarget,
                    n = t.getBoundingClientRect(),
                    l = Math.min(n.width / t.width, n.height / t.height),
                    r = n.left + (n.width - t.width * l) / 2,
                    i = n.top + (n.height - t.height * l) / 2,
                    a = v.current?.deviceWidth ?? t.width,
                    s = v.current?.deviceHeight ?? t.height;
                return {
                    x: Math.round(((e.clientX - r) / (t.width * l)) * a),
                    y: Math.round(((e.clientY - i) / (t.height * l)) * s),
                };
            }
            function M(e) {
                return (l) => {
                    if (!d) return;
                    if ("mouseMoved" === e) {
                        let e = _(l);
                        (null == j.current &&
                            requestAnimationFrame(() => {
                                let e = j.current;
                                ((j.current = null),
                                    null != e &&
                                        (0, s.ZL)(t, n, { type: "input_mouse", eventType: "mouseMoved", ...e }));
                            }),
                            (j.current = { ...e, modifiers: u(l) }));
                        return;
                    }
                    let r = o[l.button];
                    if (null == r) return;
                    j.current = null;
                    let i = _(l);
                    ("mousePressed" === e && l.currentTarget.focus(),
                        (0, s.ZL)(t, n, {
                            type: "input_mouse",
                            eventType: e,
                            ...i,
                            button: r,
                            clickCount: l.detail > 0 ? l.detail : 1,
                            modifiers: u(l),
                        }));
                };
            }
            function P(e) {
                return (l) => {
                    if (
                        !d ||
                        "Escape" === l.key ||
                        (!l.altKey &&
                            !l.shiftKey &&
                            ("k" === l.key.toLowerCase() || "KeyK" === l.code || 75 === l.which || 75 === l.keyCode) &&
                            ("cmd" === a.Mu ? l.metaKey && !l.ctrlKey : l.ctrlKey && !l.metaKey))
                    )
                        return;
                    l.preventDefault();
                    let r = l.getModifierState("AltGraph") ? -4 & u(l) : u(l);
                    ((0, s.ZL)(t, n, { type: "input_keyboard", eventType: e, key: l.key, code: l.code, modifiers: r }),
                        "keyDown" === e ? E.current.set(l.code, l.key) : E.current.delete(l.code));
                    let i = "Enter" === l.key ? "\r" : l.key;
                    "keyDown" === e &&
                        1 === i.length &&
                        (6 & r) == 0 &&
                        (0, s.ZL)(t, n, { type: "input_keyboard", eventType: "char", text: i });
                };
            }
            return (0, l.jsx)("canvas", {
                ref: x,
                className: h,
                role: d ? "application" : "img",
                "aria-label": p,
                tabIndex: d ? 0 : -1,
                onPointerDown: function (e) {
                    d && e.currentTarget.setPointerCapture?.(e.pointerId);
                },
                onContextMenu: function (e) {
                    d && e.preventDefault();
                },
                onMouseDown: M("mousePressed"),
                onMouseUp: M("mouseReleased"),
                onMouseMove: M("mouseMoved"),
                onWheel: function (e) {
                    d &&
                        (0, s.ZL)(t, n, {
                            type: "input_mouse",
                            eventType: "mouseWheel",
                            ..._(e),
                            deltaX: e.deltaX,
                            deltaY: e.deltaY,
                            modifiers: u(e),
                        });
                },
                onKeyDown: P("keyDown"),
                onKeyUp: P("keyUp"),
                onBlur: function () {
                    for (let [e, l] of E.current)
                        (0, s.ZL)(t, n, { type: "input_keyboard", eventType: "keyUp", key: l, code: e, modifiers: 0 });
                    E.current.clear();
                },
            });
        },
    },
);
