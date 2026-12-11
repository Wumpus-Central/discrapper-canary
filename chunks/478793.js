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
    h = new Set(),
    p = new Map(),
    m = !1,
    g = !1,
    y = { Tab: !0, Escape: !0 };
function v(e, t) {
    for (let r of h) r(e, t);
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
function _(e) {
    ((f = "pointer"),
        "pointerType" in e && e.pointerType,
        ("mousedown" === e.type || "pointerdown" === e.type) && ((m = !0), v("pointer", e)));
}
function w(e) {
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
function T(e) {
    if ("u" < typeof window || "u" < typeof document) return;
    let t = (0, a.mD)(e),
        r = (0, a.TW)(e);
    if (p.get(t)) return;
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
        r.addEventListener("click", w, !0),
        t.addEventListener("focus", E, !0),
        t.addEventListener("blur", x, !1),
        "u" > typeof PointerEvent &&
            (r.addEventListener("pointerdown", _, !0),
            r.addEventListener("pointermove", _, !0),
            r.addEventListener("pointerup", _, !0)),
        t.addEventListener(
            "beforeunload",
            () => {
                C(e);
            },
            { once: !0 },
        ),
        p.set(t, { focus: n }));
}
let C = (e, t) => {
    let r = (0, a.mD)(e),
        n = (0, a.TW)(e);
    (t && n.removeEventListener("DOMContentLoaded", t),
        p.has(r) &&
            (Reflect.defineProperty(r.HTMLElement.prototype, "focus", {
                configurable: !0,
                writable: !0,
                value: p.get(r).focus,
            }),
            n.removeEventListener("keydown", b, !0),
            n.removeEventListener("keyup", b, !0),
            n.removeEventListener("click", w, !0),
            r.removeEventListener("focus", E, !0),
            r.removeEventListener("blur", x, !1),
            "u" > typeof PointerEvent &&
                (n.removeEventListener("pointerdown", _, !0),
                n.removeEventListener("pointermove", _, !0),
                n.removeEventListener("pointerup", _, !0)),
            p.delete(r)));
};
function P() {
    return "pointer" !== f;
}
"u" > typeof document &&
    ("loading" !== (n = (0, a.TW)(void 0)).readyState
        ? T(void 0)
        : n.addEventListener("DOMContentLoaded", () => {
              T(void 0);
          }));
let S = new Set(["checkbox", "radio", "range", "color", "file", "image", "button", "submit", "reset"]);
r.d(
    t,
    {},
    {
        Cl: function (e) {
            ((f = e), v(e, null));
        },
        K7: function (e, t, r) {
            (T(),
                (0, d.useEffect)(() => {
                    if (r?.enabled === !1) return;
                    let t = (t, n) => {
                        var o;
                        let s, l, u, c, d, f, h, p;
                        ((o = !!r?.isTextInput),
                            (s = n ? (0, i.wt)(n) : void 0),
                            (l = (0, a.TW)(s)),
                            (c = void 0 !== (u = (0, a.mD)(s)) ? u.HTMLInputElement : HTMLInputElement),
                            (d = void 0 !== u ? u.HTMLTextAreaElement : HTMLTextAreaElement),
                            (f = void 0 !== u ? u.HTMLElement : HTMLElement),
                            (h = void 0 !== u ? u.KeyboardEvent : KeyboardEvent),
                            (p = (0, i.bq)(l)),
                            ((o =
                                o ||
                                (p instanceof c && !S.has(p.type)) ||
                                p instanceof d ||
                                (p instanceof f && p.isContentEditable)) &&
                                "keyboard" === t &&
                                n instanceof h &&
                                !y[n.key]) ||
                                e(P()));
                    };
                    return (
                        h.add(t),
                        () => {
                            h.delete(t);
                        }
                    );
                }, t));
        },
        ME: function () {
            return f;
        },
        lb: function () {
            T();
            let [e, t] = (0, d.useState)(f);
            return (
                (0, d.useEffect)(() => {
                    let e = () => {
                        t(f);
                    };
                    return (
                        h.add(e),
                        () => {
                            h.delete(e);
                        }
                    );
                }, []),
                (0, c.wR)() ? null : e
            );
        },
        pP: P,
    },
);
