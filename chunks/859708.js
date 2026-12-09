var t = a(355622),
    n = a(408018),
    o = a(492428);
let i = new Set();
function l() {}
a.d(
    s,
    {},
    {
        Tk: function (e, s, a) {
            return (0, o.R)() && !a && (s === t.oU.NORMAL || s === t.oU.SIDEBAR) ? e : void 0;
        },
        Vc: function (e, s) {
            let a = !1;
            for (let t of i) {
                if (t.props.channel.id !== e) continue;
                let o = s(t.state.textValue);
                (o !== t.state.textValue && t.setState((0, n.ur)(o)), (a = !0));
            }
            return a;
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
                  () => {
                      i.delete(e);
                  })
                : l;
        },
    },
);
