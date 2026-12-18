n(477900);
var i = n(582128),
    r = n(52724),
    a = n(621466),
    s = n(650583);
let l = "data-jump-section",
    o = "global",
    d = i.createContext(o);
function u() {
    let e = i.useContext(d);
    return i.useMemo(() => ({ [l]: e }), [e]);
}
async function c(e) {
    if (e.key !== s.mi) return;
    let t = (0, a.BF)(e);
    if (null == t) return;
    let n = null,
        i = null,
        d = e.target;
    for (; null != d;) {
        if (d.hasAttribute(l)) {
            ((n = d.getAttribute(l)), (i = d));
            break;
        }
        d = d.parentElement;
    }
    let u = (0, r.C)({
        getFocusableElements: () => Array.from(t.querySelectorAll(`[${l}="${n ?? o}"]`)),
        getActiveElement: () => t.activeElement,
    });
    (0, a.BF)(e)?.activeElement == null || null == i
        ? u.getFirstFocusableElement()?.focus()
        : e.getModifierState("Shift")
          ? (await u.getPreviousFocusableElement({ wrap: !0, from: i }))?.focus()
          : (await u.getNextFocusableElement({ wrap: !0, from: i }))?.focus();
}
n.d(
    t,
    {},
    {
        Op: function (e) {
            i.useEffect(() => {
                if (e)
                    return (
                        window.addEventListener("keydown", c),
                        () => {
                            window.removeEventListener("keydown", c);
                        }
                    );
            }, [e]);
        },
        R7: u,
        sk: function (e) {
            let t = u();
            return e.children(t);
        },
    },
);
