var a = t(355622),
    n = t(408018),
    o = t(492428);
let i = new Set(),
    l = new Set();
function r() {}
function u() {
    for (let e of l) e();
}
t.d(
    s,
    {},
    {
        EK: function (e) {
            return (
                l.add(e),
                () => {
                    l.delete(e);
                }
            );
        },
        Tk: function (e, s, t) {
            return (0, o.R)() && !t && (s === a.oU.NORMAL || s === a.oU.SIDEBAR) ? e : void 0;
        },
        Vc: function (e, s) {
            let t = !1;
            for (let a of i) {
                if (a.props.channel.id !== e) continue;
                let o = s(a.state.textValue);
                (o !== a.state.textValue && a.setState((0, n.ur)(o)), (t = !0));
            }
            return t;
        },
        a$: function (e) {
            for (let s of i) if (s.props.channel.id === e) return s.state.textValue;
        },
        g3: function () {
            return [...new Set([...i].map((e) => e.props.channel.id))];
        },
        xJ: function (e) {
            return (0, o.R)()
                ? (i.add(e),
                  u(),
                  () => {
                      (i.delete(e), u());
                  })
                : r;
        },
        yg: function () {
            let e = Array.from(document.querySelectorAll("[data-cap-capture-composer]"))
                .reverse()
                .find((e) => {
                    let s = e.querySelector('[contenteditable="true"]');
                    if (null == s) return !1;
                    let t = s.getBoundingClientRect();
                    return (
                        t.width > 0 &&
                        t.height > 0 &&
                        e.contains(document.elementFromPoint(t.x + t.width / 2, t.y + t.height / 2))
                    );
                });
            return e?.dataset.capCaptureComposer;
        },
    },
);
