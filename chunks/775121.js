n(321073);
var i = n(507392),
    r = n.n(i),
    a = n(64460),
    s = n(626584),
    l = n(549205),
    o = n(129230),
    d = n(723702),
    u = n(649334),
    c = n(652215);
let _ = {},
    E = [],
    f = !1;
function A() {
    return E.length > 0 ? E[E.length - 1] : _;
}
let h = (0, l.I)(window),
    I = [
        ...a.J.binds,
        "mod+shift+[",
        "mod+shift+]",
        "mod+[",
        "mod+]",
        "alt+[",
        "alt+]",
        "ctrl+shift+tab",
        "ctrl+tab",
        "mod+n",
        "mod+t",
        "mod+shift+t",
        "mod+plus",
        "mod+minus",
        "mod+0",
        "cmd+shift+/",
    ].map((e) => e.replace("mod", u.Mu)),
    p = () => [],
    m = [];
function g(e) {
    let t = [];
    for (let n of Object.values(e)) null != n && t.push(...n.binds);
    return t.map((e) => e.replace("mod", u.Mu));
}
function T(e, t) {
    return (n, i) => (o.default.track(c.HAw.KEYBOARD_SHORTCUT_USED, { shortcut_name: e, shortcut_combo: i }), t(n, i));
}
function S(e) {
    let t = p();
    return (
        d.isPlatformEmbedded || (t = t.concat(I)),
        e.binds.filter((e) => ((e = e.replace("mod", u.Mu)), 0 > t.indexOf(e)))
    );
}
function N(e) {
    for (let [t, n] of Object.entries(e)) {
        if (null == n) continue;
        let e = S(n);
        if (0 === e.length) continue;
        let i = n.comboKeysBindGlobal ? h.bindGlobal : h.bind;
        if (
            (null != n.action && i.call(h, e, T(t, n.action)),
            null != n.keyup && i.call(h, e, T(t, n.keyup), "keyup"),
            null != n.keydown)
        ) {
            let r = e.indexOf("any-character");
            (-1 !== r &&
                (!(function (e, t) {
                    function n(e) {
                        return t(e, e.key);
                    }
                    (document.addEventListener(e, n), m.push(() => document.removeEventListener(e, n)));
                })("keydown", n.keydown),
                e.splice(r, 1)),
                e.length > 0 && i.call(h, e, T(t, n.keydown), "keydown"));
        }
        null != n.keypress && i.call(h, e, T(t, n.keypress), "keypress");
    }
}
(0, d.xl)() && new (r())(document.documentElement).bind("backspace", (e) => e.preventDefault());
let C = {
    combokeys: h,
    modKey: u.Mu,
    altKey: u.Pe,
    returnKey: u.wY,
    getRegistrableBinds: S,
    setGetKeybindList(e) {
        p = e;
    },
    checkDupes(e) {
        let t = new Set(),
            n = [];
        for (let i of g(e)) (t.has(i) && n.push(i), t.add(i));
        n.length > 0 && new s.A("Keybinds").warn("Duplicate keyboard shortcuts defined:", n);
    },
    setLayout(e) {
        _ = e;
    },
    enable() {
        if (f) return;
        f = !0;
        let e = A();
        (this.checkDupes(e), N(e));
    },
    enableTemp(e) {
        (E.push(e), N(e), (f = !0));
    },
    disableTemp(e) {
        if (null != e) {
            let t = E.lastIndexOf(e);
            if (-1 === t) return;
            let n = t === E.length - 1;
            if ((E.splice(t, 1), !n)) return;
        } else E.pop();
        (this.disable(), this.enable());
    },
    disable() {
        f && ((f = !1), m.forEach((e) => e()), (m = []), h.reset());
    },
    validateKeybind(e) {
        f && this.hasBind(e) && h.unbind(e);
    },
    hasBind(e) {
        let t = g(A());
        return ((e = (e = e.replace("meta", "cmd")).replace(/right |left /i, "").trim()), t.includes(e));
    },
};
n.d(t, {}, { A: C });
