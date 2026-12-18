var n = r(582128),
    a = r(621466);
let i = new Map(),
    o = new Set(),
    l = !1,
    s = new Set(["Tab", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"]);
function c(e) {
    (e.removeAttribute("data-cap-keyboard-focus"), o.delete(e));
}
function d() {
    for (let e of ((l = !1), o)) c(e);
}
function u(e) {
    s.has(e.key) && (l = !0);
}
function p(e) {
    if ((0, a.vq)(e.target, Element) && l)
        for (
            let t = e.target.closest("[data-cap-hover-scope]");
            null != t;
            t = t.parentElement?.closest("[data-cap-hover-scope]") ?? null
        )
            (t.setAttribute("data-cap-keyboard-focus", "true"), o.add(t));
}
function _(e) {
    for (let t of o) ((0, a.vq)(e.relatedTarget, Node) && t.contains(e.relatedTarget)) || c(t);
}
function h(e) {
    e
        ? (document.addEventListener("pointerdown", d, !0),
          document.addEventListener("keydown", u, !0),
          document.addEventListener("focusin", p, !0),
          document.addEventListener("focusout", _, !0))
        : (document.removeEventListener("pointerdown", d, !0),
          document.removeEventListener("keydown", u, !0),
          document.removeEventListener("focusin", p, !0),
          document.removeEventListener("focusout", _, !0),
          (l = !1));
}
r.d(
    t,
    {},
    {
        A: function (e) {
            return n.useCallback(
                (t) => {
                    let r = null == e ? t : t?.closest(e);
                    if (null != r)
                        return (
                            0 === i.size && h(!0),
                            i.set(r, (i.get(r) ?? 0) + 1),
                            r.setAttribute("data-cap-hover-scope", ""),
                            () => {
                                let e = i.get(r) ?? 1;
                                (e > 1
                                    ? i.set(r, e - 1)
                                    : (i.delete(r), r.removeAttribute("data-cap-hover-scope"), c(r)),
                                    0 === i.size && h(!1));
                            }
                        );
                },
                [e],
            );
        },
    },
);
