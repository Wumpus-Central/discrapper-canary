n.d(t, { A: () => Z, r: () => H });
var i = n(535558),
    r = n(439372),
    a = n(91242),
    s = n(203982),
    l = n(633802),
    o = n(435558),
    d = n(332874);
n(321073);
var c = n(780594),
    u = n.n(c),
    _ = n(64460),
    E = n(426819),
    A = n(775121),
    f = n(429582),
    h = n(484697),
    I = n(719641),
    p = n(532624),
    m = n(723702),
    g = n(350535),
    T = n(652215);
let S = new Set([
        "esc",
        "shift+esc",
        "pageup",
        "pagedown",
        "shift+pageup",
        "shift+pagedown",
        "f1",
        "shift+f10",
        "mod+s",
        "mod+p",
        "mod+e",
        "mod+i",
        "mod+u",
        "mod+g",
        "mod+return",
        "alt+left",
        "alt+right",
        ..._.J.binds,
        ...I.hH.binds,
    ]),
    N = null;
function C(e) {
    if (e.includes(" ")) return [];
    let { key: t, modifiers: n } = A.A.combokeys.getKeyInfo(e, "keydown");
    return (function (e) {
        if (null == N) {
            N = new Map();
            for (let e = 1; e < 256; e++) {
                let t = String(u()({ type: "keydown", which: e }));
                N.set(t, [...(N.get(t) ?? []), e]);
            }
        }
        return N.get(e) ?? [];
    })(t).map((e) => ({
        keyCode: e,
        ctrlKey: n.includes("ctrl"),
        altKey: n.includes("alt"),
        shiftKey: n.includes("shift"),
        metaKey: n.includes("meta"),
    }));
}
function O(e) {
    let { keyCode: t, ctrlKey: n, altKey: i, shiftKey: r, metaKey: a } = e;
    return `${t} ${n} ${i} ${r} ${a}`;
}
let R = null;
function y() {
    return (
        null == R &&
            (R = new Map(
                (function () {
                    let e = [];
                    for (let t of Object.values(E.zR))
                        if (t?.comboKeysBindGlobal === !0)
                            for (let n of A.A.getRegistrableBinds(t)) S.has(n) || e.push(n);
                    if (!m.isPlatformEmbedded)
                        for (let t of Object.values(p.Ay.getUserAgnosticState()))
                            t.enabled &&
                                t.shortcut.length > 0 &&
                                t.action !== T.hCu.UNASSIGNED &&
                                e.push((0, g.dI)(t.shortcut));
                    return e;
                })()
                    .flatMap(C)
                    .map((e) => [O(e), e]),
            )),
        R
    );
}
let L = new Map();
function b(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        i = e?.isConnected === !0 ? e : document,
        r = new (i.ownerDocument?.defaultView ?? window).KeyboardEvent(t.type, {
            bubbles: !0,
            cancelable: !0,
            ctrlKey: t.ctrlKey,
            altKey: t.altKey,
            shiftKey: t.shiftKey,
            metaKey: t.metaKey,
            repeat: n,
        });
    (Object.defineProperty(r, "which", { value: t.keyCode }),
        Object.defineProperty(r, "keyCode", { value: t.keyCode }),
        i.dispatchEvent(r));
}
let D = function (e) {
        function t() {
            ((R = null), e());
        }
        return (p.Ay.addChangeListener(t), () => p.Ay.removeChangeListener(t));
    },
    v = function (e, t) {
        let n = (0, h.fl)(e),
            i = L.get(e),
            r = !1;
        if ("keydown" === t.type) {
            if (
                null == n ||
                ((0, f.t8)(n) ? !(0, f.r8)(n) : !n.ownerDocument.hasFocus() || n.ownerDocument.activeElement !== n) ||
                !y().has(O(t))
            )
                return;
            (null == i && ((i = new Map()), L.set(e, i)), (r = i.has(t.keyCode)), i.set(t.keyCode, t));
        } else if (
            i?.delete(t.keyCode) !== !0 ||
            ("release" === t.type &&
                (function (e) {
                    if (null == e) return !1;
                    let { ownerDocument: t } = e;
                    return t.hasFocus() && t.activeElement?.tagName !== "IFRAME";
                })(n))
        )
            return;
        b(n, { ...t, type: "keydown" === t.type ? "keydown" : "keyup" }, r);
    },
    P = function (e) {
        let t = L.get(e);
        if ((L.delete(e), null == t)) return;
        let n = (0, h.fl)(e);
        for (let e of t.values()) b(n, { ...e, type: "keyup" });
    },
    M = {
        name: "string",
        startTime: "number",
        duration: "number",
        fetchStart: "number",
        requestStart: "number",
        responseStart: "number",
        responseEnd: "number",
        transferSize: "number",
    },
    U = { name: "string", startTime: "number" },
    w = { startTime: "number", size: "number" },
    G = { startTime: "number", duration: "number" };
function x(e, t) {
    let n = [];
    if (!Array.isArray(e)) return n;
    for (let i of e)
        (function (e, t) {
            if ("object" != typeof e || null == e) return !1;
            for (let [n, i] of Object.entries(t)) if (typeof e[n] !== i) return !1;
            return !0;
        })(i, t) && n.push(i);
    return n;
}
function k(e, t) {
    return Array.isArray(e) ? x(e, t) : null;
}
let F = { muted: !1 },
    B = new Map(),
    V = 0;
function H(e, t) {
    let n = B.get(e);
    if (null == n || !n.connected) return Promise.resolve(null);
    let r = String(V);
    return (
        V++,
        new Promise((e) => {
            (n.launchTimingsRequests.set(r, e),
                n.host.dispatch({ type: i.Ii.LAUNCH_TIMINGS_REQUEST, nonce: r, markPrefixes: t }));
        })
    );
}
function j(e) {
    let t = a.A.getFrameByIframeId(e);
    if (null != t) return { muted: t.data.muted };
    let n = B.get(e);
    return null != n ? n.parentState : F;
}
function W(e) {
    ((e.parentState = j(e.iframeId)), e.host.dispatch({ type: i.Ii.STATE_UPDATED, state: e.parentState }));
}
function Y() {
    return { type: i.Ii.KEYBINDS_UPDATED, keybinds: [...y().values()] };
}
function K(e) {
    let t = [...e.launchTimingsRequests.values()];
    for (let n of (e.launchTimingsRequests.clear(), t)) n(null);
}
function $(e) {
    let { iframeId: t, pipe: n } = e,
        r = B.get(t);
    if (null == r) {
        let e;
        ((r = e =
            {
                iframeId: t,
                host: (function (e) {
                    let { onConnect: t, onMessage: n } = e,
                        r = new Map(),
                        a = (0, d.g)(n, () => {
                            (r.clear(), t(s));
                        }),
                        s = {
                            offer: (e) => a.offer(e),
                            dispatch(e) {
                                (0, o.isEqual)(r.get(e.type), e) || (r.set(e.type, e), a.dispatch(e));
                            },
                            close() {
                                (a.close(), n({ type: i._i.DISCONNECTED }));
                            },
                        };
                    return s;
                })({
                    onConnect: () => {
                        var t;
                        (((t = e).connected = !0), K(t), W(t), t.host.dispatch(Y()), (0, l.lB)(t.iframeId));
                    },
                    onMessage: (t) =>
                        (function (e, t) {
                            if (t.type === i._i.STATE_UPDATED) (0, l.WR)(e.iframeId, t.state);
                            else if (t.type === i._i.DISCONNECTED)
                                ((e.connected = !1), K(e), P(e.iframeId), (0, l.QQ)(e.iframeId));
                            else if (t.type === i._i.KEYBIND_CAPTURED) v(e.iframeId, t.keybind);
                            else if (t.type === i._i.LAUNCH_TIMINGS_RESPONSE) {
                                let n = e.launchTimingsRequests.get(t.nonce);
                                (e.launchTimingsRequests.delete(t.nonce),
                                    null != n &&
                                        n(
                                            (function (e) {
                                                let t;
                                                if ("string" != typeof e) return null;
                                                try {
                                                    t = JSON.parse(e);
                                                } catch {
                                                    return null;
                                                }
                                                if ("object" != typeof t || null == t) return null;
                                                let n = t;
                                                if ("number" != typeof n.timeOrigin) return null;
                                                let i = 0;
                                                return (
                                                    "number" == typeof n.droppedResources && (i = n.droppedResources),
                                                    {
                                                        timeOrigin: n.timeOrigin,
                                                        navigation: x(n.navigation, M),
                                                        resources: x(n.resources, M),
                                                        droppedResources: i,
                                                        paints: x(n.paints, U),
                                                        marks: x(n.marks, U),
                                                        largestContentfulPaints: k(n.largestContentfulPaints, w),
                                                        longAnimationFrames: k(n.longAnimationFrames, G),
                                                    }
                                                );
                                            })(t.timingsJson),
                                        ));
                            }
                        })(e, t),
                }),
                parentState: j(t),
                connected: !1,
                launchTimingsRequests: new Map(),
            }),
            B.set(t, r));
    }
    r.host.offer(n);
}
function z(e) {
    let { id: t } = e,
        n = B.get(t);
    null != n && (B.delete(t), n.host.close());
}
function X() {
    let e = Y();
    for (let t of B.values()) t.host.dispatch(e);
}
function q() {
    for (let e of B.values()) W(e);
}
class Q extends r.A {
    actions = { EMBEDDED_APP_SHIM_PIPE_OPEN: $ };
    stores = new Map().set(a.A, q);
    _unsubscribeKeybinds = null;
    _initialize() {
        (s._.subscribe(T.jej.IFRAME_UNMOUNT, z), (this._unsubscribeKeybinds = D(X)));
    }
    _terminate() {
        for (let e of (s._.unsubscribe(T.jej.IFRAME_UNMOUNT, z),
        this._unsubscribeKeybinds?.(),
        (this._unsubscribeKeybinds = null),
        B.values()))
            e.host.close();
        B.clear();
    }
}
let Z = new Q();
