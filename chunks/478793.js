let n;
var i = r(518206),
    a = r(809297),
    o = r(560581),
    s = r(67551),
    l = r(210069),
    u = r(62998),
    c = r(922446),
    d = r(582128);
let f = null,
    p = new Set(),
    h = new Map(),
    m = !1,
    g = !1,
    y = { Tab: !0, Escape: !0 };
function v(e, t) {
    for (let r of p) r(e, t);
}
function b(e) {
    ((m = !0),
        u.Fe.isOpening ||
            e.metaKey ||
            (!(0, s.cX)() && e.altKey) ||
            e.ctrlKey ||
            "Control" === e.key ||
            "Shift" === e.key ||
            "Meta" === e.key ||
            ((f = "keyboard"), v("keyboard", e)));
}
function w(e) {
    ((f = "pointer"),
        "pointerType" in e && e.pointerType,
        ("mousedown" === e.type || "pointerdown" === e.type) && ((m = !0), v("pointer", e)));
}
function _(e) {
    !u.Fe.isOpening && (0, l.Y)(e) && ((m = !0), (f = "virtual"));
}
function E(e) {
    let t = (0, a.mD)((0, i.wt)(e)),
        r = (0, a.TW)((0, i.wt)(e));
    (0, i.wt)(e) !== t &&
        (0, i.wt)(e) !== r &&
        !o.lR &&
        e.isTrusted &&
        (m || g || ((f = "virtual"), v("virtual", e)), (m = !1), (g = !1));
}
function x() {
    o.lR || ((m = !1), (g = !0));
}
function C(e) {
    if ("u" < typeof window || "u" < typeof document) return;
    let t = (0, a.mD)(e),
        r = (0, a.TW)(e);
    if (h.get(t)) return;
    let n = t.HTMLElement.prototype.focus;
    (Reflect.defineProperty(t.HTMLElement.prototype, "focus", {
        configurable: !0,
        writable: !0,
        value: function () {
            ((m = !0), n.apply(this, arguments));
        },
    }),
        r.addEventListener("keydown", b, !0),
        r.addEventListener("keyup", b, !0),
        r.addEventListener("click", _, !0),
        t.addEventListener("focus", E, !0),
        t.addEventListener("blur", x, !1),
        "u" > typeof PointerEvent &&
            (r.addEventListener("pointerdown", w, !0),
            r.addEventListener("pointermove", w, !0),
            r.addEventListener("pointerup", w, !0)),
        t.addEventListener(
            "beforeunload",
            () => {
                T(e);
            },
            { once: !0 },
        ),
        h.set(t, { focus: n }));
}
let T = (e, t) => {
    let r = (0, a.mD)(e),
        n = (0, a.TW)(e);
    (t && n.removeEventListener("DOMContentLoaded", t),
        h.has(r) &&
            (Reflect.defineProperty(r.HTMLElement.prototype, "focus", {
                configurable: !0,
                writable: !0,
                value: h.get(r).focus,
            }),
            n.removeEventListener("keydown", b, !0),
            n.removeEventListener("keyup", b, !0),
            n.removeEventListener("click", _, !0),
            r.removeEventListener("focus", E, !0),
            r.removeEventListener("blur", x, !1),
            "u" > typeof PointerEvent &&
                (n.removeEventListener("pointerdown", w, !0),
                n.removeEventListener("pointermove", w, !0),
                n.removeEventListener("pointerup", w, !0)),
            h.delete(r)));
};
function S() {
    return "pointer" !== f;
}
"u" > typeof document &&
    ("loading" !== (n = (0, a.TW)(void 0)).readyState
        ? C(void 0)
        : n.addEventListener("DOMContentLoaded", () => {
              C(void 0);
          }));
let P = new Set(["checkbox", "radio", "range", "color", "file", "image", "button", "submit", "reset"]);
r.d(
    t,
    {},
    {
        Cl: function (e) {
            ((f = e), v(e, null));
        },
        K7: function (e, t, r) {
            (C(),
                (0, d.useEffect)(() => {
                    if (r?.enabled === !1) return;
                    let t = (t, n) => {
                        var o;
                        let s, l, u, c, d, f, p, h;
                        ((o = !!r?.isTextInput),
                            (s = n ? (0, i.wt)(n) : void 0),
                            (l = (0, a.TW)(s)),
                            (c = void 0 !== (u = (0, a.mD)(s)) ? u.HTMLInputElement : HTMLInputElement),
                            (d = void 0 !== u ? u.HTMLTextAreaElement : HTMLTextAreaElement),
                            (f = void 0 !== u ? u.HTMLElement : HTMLElement),
                            (p = void 0 !== u ? u.KeyboardEvent : KeyboardEvent),
                            (h = (0, i.bq)(l)),
                            ((o =
                                o ||
                                (h instanceof c && !P.has(h.type)) ||
                                h instanceof d ||
                                (h instanceof f && h.isContentEditable)) &&
                                "keyboard" === t &&
                                n instanceof p &&
                                !y[n.key]) ||
                                e(S()));
                    };
                    return (
                        p.add(t),
                        () => {
                            p.delete(t);
                        }
                    );
                }, t));
        },
        ME: function () {
            return f;
        },
        lb: function () {
            C();
            let [e, t] = (0, d.useState)(f);
            return (
                (0, d.useEffect)(() => {
                    let e = () => {
                        t(f);
                    };
                    return (
                        p.add(e),
                        () => {
                            p.delete(e);
                        }
                    );
                }, []),
                (0, c.wR)() ? null : e
            );
        },
        pP: S,
    },
);
